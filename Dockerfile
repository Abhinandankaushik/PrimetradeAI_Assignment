# Frontend (Vite dev)
FROM node:20-alpine

WORKDIR /app

COPY package.json bun.lockb* package-lock.json* pnpm-lock.yaml* yarn.lock* ./
RUN npm install

COPY . .

EXPOSE 8080

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "8080"]
