FROM node:22-alpine3.21
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma db push --accept-data-loss
# RUN npx prisma generate
EXPOSE 4000
CMD ["node", "index.js"]