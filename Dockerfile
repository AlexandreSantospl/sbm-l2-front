FROM node:24-alpine
WORKDIR /app

ARG VITE_API_URL=http://localhost:5133
ENV VITE_API_URL=$VITE_API_URL

COPY package.json ./
RUN npm install --legacy-peer-deps

COPY . .

RUN npm run build

EXPOSE 3000
CMD ["npm", "run", "serve", "--", "--host", "0.0.0.0", "--port", "3000"]
