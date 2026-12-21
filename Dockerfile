
FROM nginx:1.27-alpine

# Remove default Nginx static files and copy our app
RUN rm -rf /usr/share/nginx/html/*
COPY app/ /usr/share/nginx/html/

