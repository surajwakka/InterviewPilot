# ---------- Frontend build ----------
FROM node:20-alpine AS frontend-build
WORKDIR /workspace/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# ---------- Backend build ----------
FROM maven:3.9.9-eclipse-temurin-21 AS backend-build
WORKDIR /workspace
COPY backend/pom.xml backend/pom.xml
RUN mvn -f backend/pom.xml dependency:go-offline
COPY backend/src backend/src
COPY --from=frontend-build /workspace/frontend/dist backend/src/main/resources/static
RUN mvn -f backend/pom.xml clean package -DskipTests

# ---------- Runtime ----------
FROM eclipse-temurin:21-jre
WORKDIR /app
ENV PORT=8080
ENV UPLOAD_DIR=/app/uploads
RUN mkdir -p /app/uploads
COPY --from=backend-build /workspace/backend/target/interviewpilot-api-0.0.1-SNAPSHOT.jar app.jar
COPY --from=frontend-build /workspace/frontend/dist /app/static
EXPOSE 8080
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75.0", "-jar", "/app/app.jar"]
