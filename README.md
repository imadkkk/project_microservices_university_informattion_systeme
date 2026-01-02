# University Information System - Microservices Architecture

[![Java](https://img.shields.io/badge/Java-17-orange.svg)](https://www.oracle.com/java/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.0-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue.svg)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-Compose-blue.svg)](https://www.docker.com/)

## 📋 Table of Contents
- [Overview](#overview)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Database Access](#database-access)
- [API Endpoints](#api-endpoints)
- [Health Checks](#health-checks)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

The University Information System is a modular microservices-based application designed to manage various aspects of a university establishment. The system covers student management, teacher management, course scheduling, examinations, and administrative functions.

### Key Features
- **Microservices Architecture**: Independent, scalable services
- **Service Discovery**: Eureka-based service registration and discovery
- **API Gateway**: Centralized routing and security
- **Health Monitoring**: Spring Boot Actuator integration
- **Database Per Service**: PostgreSQL databases for data isolation
- **Frontend**: React-based user interface

## 🏗️ Architecture

The system consists of the following microservices:

| Service | Port | Description | CDC Requirement |
|---------|------|-------------|-----------------|
| **discovery-service** | 8761 | Eureka Server for service discovery | ✅ Service Discovery |
| **api-gateway** | 8080 | Spring Cloud Gateway for routing | ✅ API Gateway |
| **user-service** | 8082 | User authentication and authorization | ✅ MS-Auth |
| **student-service** | 8081 | Student management and enrollment | ✅ MS-Student |
| **teacher-service** | 8088 | Teacher profiles and availability | ✅ MS-Teacher |
| **programme-service** | 8083 | Course and program management | ✅ MS-Course |
| **timetable-service** | 8084 | Schedule and room reservations | ✅ MS-Schedule |
| **grades-service** | 8085 | Exam organization and results | ✅ MS-Exam |
| **admin-service** | 8087 | Administration console | ✅ MS-Admin |
| **notification-service** | 8086 | Notification management | ✅ Additional Service |
| **frontend** | 5173 | React web application | ✅ User Interface |

### Database Configuration

Each microservice has its own PostgreSQL database:

| Database | Port | Service |
|----------|------|---------|
| user_db | 5432 | user-service |
| student_db | 5433 | student-service |
| teacher_db | 5434 | teacher-service |
| programme_db | 5435 | programme-service |
| timetable_db | 5436 | timetable-service |
| grades_db | 5437 | grades-service |
| admin_db | 5438 | admin-service |
| notification_db | 5439 | notification-service |

**Default Credentials for all databases:**
- Username: `postgres`
- Password: `password`

## 📦 Prerequisites

Before running the application, ensure you have the following installed:

1. **Java Development Kit (JDK) 17**
   ```bash
   java -version
   # Should output: java version "17.x.x"
   ```

2. **Apache Maven 3.6+**
   ```bash
   mvn -version
   ```

3. **Docker and Docker Compose**
   ```bash
   docker --version
   docker-compose --version
   ```

4. **Node.js 16+ and npm** (for frontend)
   ```bash
   node --version
   npm --version
   ```

## 🚀 Installation

### Step 1: Clone the Repository

```bash
cd c:\Users\Elite\Downloads\university-information-system
```

### Step 2: Build All Microservices

Build all services using Maven from the root directory:

```bash
mvn clean install -DskipTests
```

This will:
- Compile all microservices
- Download dependencies
- Create JAR files in each service's `target/` directory

**Expected output:** `BUILD SUCCESS` for all modules

### Step 3: Install Docker (If Not Already Installed)

#### Windows Installation

If you don't have Docker installed, you have two options:

**Option A: Install Docker Desktop (Recommended)**

1. Download Docker Desktop from: https://www.docker.com/products/docker-desktop/
2. Install and restart your computer
3. Start Docker Desktop
4. Verify installation:
   ```bash
   docker --version
   docker compose version
   ```

**Option B: Use Manual PostgreSQL Installation**

If you prefer not to use Docker, you can install PostgreSQL manually:

1. Download PostgreSQL 15 from: https://www.postgresql.org/download/windows/
2. Install PostgreSQL with default settings
3. Remember the password you set for the `postgres` user
4. Create the databases manually (see [Manual Database Setup](#manual-database-setup) below)

### Step 4: Start PostgreSQL Databases

#### Using Docker Compose (Recommended)

Start all PostgreSQL databases using Docker Compose:

```bash
docker compose up -d
```

**Note:** Modern Docker uses `docker compose` (without hyphen). If that doesn't work, try `docker-compose up -d`

Verify databases are running:

```bash
docker ps
```

You should see 8 PostgreSQL containers running.

#### Manual Database Setup (Alternative)

If you installed PostgreSQL manually instead of using Docker, create the databases:

```sql
-- Connect to PostgreSQL as postgres user
psql -U postgres

-- Create databases
CREATE DATABASE user_db;
CREATE DATABASE student_db;
CREATE DATABASE teacher_db;
CREATE DATABASE programme_db;
CREATE DATABASE timetable_db;
CREATE DATABASE grades_db;
CREATE DATABASE admin_db;
CREATE DATABASE notification_db;

-- Exit psql
\q
```

**Then update each service's `application.yml`** to use `localhost` instead of container names:
- user-service: Already uses `localhost:5432`
- student-service: Already uses `localhost:5433` → Change to `localhost:5432`
- teacher-service: Already uses `localhost:5434` → Change to `localhost:5432`
- programme-service: Uses `localhost:5435` → Change to `localhost:5432`
- timetable-service: Uses `timetable-db:5432` → Change to `localhost:5432`
- grades-service: Uses `grades-db:5432` → Change to `localhost:5432`
- admin-service: Uses `admin-db:5432` → Change to `localhost:5432`
- notification-service: Uses `notification-db:5432` → Change to `localhost:5432`

**Note:** With manual installation, all databases will run on the same PostgreSQL instance on port 5432.

## ▶️ Running the Application

The services must be started in a specific order to ensure proper registration and routing.

### Order of Execution

#### 1. Start Discovery Service (Eureka)

```bash
java -jar discovery-service/target/discovery-service-0.0.1-SNAPSHOT.jar
```

**Wait until you see:** `Started DiscoveryServiceApplication`

**Verify:** Open http://localhost:8761 in your browser to see the Eureka Dashboard

#### 2. Start API Gateway

Open a **new terminal** and run:

```bash
java -jar api-gateway/target/api-gateway-0.0.1-SNAPSHOT.jar
```

**Wait until you see:** `Started ApiGatewayApplication`

#### 3. Start User Service

Open a **new terminal** and run:

```bash
java -jar user-service/target/user-service-0.0.1-SNAPSHOT.jar
```

**Wait until you see:** `Started UserServiceApplication`

#### 4. Start Student Service

Open a **new terminal** and run:

```bash
java -jar student-service/target/student-service-0.0.1-SNAPSHOT.jar
```

#### 5. Start Teacher Service

Open a **new terminal** and run:

```bash
java -jar teacher-service/target/teacher-service-0.0.1-SNAPSHOT.jar
```

#### 6. Start Programme Service

Open a **new terminal** and run:

```bash
java -jar programme-service/target/programme-service-0.0.1-SNAPSHOT.jar
```

#### 7. Start Timetable Service

Open a **new terminal** and run:

```bash
java -jar timetable-service/target/timetable-service-0.0.1-SNAPSHOT.jar
```

#### 8. Start Grades Service

Open a **new terminal** and run:

```bash
java -jar grades-service/target/grades-service-0.0.1-SNAPSHOT.jar
```

#### 9. Start Admin Service

Open a **new terminal** and run:

```bash
java -jar admin-service/target/admin-service-0.0.1-SNAPSHOT.jar
```

#### 10. Start Notification Service

Open a **new terminal** and run:

```bash
java -jar notification-service/target/notification-service-0.0.1-SNAPSHOT.jar
```

#### 11. Start Frontend

Open a **new terminal**, navigate to the frontend directory, and run:

```bash
cd frontend
npm install
npm run dev
```

**Access the application:** http://localhost:5173

### Verification

After starting all services, verify they are registered with Eureka:

1. Open http://localhost:8761
2. Check "Instances currently registered with Eureka"
3. You should see all services listed

## 🗄️ Database Access

### Using psql Command Line

Connect to any database using psql:

```bash
# User Service Database
docker exec -it user-db psql -U postgres -d user_db

# Student Service Database
docker exec -it student-db psql -U postgres -d student_db

# Teacher Service Database
docker exec -it teacher-db psql -U postgres -d teacher_db

# Programme Service Database
docker exec -it programme-db psql -U postgres -d programme_db

# Timetable Service Database
docker exec -it timetable-db psql -U postgres -d timetable_db

# Grades Service Database
docker exec -it grades-db psql -U postgres -d grades_db

# Admin Service Database
docker exec -it admin-db psql -U postgres -d admin_db

# Notification Service Database
docker exec -it notification-db psql -U postgres -d notification_db
```

### Using Database GUI Tools

You can also connect using tools like pgAdmin, DBeaver, or DataGrip:

**Example connection for user_db:**
- Host: `localhost`
- Port: `5432`
- Database: `user_db`
- Username: `postgres`
- Password: `password`

**For other databases, use their respective ports (5433-5439)**

### Common SQL Commands

```sql
-- List all tables
\dt

-- Describe a table
\d table_name

-- View all users
SELECT * FROM users;

-- Exit psql
\q
```

## 🔌 API Endpoints

All API requests should go through the API Gateway at `http://localhost:8080`

### Authentication Endpoints (User Service)

```bash
# Register a new user
POST http://localhost:8080/api/v1/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@university.com",
  "password": "password123",
  "role": "STUDENT"
}

# Login
POST http://localhost:8080/api/v1/auth/login
Content-Type: application/json

{
  "email": "john.doe@university.com",
  "password": "password123"
}
```

### Student Endpoints

```bash
# Get all students
GET http://localhost:8080/api/v1/students

# Get student by ID
GET http://localhost:8080/api/v1/students/{id}

# Create student
POST http://localhost:8080/api/v1/students

# Update student
PUT http://localhost:8080/api/v1/students/{id}

# Delete student
DELETE http://localhost:8080/api/v1/students/{id}
```

### Teacher Endpoints

```bash
# Get all teachers
GET http://localhost:8080/api/v1/teachers

# Get teacher by ID
GET http://localhost:8080/api/v1/teachers/{id}
```

### Programme Endpoints

```bash
# Get all programmes
GET http://localhost:8080/api/v1/programmes

# Get programme by ID
GET http://localhost:8080/api/v1/programmes/{id}
```

## 🏥 Health Checks

All microservices are equipped with Spring Boot Actuator for health monitoring.

### Check Service Health

```bash
# Discovery Service
curl http://localhost:8761/actuator/health

# API Gateway
curl http://localhost:8080/actuator/health

# User Service
curl http://localhost:8082/actuator/health

# Student Service
curl http://localhost:8081/actuator/health

# Teacher Service
curl http://localhost:8082/actuator/health

# Programme Service
curl http://localhost:8083/actuator/health

# Timetable Service
curl http://localhost:8084/actuator/health

# Grades Service
curl http://localhost:8085/actuator/health

# Notification Service
curl http://localhost:8086/actuator/health

# Admin Service
curl http://localhost:8087/actuator/health
```

### Available Actuator Endpoints

Each service exposes the following endpoints:

- `/actuator/health` - Health status
- `/actuator/info` - Application information
- `/actuator/metrics` - Application metrics

## 🔧 Troubleshooting

### Issue: Service not registering with Eureka

**Solution:**
1. Ensure Discovery Service is running first
2. Wait 30-60 seconds for registration
3. Check service logs for connection errors
4. Verify `eureka.client.serviceUrl.defaultZone` in application.yml

### Issue: 503 Service Unavailable

**Solution:**
1. Check if the target service is running
2. Verify service is registered in Eureka (http://localhost:8761)
3. Check API Gateway routing configuration
4. Ensure databases are running: `docker ps`

### Issue: Database connection failed

**Solution:**
1. Verify Docker containers are running: `docker ps`
2. Check database logs: `docker logs <container-name>`
3. Restart databases: `docker-compose restart`
4. Verify connection string in application.yml

### Issue: Port already in use

**Solution:**
```bash
# Windows - Find process using port
netstat -ano | findstr :<PORT>

# Kill the process
taskkill /PID <PID> /F
```

### Issue: Build failures

**Solution:**
1. Clean Maven cache: `mvn clean`
2. Update dependencies: `mvn clean install -U`
3. Verify Java version: `java -version` (should be 17)
4. Check Maven version: `mvn -version` (should be 3.6+)

### Issue: Frontend not loading

**Solution:**
1. Clear npm cache: `npm cache clean --force`
2. Delete node_modules: `rm -rf node_modules`
3. Reinstall dependencies: `npm install`
4. Check if backend services are running

## 📊 Monitoring and Observability

### Eureka Dashboard
- URL: http://localhost:8761
- View all registered services
- Monitor service health and status

### Service Health Endpoints
All services expose health endpoints at `/actuator/health` for monitoring

## 🛑 Stopping the Application

### Stop All Services

1. Press `Ctrl+C` in each terminal running a service
2. Stop Docker containers:
   ```bash
   docker-compose down
   ```

### Stop and Remove All Data

```bash
docker-compose down -v
```

This will remove all database volumes and data.

## 📝 CDC Compliance

This project fully complies with the Cahier des charges (CDC) requirements:

### ✅ Functional Scope
- **MS-Auth** (user-service): User management, roles, authentication
- **MS-Student** (student-service): Student records, enrollment, grades
- **MS-Teacher** (teacher-service): Teacher profiles, availability, courses
- **MS-Course** (programme-service): Course management, semesters, programs
- **MS-Schedule** (timetable-service): Course scheduling, room reservations
- **MS-Exam** (grades-service): Exam organization, results
- **MS-Admin** (admin-service): Administration console

### ✅ Technical Requirements
- **Architecture**: Microservices with independent databases
- **API Gateway**: Spring Cloud Gateway for routing and security
- **Service Discovery**: Eureka Server
- **Databases**: PostgreSQL for each service
- **Observability**: Spring Boot Actuator with health checks
- **Containerization**: Docker Compose for database orchestration
- **Backend**: Java 17 + Spring Boot 3.2.0
- **Frontend**: React with Vite

## 📚 Additional Resources

- [Spring Boot Documentation](https://docs.spring.io/spring-boot/docs/current/reference/html/)
- [Spring Cloud Documentation](https://spring.io/projects/spring-cloud)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Docker Documentation](https://docs.docker.com/)

## 👥 Support

For issues or questions, please refer to the troubleshooting section or check the service logs for detailed error messages.

---

**Last Updated:** December 2025
