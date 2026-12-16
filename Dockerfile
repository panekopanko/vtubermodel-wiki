# ── Build stage ──────────────────────────────────────────────────────────────
FROM alpine:3.20 AS build
ARG HUGO_VERSION=0.172.2
RUN apk add --no-cache wget libc6-compat libstdc++ git \
 && wget -qO- https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/hugo_extended_${HUGO_VERSION}_linux-amd64.tar.gz | tar -xz -C /usr/local/bin hugo
WORKDIR /src
COPY . .
RUN hugo --gc --minify

# ── Serve stage ──────────────────────────────────────────────────────────────
FROM nginx:alpine
COPY --from=build /src/public /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
