FROM node:22-alpine

WORKDIR /app

# Copy dependency files first so Docker can cache the install layer
COPY package*.json ./
RUN npm ci --omit=dev && chown -R node:node /app

COPY --chown=node:node . .

ENV PORT=3000
EXPOSE 3000

USER node

CMD ["node", "server.js"]
