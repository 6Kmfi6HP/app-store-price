FROM node:24-alpine AS frontend-build
WORKDIR /frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

FROM maven:3.9.11-eclipse-temurin-21-alpine AS backend-build
WORKDIR /build
COPY pom.xml ./
COPY src ./src
COPY --from=frontend-build /src/main/resources/static/ ./src/main/resources/static/
RUN mvn -B clean package -DskipTests

FROM amazoncorretto:21-alpine

ENV LANG=C.UTF-8
ENV TZ=Asia/Shanghai

RUN apk add --no-cache tzdata && \
    cp /usr/share/zoneinfo/${TZ} /etc/localtime && \
    echo "${TZ}" > /etc/timezone && \
    apk del tzdata && \
    rm -rf /var/cache/apk/*

WORKDIR /app
EXPOSE 8080
COPY --from=backend-build /build/target/app-store-price-*.jar ./app.jar
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
