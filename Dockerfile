FROM node:18

WORKDIR /app

RUN apt-get update && apt-get install -y build-essential python3

COPY package*.json ./
RUN npm install
RUN npm rebuild bcrypt

COPY . .

EXPOSE 3001

CMD ["npm", "start"]