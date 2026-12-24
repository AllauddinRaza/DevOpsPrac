# Production-grade static Nginx container for the 12-Week DevOps Mastery Hub
FROM nginx:1.27-alpine

# Remove default config and add hardened config
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy static site assets
COPY index.html portfolio.html styles.css manifest.json sw.js icon.svg /usr/share/nginx/html/
COPY data/ /usr/share/nginx/html/data/
COPY js/ /usr/share/nginx/html/js/

# Run as unprivileged nginx user (adjust permissions for non-root port 8080)
RUN chown -R nginx:nginx /usr/share/nginx/html /var/cache/nginx /var/log/nginx /etc/nginx/conf.d \
 && touch /var/run/nginx.pid \
 && chown nginx:nginx /var/run/nginx.pid

USER nginx
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/health || exit 1

CMD ["nginx", "-g", "daemon off;"]
