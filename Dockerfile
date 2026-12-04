
# Stage 1: Build React application
FROM node:26-alpine AS build

WORKDIR /app

# Copy package.json
COPY package.json ./

# Generate package-lock.json and install dependencies inside Docker
RUN npm install

# Copy application source
COPY . .

# Build React production assets
RUN npm run build

# Stage 2: Nginx runtime
FROM nginx:1.27-alpine AS runtime

COPY nginx/default.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
