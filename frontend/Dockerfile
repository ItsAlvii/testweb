# Use nginx to serve static assets (small, stable image)
FROM nginx:1.25-alpine

# Remove default content and copy our static site
# Working directory is not strictly necessary here.
COPY index.html /usr/share/nginx/html/index.html
COPY nginx/frontend.conf /etc/nginx/conf.d/default.conf

# Expose 80 for internal network (document only - internal links use service names)
EXPOSE 80

