# syntax=docker/dockerfile:1

# ---------- 1) Compilar la app Angular ----------
FROM node:22-alpine AS build
WORKDIR /app

# Primero solo los manifiestos: mientras no cambien las dependencias, Docker reutiliza esta capa.
COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

COPY . .
RUN npx ng build --configuration production

# ---------- 2) Servir los archivos estáticos con nginx ----------
FROM nginx:1.27-alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
# El builder "application" deja el sitio en dist/<proyecto>/browser
COPY --from=build /app/dist/vitrina/browser /usr/share/nginx/html

EXPOSE 81
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
