
FROM nginx:1.27-alpine

LABEL org.opencontainers.image.source="https://github.com/sandarusndr/k3d-demo-app"

# Remove default Nginx static files and copy our app
RUN rm -rf /usr/share/nginx/html/*
COPY app/ /usr/share/nginx/html/

