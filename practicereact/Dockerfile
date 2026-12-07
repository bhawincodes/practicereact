# Stage 1: Build the React application
FROM node:22-alpine AS builder

WORKDIR /app

# Copy dependency files first to leverage Docker layer caching.
# Node 22 ships npm 10, which rejects this npm 11 lockfile
# (optional @emnapi packages used by Rolldown's wasm binding).
COPY package*.json ./
RUN npm install -g npm@11.6.2 && npm ci

# Copy the rest of the source code and build the app
COPY . .
RUN npm run build

# Stage 2: Serve the built files with Nginx
FROM nginx:alpine

# Send client-side routes such as /finance back to the React app.
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built static files from Stage 1 to Nginx's default public folder
# Note: Change "/app/dist" to "/app/build" if using Create React App instead of Vite
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80 and start Nginx
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
