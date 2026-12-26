FROM nginx:stable-alpine

EXPOSE 80

RUN rm -f /etc/nginx/conf.d/default.conf

COPY nginx.conf /etc/nginx/nginx.conf
COPY scripts/docker/start-nginx.sh /usr/share/nginx/start-nginx.sh
RUN chmod +x /usr/share/nginx/start-nginx.sh

COPY dist/dk-seo /usr/share/nginx/html
COPY version /usr/share/nginx/html/assets/version

ENTRYPOINT ["/usr/share/nginx/start-nginx.sh"]
