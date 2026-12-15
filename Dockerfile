FROM node:22-alpine

WORKDIR /app

# Install dependencies before copying the rest of the application.
COPY package*.json ./
RUN npm install

# Copy the application files into the image.
COPY . .

EXPOSE 8080

# Cloud Run provides PORT at runtime; the app defaults to 8080.
CMD ["npm", "start"]