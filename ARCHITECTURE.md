# University Information System - Architecture Documentation

## Table of Contents
- [System Architecture](#system-architecture)
- [Microservices Overview](#microservices-overview)
- [Technology Stack](#technology-stack)
- [Data Flow](#data-flow)
- [Security Architecture](#security-architecture)
- [Database Schema](#database-schema)

## System Architecture

The University Information System follows a microservices architecture pattern with the following key components:

```mermaid
graph TB
    subgraph "Client Layer"
        FE[React Frontend<br/>Port: 5173]
    end
    
    subgraph "Gateway Layer"
        GW[API Gateway<br/>Port: 8080]
    end
    
    subgraph "Service Discovery"
        EUR[Eureka Server<br/>Port: 8761]
    end
    
    subgraph "Business Services"
        US[User Service<br/>Port: 8082]
        SS[Student Service<br/>Port: 8081]
        TS[Teacher Service<br/>Port: 8082]
        PS[Programme Service<br/>Port: 8083]
        TMS[Timetable Service<br/>Port: 8084]
        GS[Grades Service<br/>Port: 8085]
        NS[Notification Service<br/>Port: 8086]
        AS[Admin Service<br/>Port: 8087]
    end
    
    subgraph "Data Layer"
        UDB[(User DB<br/>Port: 5432)]
        SDB[(Student DB<br/>Port: 5433)]
        TDB[(Teacher DB<br/>Port: 5434)]
        PDB[(Programme DB<br/>Port: 5435)]
        TMDB[(Timetable DB<br/>Port: 5436)]
        GDB[(Grades DB<br/>Port: 5437)]
        NDB[(Notification DB<br/>Port: 5439)]
        ADB[(Admin DB<br/>Port: 5438)]
    end
    
    FE -->|HTTP/REST| GW
    GW -->|Routes| US
    GW -->|Routes| SS
    GW -->|Routes| TS
    GW -->|Routes| PS
    GW -->|Routes| TMS
    GW -->|Routes| GS
    GW -->|Routes| NS
    GW -->|Routes| AS
    
    US -.->|Registers| EUR
    SS -.->|Registers| EUR
    TS -.->|Registers| EUR
    PS -.->|Registers| EUR
    TMS -.->|Registers| EUR
    GS -.->|Registers| EUR
    NS -.->|Registers| EUR
    AS -.->|Registers| EUR
    GW -.->|Discovers| EUR
    
    US -->|JDBC| UDB
    SS -->|JDBC| SDB
    TS -->|JDBC| TDB
    PS -->|JDBC| PDB
    TMS -->|JDBC| TMDB
    GS -->|JDBC| GDB
    NS -->|JDBC| NDB
    AS -->|JDBC| ADB
```

## Microservices Overview

### 1. Discovery Service (Eureka Server)
**Purpose:** Service registry and discovery

**Responsibilities:**
- Register all microservices
- Provide service location information
- Health monitoring of registered services
- Load balancing support

**Technology:** Spring Cloud Netflix Eureka

**Port:** 8761

**Dashboard:** http://localhost:8761

---

### 2. API Gateway
**Purpose:** Single entry point for all client requests

**Responsibilities:**
- Route requests to appropriate microservices
- Load balancing
- CORS configuration
- Request/response transformation
- Circuit breaking (future enhancement)

**Technology:** Spring Cloud Gateway

**Port:** 8080

**Routing Configuration:**
```yaml
routes:
  - id: user-service
    uri: lb://user-service
    predicates:
      - Path=/api/v1/users/**, /api/v1/auth/**
```

---

### 3. User Service (MS-Auth)
**Purpose:** Authentication and user management

**Responsibilities:**
- User registration
- User authentication (JWT)
- Role-based access control (RBAC)
- User profile management

**Port:** 8088

**Database:** user_db (Port: 5432)

**Key Entities:**
- User (id, firstName, lastName, email, password, role)

**Endpoints:**
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Authenticate user
- `GET /api/v1/users` - Get all users
- `GET /api/v1/users/{id}` - Get user by ID

---

### 4. Student Service (MS-Student)
**Purpose:** Student information management

**Responsibilities:**
- Student registration and enrollment
- Student profile management
- Academic history tracking
- Grade records

**Port:** 8081

**Database:** student_db (Port: 5433)

**Key Entities:**
- Student (id, firstName, lastName, email, dateOfBirth, enrollmentDate, programmeId)

**Endpoints:**
- `GET /api/v1/students` - Get all students
- `GET /api/v1/students/{id}` - Get student by ID
- `POST /api/v1/students` - Create student
- `PUT /api/v1/students/{id}` - Update student
- `DELETE /api/v1/students/{id}` - Delete student

---

### 5. Teacher Service (MS-Teacher)
**Purpose:** Teacher information management

**Responsibilities:**
- Teacher profile management
- Availability tracking
- Course assignments
- Department management

**Port:** 8088

**Database:** teacher_db (Port: 5434)

**Key Entities:**
- Teacher (id, firstName, lastName, email, department, specialization)

**Endpoints:**
- `GET /api/v1/teachers` - Get all teachers
- `GET /api/v1/teachers/{id}` - Get teacher by ID
- `POST /api/v1/teachers` - Create teacher
- `PUT /api/v1/teachers/{id}` - Update teacher
- `DELETE /api/v1/teachers/{id}` - Delete teacher

---

### 6. Programme Service (MS-Course)
**Purpose:** Academic programme and course management

**Responsibilities:**
- Programme/course catalog management
- Semester management
- Course prerequisites
- Credit management

**Port:** 8083

**Database:** programme_db (Port: 5435)

**Key Entities:**
- Programme (id, name, description, duration, credits)
- Module (id, name, code, credits, programmeId)

**Endpoints:**
- `GET /api/v1/programmes` - Get all programmes
- `GET /api/v1/programmes/{id}` - Get programme by ID
- `GET /api/v1/modules` - Get all modules

---

### 7. Timetable Service (MS-Schedule)
**Purpose:** Course scheduling and room management

**Responsibilities:**
- Class scheduling
- Room allocation
- Conflict detection
- Teacher availability checking

**Port:** 8084

**Database:** timetable_db (Port: 5436)

**Key Entities:**
- Schedule (id, moduleId, teacherId, roomId, dayOfWeek, startTime, endTime)
- Room (id, name, capacity, building)

---

### 8. Grades Service (MS-Exam)
**Purpose:** Examination and grading management

**Responsibilities:**
- Exam scheduling
- Grade recording
- Result publication
- Transcript generation

**Port:** 8085

**Database:** grades_db (Port: 5437)

**Key Entities:**
- Exam (id, moduleId, date, duration, totalMarks)
- Grade (id, studentId, examId, marks, grade)

---

### 9. Admin Service (MS-Admin)
**Purpose:** System administration

**Responsibilities:**
- System configuration
- User management
- Report generation
- Audit logging

**Port:** 8087

**Database:** admin_db (Port: 5438)

---

### 10. Notification Service
**Purpose:** Communication management

**Responsibilities:**
- Email notifications
- SMS notifications
- In-app notifications
- Notification templates

**Port:** 8086

**Database:** notification_db (Port: 5439)

## Technology Stack

### Backend Technologies

| Component | Technology | Version |
|-----------|-----------|---------|
| Language | Java | 17 |
| Framework | Spring Boot | 3.2.0 |
| Cloud | Spring Cloud | 2023.0.0 |
| Service Discovery | Netflix Eureka | Latest |
| API Gateway | Spring Cloud Gateway | Latest |
| ORM | Spring Data JPA | Latest |
| Database | PostgreSQL | 15 |
| Security | Spring Security + JWT | Latest |
| Monitoring | Spring Boot Actuator | Latest |
| Build Tool | Maven | 3.6+ |
| Containerization | Docker | Latest |

### Frontend Technologies

| Component | Technology |
|-----------|-----------|
| Framework | React |
| Build Tool | Vite |
| Language | JavaScript/TypeScript |
| HTTP Client | Axios |
| Routing | React Router |

### Infrastructure

| Component | Technology |
|-----------|-----------|
| Container Runtime | Docker |
| Orchestration | Docker Compose |
| Database | PostgreSQL 15 |
| Service Registry | Eureka Server |

## Data Flow

### User Registration Flow

```mermaid
sequenceDiagram
    participant Client
    participant Gateway
    participant Eureka
    participant UserService
    participant UserDB

    Client->>Gateway: POST /api/v1/auth/register
    Gateway->>Eureka: Discover user-service
    Eureka-->>Gateway: user-service location
    Gateway->>UserService: Forward request
    UserService->>UserService: Validate data
    UserService->>UserService: Hash password
    UserService->>UserDB: Save user
    UserDB-->>UserService: User saved
    UserService->>UserService: Generate JWT
    UserService-->>Gateway: Return token
    Gateway-->>Client: Return response
```

### Student Enrollment Flow

```mermaid
sequenceDiagram
    participant Client
    participant Gateway
    participant StudentService
    participant ProgrammeService
    participant StudentDB

    Client->>Gateway: POST /api/v1/students
    Gateway->>StudentService: Create student
    StudentService->>ProgrammeService: Validate programme
    ProgrammeService-->>StudentService: Programme valid
    StudentService->>StudentDB: Save student
    StudentDB-->>StudentService: Student saved
    StudentService-->>Gateway: Return student
    Gateway-->>Client: Return response
```

### Service Discovery Flow

```mermaid
sequenceDiagram
    participant Service
    participant Eureka
    participant Gateway

    Service->>Eureka: Register (heartbeat every 30s)
    Eureka-->>Service: Registration confirmed
    Gateway->>Eureka: Request service location
    Eureka-->>Gateway: Return service instances
    Gateway->>Service: Route request
    Service-->>Gateway: Return response
```

## Security Architecture

### Authentication Flow

1. **User Registration:**
   - Client sends credentials to `/api/v1/auth/register`
   - User Service validates and hashes password
   - User stored in database
   - JWT token generated and returned

2. **User Login:**
   - Client sends credentials to `/api/v1/auth/login`
   - User Service validates credentials
   - JWT token generated with user roles
   - Token returned to client

3. **Authenticated Requests:**
   - Client includes JWT in Authorization header
   - API Gateway validates token
   - Request forwarded to target service
   - Service processes request with user context

### Security Features

- **Password Hashing:** BCrypt algorithm
- **JWT Tokens:** Stateless authentication
- **Role-Based Access Control (RBAC):** STUDENT, TEACHER, ADMIN roles
- **CORS Configuration:** Configured in API Gateway
- **Database Security:** Separate databases per service

## Database Schema

### User Service Schema

```sql
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Student Service Schema

```sql
CREATE TABLE students (
    id BIGSERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    date_of_birth DATE,
    enrollment_date DATE NOT NULL,
    programme_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Teacher Service Schema

```sql
CREATE TABLE teachers (
    id BIGSERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    department VARCHAR(100),
    specialization VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Programme Service Schema

```sql
CREATE TABLE programmes (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    duration INTEGER,
    credits INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE modules (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    code VARCHAR(50) UNIQUE NOT NULL,
    credits INTEGER NOT NULL,
    programme_id BIGINT REFERENCES programmes(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Deployment Architecture

### Local Development

```
┌─────────────────────────────────────────────────────────┐
│                    Developer Machine                     │
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │ Eureka   │  │ Gateway  │  │ Services │             │
│  │ :8761    │  │ :8080    │  │ :808x    │             │
│  └──────────┘  └──────────┘  └──────────┘             │
│                                                          │
│  ┌──────────────────────────────────────────────────┐  │
│  │         Docker Compose                            │  │
│  │  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐   │  │
│  │  │ DB 1   │ │ DB 2   │ │ DB 3   │ │ ...    │   │  │
│  │  └────────┘ └────────┘ └────────┘ └────────┘   │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### Production Deployment (Future)

For production deployment, consider:
- **Kubernetes** for container orchestration
- **Config Server** for centralized configuration
- **API Gateway** with rate limiting and authentication
- **Load Balancers** for high availability
- **Monitoring** with Prometheus and Grafana
- **Logging** with ELK Stack (Elasticsearch, Logstash, Kibana)
- **CI/CD** with GitHub Actions or Jenkins

## Scalability Considerations

### Horizontal Scaling
- Each microservice can be scaled independently
- Eureka supports multiple instances of same service
- API Gateway provides load balancing

### Database Scaling
- Each service has its own database (database per service pattern)
- Can implement read replicas for read-heavy services
- Can partition data for large datasets

### Caching Strategy (Future Enhancement)
- Redis for session management
- Cache frequently accessed data
- Implement cache invalidation strategies

## Monitoring and Observability

### Health Checks
All services expose Actuator endpoints:
- `/actuator/health` - Service health status
- `/actuator/info` - Application information
- `/actuator/metrics` - Application metrics

### Service Discovery Dashboard
- Eureka Dashboard: http://localhost:8761
- View all registered services
- Monitor service health

### Future Enhancements
- **Distributed Tracing:** Spring Cloud Sleuth + Zipkin
- **Centralized Logging:** ELK Stack
- **Metrics Collection:** Prometheus + Grafana
- **Alerting:** Prometheus Alertmanager

## API Gateway Routing

### Route Configuration

| Path Pattern | Target Service | Description |
|-------------|----------------|-------------|
| `/api/v1/auth/**` | user-service | Authentication endpoints |
| `/api/v1/users/**` | user-service | User management |
| `/api/v1/students/**` | student-service | Student operations |
| `/api/v1/teachers/**` | teacher-service | Teacher operations |
| `/api/v1/programmes/**` | programme-service | Programme operations |
| `/api/v1/modules/**` | programme-service | Module operations |
| `/api/v1/schedules/**` | timetable-service | Schedule operations |
| `/api/v1/exams/**` | grades-service | Exam operations |
| `/api/v1/grades/**` | grades-service | Grade operations |
| `/api/v1/admin/**` | admin-service | Admin operations |
| `/api/v1/notifications/**` | notification-service | Notification operations |

### CORS Configuration

```yaml
globalcors:
  cors-configurations:
    '[/**]':
      allowedOrigins: "http://localhost:5173"
      allowedMethods:
        - GET
        - POST
        - PUT
        - DELETE
        - OPTIONS
      allowedHeaders: "*"
```

## Best Practices Implemented

1. **Database Per Service:** Each microservice has its own database
2. **Service Discovery:** Automatic service registration and discovery
3. **API Gateway Pattern:** Single entry point for all clients
4. **Health Checks:** Actuator endpoints for monitoring
5. **Centralized Routing:** All routing logic in API Gateway
6. **Independent Deployment:** Services can be deployed independently
7. **Technology Diversity:** Services can use different technologies if needed
8. **Fault Isolation:** Failure in one service doesn't affect others

## Future Enhancements

1. **Config Server:** Centralized configuration management
2. **Circuit Breaker:** Resilience4j for fault tolerance
3. **Distributed Tracing:** Spring Cloud Sleuth + Zipkin
4. **Message Queue:** RabbitMQ or Kafka for async communication
5. **Caching:** Redis for performance optimization
6. **API Documentation:** Swagger/OpenAPI integration
7. **Security:** OAuth2 + JWT for enhanced security
8. **Kubernetes Deployment:** Container orchestration

---

**Document Version:** 1.0  
**Last Updated:** December 2025
