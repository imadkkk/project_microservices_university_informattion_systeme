import { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { studentAPI, programmeAPI, gradesAPI, teacherAPI } from '../../services/api';
import '../admin/AdminStudents.css';

const StudentDashboard = () => {
    const { user } = useAuth();
    const [student, setStudent] = useState(null);
    const [programme, setProgramme] = useState(null);
    const [courses, setCourses] = useState([]);
    const [grades, setGrades] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.id) {
            fetchStudentPortalData();
        }
    }, [user]);

    const fetchStudentPortalData = async () => {
        try {
            setLoading(true);
            // 1. Get Student Record
            const studentData = await studentAPI.getByUserId(user.id);
            setStudent(studentData);

            if (studentData.programmeId) {
                // 2. Get assigned Programme with its courses
                const progData = await programmeAPI.getProgrammeById(studentData.programmeId);
                setProgramme(progData);

                if (progData.courses) {
                    // Enrich courses with teacher names if possible
                    const enrichedCourses = await Promise.all(progData.courses.map(async (course) => {
                        if (course.teacherId) {
                            try {
                                const teacher = await teacherAPI.getTeacherById(course.teacherId);
                                return { ...course, teacherName: `${teacher.firstName} ${teacher.lastName}` };
                            } catch (e) {
                                return { ...course, teacherName: 'TBD' };
                            }
                        }
                        return { ...course, teacherName: 'No Teacher' };
                    }));
                    setCourses(enrichedCourses);
                }
            }

            // 3. Get Student Grades
            const gradesData = await gradesAPI.getGradesByStudent(studentData.id);
            setGrades(gradesData);
        } catch (error) {
            console.error('Error fetching student data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="admin-layout">
                <Sidebar />
                <div className="admin-content"><div className="loading">Loading Your Portal...</div></div>
            </div>
        );
    }

    return (
        <div className="admin-layout">
            <Sidebar />
            <div className="admin-content">
                <div className="page-header">
                    <div>
                        <h1>Student Portal: Welcome {student?.firstName}</h1>
                        <p className="page-subtitle">Enrolled in {programme?.name || 'Academic Programme'}</p>
                    </div>
                    <div style={{ textAlign: 'right', background: 'white', padding: '10px 20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                        <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Account Email</div>
                        <div style={{ fontWeight: '600', color: '#1e293b' }}>{student?.email}</div>
                    </div>
                </div>

                <div className="stats-row">
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: '#EEF2FF', color: '#4F46E5', fontSize: '2rem' }}>🎓</div>
                        <div className="stat-value">{programme ? 1 : 0}</div>
                        <div className="stat-label">Programme Status</div>
                        {programme && <div style={{ fontSize: '0.8rem', color: '#4F46E5', fontWeight: 'bold' }}>{programme.name}</div>}
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: '#F0FDF4', color: '#10B981', fontSize: '2rem' }}>📝</div>
                        <div className="stat-value">{grades.length}</div>
                        <div className="stat-label">Grades Issued</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: '#FEF3C7', color: '#F59E0B', fontSize: '2rem' }}>📑</div>
                        <div className="stat-value">{courses.length}</div>
                        <div className="stat-label">Tracked Modules</div>
                    </div>
                </div>

                <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1.5rem', marginTop: '2rem' }}>
                    {/* Curriculum Section */}
                    <div className="card" style={{ background: 'white', padding: '1.5rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                        <h3 style={{ margin: '0 0 1rem 0' }}>My Curriculum (Modules)</h3>
                        {courses.length > 0 ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {courses.map(course => (
                                    <div key={course.id} style={{ padding: '15px', background: '#f8fafc', borderRadius: '8px', borderLeft: '4px solid #10b981', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <div style={{ fontWeight: 'bold' }}>{course.code}: {course.name}</div>
                                            <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Instructor: <span style={{ color: '#4F46E5', fontWeight: '600' }}>{course.teacherName}</span></div>
                                        </div>
                                        <div style={{ textAlign: 'right', fontSize: '0.8rem', color: '#94a3b8' }}>
                                            {course.credits} Credits
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p style={{ color: '#94a3b8', fontStyle: 'italic', textAlign: 'center', padding: '20px' }}>
                                No subject modules found for your programme.
                            </p>
                        )}
                    </div>

                    {/* Performance Section */}
                    <div className="card" style={{ background: 'white', padding: '1.5rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                        <h3 style={{ margin: '0 0 1rem 0' }}>Academic Performance</h3>
                        {grades.length > 0 ? (
                            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <thead>
                                        <tr style={{ textAlign: 'left', borderBottom: '2px solid #f1f5f9' }}>
                                            <th style={{ padding: '10px 5px', fontSize: '0.8rem', color: '#64748b' }}>Module</th>
                                            <th style={{ padding: '10px 5px', fontSize: '0.8rem', color: '#64748b' }}>Type</th>
                                            <th style={{ padding: '10px 5px', fontSize: '0.8rem', color: '#64748b', textAlign: 'right' }}>Score</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {grades.map((g, idx) => {
                                            const course = courses.find(c => c.id === g.courseId);
                                            return (
                                                <tr key={idx} style={{ borderBottom: '1px solid #f8fafc' }}>
                                                    <td style={{ padding: '12px 5px' }}>
                                                        <div style={{ fontSize: '0.9rem', fontWeight: '500' }}>{course ? course.name : `Module ${g.courseId}`}</div>
                                                        {g.feedback && <div style={{ fontSize: '0.75rem', color: '#64748b' }}>"{g.feedback}"</div>}
                                                    </td>
                                                    <td style={{ padding: '12px 5px', fontSize: '0.8rem', color: '#64748b' }}>{g.gradeType}</td>
                                                    <td style={{ padding: '12px 5px', fontSize: '1.1rem', fontWeight: 'bold', color: g.score >= 50 ? '#10b981' : '#ef4444', textAlign: 'right' }}>
                                                        {g.score}%
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '30px', color: '#94a3b8' }}>
                                📑 Official transcripts will appear here once processed.
                            </div>
                        )}
                    </div>
                </div>

                <div style={{ marginTop: '2rem', background: 'white', padding: '1.5rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                    <h3 style={{ margin: '0 0 1rem 0' }}>Portal Quick Links</h3>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <a href="/schedule" className="btn btn-secondary" style={{ textDecoration: 'none' }}>📅 Personal Timetable</a>
                        <a href="/grades" className="btn btn-secondary" style={{ textDecoration: 'none' }}>📜 Full Transcript</a>
                        <a href="/profile" className="btn btn-secondary" style={{ textDecoration: 'none' }}>👤 Account Settings</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
