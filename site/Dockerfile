# Siggy's Toy Box: production container. Docker only sees dist/, the built static site.
# Build first (pnpm build), then deploy from this folder.
FROM caddy:2-alpine
COPY Caddyfile /etc/caddy/Caddyfile
COPY dist /srv
EXPOSE 8080
