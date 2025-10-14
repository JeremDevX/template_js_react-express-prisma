FROM node:22-alpine3.21
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 5137
CMD ["npm", "run", "preview"]
