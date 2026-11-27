ARG NODE_VERSION={{node_version}}
FROM node:${NODE_VERSION}-alpine

WORKDIR /app
ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --omit=dev

COPY src/ ./src/

EXPOSE {{container_port}}
USER node
CMD ["node", "src/index.js"]
