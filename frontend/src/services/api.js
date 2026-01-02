import axios from 'axios';

// API Base URL - connects to API Gateway
const API_BASE_URL = 'http://localhost:8080/api/v1';

// Create axios instance with default config
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests if it exists
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Handle response errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Unauthorized - clear token and redirect to login
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    login: async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        return response.data;
    },

    register: async (userData) => {
        const response = await api.post('/auth/register', userData);
        return response.data;
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },
};

// User API
export const userAPI = {
    getProfile: async () => {
        const response = await api.get('/users/profile');
        return response.data;
    },

    updateProfile: async (userData) => {
        const response = await api.put('/users/profile', userData);
        return response.data;
    },

    healthCheck: async () => {
        const response = await api.get('/users/health');
        return response.data;
    },

    getAllUsers: async () => {
        const response = await api.get('/users');
        return response.data;
    },

    getUserById: async (id) => {
        const response = await api.get(`/users/${id}`);
        return response.data;
    },

    deleteUser: async (id) => {
        const response = await api.delete(`/users/${id}`);
        return response.data;
    },
};

// Student API
export const studentAPI = {
    getAllStudents: async () => {
        const response = await api.get('/students');
        return response.data;
    },

    getStudentById: async (id) => {
        const response = await api.get(`/students/${id}`);
        return response.data;
    },

    createStudent: async (studentData) => {
        const response = await api.post('/students', studentData);
        return response.data;
    },

    updateStudent: async (id, studentData) => {
        const response = await api.put(`/students/${id}`, studentData);
        return response.data;
    },

    deleteStudent: async (id) => {
        const response = await api.delete(`/students/${id}`);
        return response.data;
    },
    getStudentsByProgramme: async (programmeId) => {
        const response = await api.get(`/students/programme/${programmeId}`);
        return response.data;
    },
    getByUserId: async (userId) => {
        const response = await api.get(`/students/user/${userId}`);
        return response.data;
    },
    getStudentsByClassName: async (className) => {
        const response = await api.get(`/students?className=${className}`);
        return response.data;
    },
    importStudents: async (formData) => {
        const response = await api.post('/students/import', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },
};

// Teacher API
export const teacherAPI = {
    getAllTeachers: async () => {
        const response = await api.get('/teachers');
        return response.data;
    },

    getTeacherById: async (id) => {
        const response = await api.get(`/teachers/${id}`);
        return response.data;
    },

    createTeacher: async (teacherData) => {
        const response = await api.post('/teachers', teacherData);
        return response.data;
    },

    updateTeacher: async (id, teacherData) => {
        const response = await api.put(`/teachers/${id}`, teacherData);
        return response.data;
    },

    deleteTeacher: async (id) => {
        const response = await api.delete(`/teachers/${id}`);
        return response.data;
    },
    getTeachersByProgramme: async (programmeId) => {
        const response = await api.get(`/teachers/programme/${programmeId}`);
        return response.data;
    },
    getTeacherByUserId: async (userId) => {
        const response = await api.get(`/teachers/user/${userId}`);
        return response.data;
    },
};

// Programme API
export const programmeAPI = {
    getAllProgrammes: async () => {
        const response = await api.get('/programmes');
        return response.data;
    },

    getProgrammeById: async (id) => {
        const response = await api.get(`/programmes/${id}`);
        return response.data;
    },

    createProgramme: async (programmeData) => {
        const response = await api.post('/programmes', programmeData);
        return response.data;
    },

    updateProgramme: async (id, programmeData) => {
        const response = await api.put(`/programmes/${id}`, programmeData);
        return response.data;
    },

    deleteProgramme: async (id) => {
        const response = await api.delete(`/programmes/${id}`);
        return response.data;
    },

    // Course (Module) operations
    getAllCourses: async () => {
        const response = await api.get('/programmes/courses');
        return response.data;
    },

    addCourse: async (programmeId, courseData) => {
        const response = await api.post(`/programmes/${programmeId}/courses`, courseData);
        return response.data;
    },

    updateCourse: async (courseId, courseData) => {
        const response = await api.put(`/programmes/courses/${courseId}`, courseData);
        return response.data;
    },

    deleteCourse: async (courseId) => {
        const response = await api.delete(`/programmes/courses/${courseId}`);
        return response.data;
    },

    getCoursesByTeacher: async (teacherId) => {
        const response = await api.get(`/programmes/courses/teacher/${teacherId}`);
        return response.data;
    },
};

// Timetable API
export const timetableAPI = {
    getAllSchedules: async () => {
        const response = await api.get('/timetables');
        return response.data;
    },

    getScheduleById: async (id) => {
        const response = await api.get(`/timetables/${id}`);
        return response.data;
    },

    createSchedule: async (scheduleData) => {
        const response = await api.post('/timetables', scheduleData);
        return response.data;
    },

    updateSchedule: async (id, scheduleData) => {
        const response = await api.put(`/timetables/${id}`, scheduleData);
        return response.data;
    },

    deleteSchedule: async (id) => {
        const response = await api.delete(`/timetables/${id}`);
        return response.data;
    },

    getSchedulesByProgramme: async (programmeId) => {
        const response = await api.get(`/timetables/programme/${programmeId}`);
        return response.data;
    },

    getSchedulesByTeacher: async (teacherId) => {
        const response = await api.get(`/timetables/teacher/${teacherId}`);
        return response.data;
    },
};


// Grades API
export const gradesAPI = {
    getAllGrades: async () => {
        const response = await api.get('/grades');
        return response.data;
    },

    getGradeById: async (id) => {
        const response = await api.get(`/grades/${id}`);
        return response.data;
    },

    getGradesByStudent: async (studentId) => {
        const response = await api.get(`/grades/student/${studentId}`);
        return response.data;
    },

    createGrade: async (gradeData) => {
        const response = await api.post('/grades', gradeData);
        return response.data;
    },

    getGradesByCourse: async (courseId) => {
        const response = await api.get(`/grades/course/${courseId}`);
        return response.data;
    },

    updateGrade: async (id, gradeData) => {
        const response = await api.put(`/grades/${id}`, gradeData);
        return response.data;
    },

    deleteGrade: async (id) => {
        const response = await api.delete(`/grades/${id}`);
        return response.data;
    },

    getAllExams: async () => {
        const response = await api.get('/exams');
        return response.data;
    },
};

export default api;
