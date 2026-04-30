# Stage 1: Build the application
FROM node:22-alpine AS build

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json (if available)
COPY package*.json ./

# Install dependencies (using legacy peer deps due to lucide-react / React 19)
RUN npm install --legacy-peer-deps

# Copy the rest of the application code
COPY . .

# Build the Vite React app for production
RUN npm run build

# Stage 2: Serve the application with Nginx
FROM nginx:alpine

# Remove default nginx static assets
RUN rm -rf /usr/share/nginx/html/*

# Copy the custom nginx configuration file
# Note: Cloud Run requires listening on PORT environment variable, usually 8080.
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the build output from the first stage
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 8080 for Cloud Run
EXPOSE 8080

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
