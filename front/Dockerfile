FROM node:22-alpine3.21
RUN npm install --global serve
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 5137
CMD ["serve", "-s", "dist", "-p", "5137"]
