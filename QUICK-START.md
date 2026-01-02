# Quick Start Guide

## 🚀 Starting the System

### Option 1: Using Batch Files (Recommended)

1. **Stop all services:**
   ```bash
   stop-all-services.bat
   ```

2. **Start all services:**
   ```bash
   start-all-services.bat
   ```
   
   This will:
   - Rebuild all services
   - Start them in the correct order
   - Open each service in a separate window
   - Start the frontend

### Option 2: Manual Start

1. **Start Discovery Service:**
   ```bash
   java -jar discovery-service/target/discovery-service-0.0.1-SNAPSHOT.jar
   ```
   Wait 15 seconds

2. **Start API Gateway:**
   ```bash
   java -jar api-gateway/target/api-gateway-0.0.1-SNAPSHOT.jar
   ```
   Wait 10 seconds

3. **Start User Service:**
   ```bash
   java -jar user-service/target/user-service-0.0.1-SNAPSHOT.jar
   ```
   Wait 8 seconds

4. **Start remaining services:**
   ```bash
   java -jar student-service/target/student-service-0.0.1-SNAPSHOT.jar
   java -jar teacher-service/target/teacher-service-0.0.1-SNAPSHOT.jar
   java -jar programme-service/target/programme-service-0.0.1-SNAPSHOT.jar
   java -jar timetable-service/target/timetable-service-0.0.1-SNAPSHOT.jar
   java -jar grades-service/target/grades-service-0.0.1-SNAPSHOT.jar
   java -jar admin-service/target/admin-service-0.0.1-SNAPSHOT.jar
   java -jar notification-service/target/notification-service-0.0.1-SNAPSHOT.jar
   ```

5. **Start Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

## 🌐 Access Points

- **Frontend Application:** http://localhost:5173
- **API Gateway:** http://localhost:8080
- **Eureka Dashboard:** http://localhost:8761

## 👥 User Roles

### Admin
- Full system access
- Manage students, teachers, programmes
- View system statistics

### Teacher
- View assigned courses
- Manage student grades
- View teaching schedule

### Student
- View enrolled courses
- Check grades and GPA
- View schedule

## 🔧 Troubleshooting

### CORS Errors
If you see CORS errors in the browser console:
1. Stop all services
2. Run `start-all-services.bat` to rebuild and restart

### Port Already in Use
If you get "port already in use" errors:
1. Run `stop-all-services.bat`
2. Wait 5 seconds
3. Run `start-all-services.bat`

### Services Not Connecting
1. Check Eureka dashboard (http://localhost:8761)
2. Ensure all services are registered
3. Wait 30 seconds for service discovery

## 📝 Notes

- Services start in separate CMD windows
- Each window shows the service logs
- Don't close the windows while using the application
- Frontend hot-reloads automatically on code changes
