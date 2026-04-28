# Stage 1: Build the frontend
FROM node:20 AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Stage 2: Build the backend and serve the app
FROM node:20
WORKDIR /app/backend
COPY backend/package.json ./
RUN npm install --legacy-peer-deps

# Copy backend source
COPY backend/ ./

# Generate Prisma client
RUN npx prisma generate

# Copy built frontend from Stage 1
COPY --from=frontend-builder /app/frontend/dist /app/frontend/dist

# Expose port (Cloud Run sets PORT env variable, defaulting to 8080)
ENV PORT=8080
EXPOSE 8080

# Start server
CMD ["npm", "start"]
