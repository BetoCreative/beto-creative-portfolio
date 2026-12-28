# Stage 1: Build static Astro site
FROM node:lts-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ARG SITE_URL=http://localhost:8080
ARG BASE_PATH=/
ENV SITE_URL=${SITE_URL}
ENV BASE_PATH=${BASE_PATH}

RUN npm run build

# Stage 2: Serve static output with Nginx
FROM nginx:stable-alpine
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
