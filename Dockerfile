FROM node:22-alpine
WORKDIR /app
COPY app.js .
COPY public ./public
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx
USER node
EXPOSE 3000
CMD ["node", "app.js"]
