FROM node:22-alpine3.21
WORKDIR /app
RUN npm install --global prisma
COPY package*.json ./
RUN npm ci

COPY . .
RUN prisma generate

EXPOSE 4000
RUN prisma migrate deploy
CMD ["node", "index.js"]