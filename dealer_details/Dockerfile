FROM node:20-alpine

WORKDIR /app

COPY package.json ./
RUN npm install --omit=dev

COPY server.js ./server.js
COPY utils/dealers.json ./utils/dealers.json

ENV PORT=8080
EXPOSE 8080

CMD ["npm", "start"]
