FROM node:20

# Create app directory
WORKDIR /app

# Copy package files (package.json and package-lock.json)
COPY package*.json ./

# Install app dependencies
RUN npm install

# Copy application source
COPY . .

# Build NestJS application
RUN npm run build

# Set environment variable for production optimization
ENV NODE_ENV=production

# Expose the port your app runs on
EXPOSE 3000

# Start the NestJS application
CMD ["node", "dist/main.js"]
