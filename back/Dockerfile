FROM node:22-alpine3.21
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
# OK au build (ne nécessite pas la DB)
RUN npx prisma generate

EXPOSE 4000
# Migration à l’exécution (DB dispo via compose)
CMD ["sh","-c","npx prisma migrate deploy && node index.js"]