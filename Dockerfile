# Portfolio site: a static Next.js export served by nginx as a non-root user (port 8080).

FROM node:26-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ARG NEXT_PUBLIC_SITE_URL=https://muhammad-ali-khokhar.github.io
ARG NEXT_PUBLIC_BASE_PATH=
ARG NEXT_PUBLIC_SOURCELY_URL=
ARG NEXT_PUBLIC_SOURCELY_CODE_URL=
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_BASE_PATH=$NEXT_PUBLIC_BASE_PATH \
    NEXT_PUBLIC_SOURCELY_URL=$NEXT_PUBLIC_SOURCELY_URL \
    NEXT_PUBLIC_SOURCELY_CODE_URL=$NEXT_PUBLIC_SOURCELY_CODE_URL \
    NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM nginxinc/nginx-unprivileged:alpine AS run
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
    CMD wget -q -O /dev/null http://127.0.0.1:8080/ || exit 1
