# The image of c0de.at: the static binary with the embedded website on an empty base.
#
# Build: podman build -f Containerfile --build-arg VERSION=<version> -t www-c0de .
# Run:   podman run -p 80:8080 -p 443:8443 -p 443:8443/udp -v www-c0de-data:/data www-c0de

# The Java of the program runner of c0de, which lays out the programs for their 3D views when the
# site is built; a JDK, because scripts/import/ProgramFiles.java runs from source (task 15.8).
FROM docker.io/library/eclipse-temurin:21.0.12.1_1-jdk AS java

FROM docker.io/library/node:26.13.0-trixie-slim AS site
COPY --from=java /opt/java/openjdk /opt/java/openjdk
ENV PATH=/opt/java/openjdk/bin:$PATH
WORKDIR /src/site
COPY site/package.json site/package-lock.json ./
RUN npm ci
COPY site/ ./
# The heap of Node depends on the memory of the machine; the build of the site needs more than it
# gets on the development VM (11 GB) since sprint 16, so it is fixed at the size of the runners
ENV NODE_OPTIONS=--max-old-space-size=4096
RUN mkdir -p ../internal/site/dist && npm run build

FROM docker.io/library/golang:1.27.3-trixie AS server
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY cmd/ cmd/
COPY internal/ internal/
COPY --from=site /src/internal/site/dist/ internal/site/dist/
ARG VERSION=dev
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 \
    go build -trimpath -ldflags "-s -w -X main.version=${VERSION}" -o /out/c0de-www ./cmd/c0de-www \
    && mkdir -p /out/data

FROM scratch
ARG VERSION=dev
LABEL org.opencontainers.image.title="www-c0de" \
      org.opencontainers.image.description="The website c0de.at: the documentation of the Minecraft mod c0de, served by Caddy" \
      org.opencontainers.image.source="https://github.com/joernott/www-c0de" \
      org.opencontainers.image.url="https://c0de.at" \
      org.opencontainers.image.licenses="BSD-3-Clause" \
      org.opencontainers.image.version="${VERSION}"
COPY --from=server /etc/ssl/certs/ca-certificates.crt /etc/ssl/certs/ca-certificates.crt
COPY --from=server /out/c0de-www /c0de-www
COPY --from=server --chown=65532:65532 /out/data /data
USER 65532:65532
# The process is unprivileged, so it listens on high ports; the container runtime publishes
# them as 80 and 443. Caddy redirects to the standard HTTPS port nevertheless.
ENV C0DE_DATA=/data \
    C0DE_HTTP_PORT=8080 \
    C0DE_HTTPS_PORT=8443 \
    HOME=/data
VOLUME /data
EXPOSE 8080/tcp 8443/tcp 8443/udp
# The binary checks the health check on 127.0.0.1:8081 (scratch has no curl).
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s CMD ["/c0de-www", "health"]
ENTRYPOINT ["/c0de-www"]
CMD ["run"]
