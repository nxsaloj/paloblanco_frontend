FROM node:22.21.1-alpine3.21

WORKDIR /app
COPY package*.json ./
RUN yarn global add vite && yarn install --frozen-lockfile
COPY . .

EXPOSE 3005
CMD ["yarn", "dev", "--host", "0.0.0.0", "--port", "3005"]