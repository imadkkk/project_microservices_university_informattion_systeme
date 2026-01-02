import { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import { useAuth } from '../../context/AuthContext';
import { teacherAPI, programmeAPI, studentAPI, gradesAPI } from '../../services/api';
import '../admin/AdminStudents.css';

const TeacherDashboard = () => {
    const { user } = useAuth();
    const [teacher, setTeacher] = useState(null);
    const [assignedCourses, setAssignedCourses] = useState([]);
    const [mySchedule, setMySchedule] = useState([]);
    const [myStudents, setMyStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.id) {
            fetchTeacherPortalData();
        }
    }, [user]);

    const fetchTeacherPortalData = async () => {
        try {
            setLoading(true);
            // 1. Get Teacher Profile
            const teacherData = await teacherAPI.getTeacherByUserId(user.id);
            setTeacher(teacherData);

            if (teacherData) {
                // 2. Get specific courses assigned to this teacher
                const courses = await programmeAPI.getCoursesByTeacher(teacherData.id);
                setAssignedCourses(courses);

                // 3. Get Weekly Schedule (Sessions)
                try {
                    const schedules = await timetableAPI.getSchedulesByTeacher(teacherData.id);
                    setMySchedule(schedules);
                } catch (err) {
                    console.error('Error fetching schedule:', err);
                }

                // 4. Get students in the managed class (if any)
                if (teacherData.managedClassName) {
                    try {
                        const students = await studentAPI.getStudentsByClassName(teacherData.managedClassName);
                        setMyStudents(students);
                    } catch (err) {
                        console.error('Error fetching class students:', err);
                    }
                } else if (teacherData.programmeId) {
                    // Fallback to programme students
                    const students = await studentAPI.getStudentsByProgramme(teacherData.programmeId);
                    setMyStudents(students);
                }
            }
        } catch (error) {
            console.error('Error fetching teacher data:', error);
        } finally {
            setLoading(false);
        }
    };

    const [showGradeModal, setShowGradeModal] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [gradeForm, setGradeForm] = useState({
        courseId: '',
        score: '',
        gradeType: 'Exam',
        feedback: ''
    });

    const handleOpenGradeModal = (student) => {
        setSelectedStudent(student);
        setGradeForm({ ...gradeForm, courseId: assignedCourses[0]?.id || '' });
        setShowGradeModal(true);
    };

    const handleGradeSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...gradeForm,
                studentId: selectedStudent.id,
                teacherId: teacher.id,
                score: parseFloat(gradeForm.score)
            };
            await gradesAPI.createGrade(payload);
            setShowGradeModal(false);
            alert('Grade submitted for ' + selectedStudent.firstName);
        } catch (error) {
            alert('Error submitting grade: ' + error.message);
        }
    };

    if (loading) {
        return (
            <div className="admin-layout">
                <Sidebar />
                <div className="admin-content"><div className="loading">Loading Teacher Portal...</div></div>
            </div>
        );
    }

    return (
        <div className="admin-layout">
            <Sidebar />
            <div className="admin-content">
                <div className="page-header">
                    <div>
                        <h1>Professor Portal: Welcome {teacher?.lastName}</h1>
                        <p className="page-subtitle">
                            {teacher?.specialization ? `${teacher.specialization} Expert • ` : ''}
                            Managing {assignedCourses.length} assigned subject modules
                        </p>
                    </div>
                </div>

                <div className="stats-row">
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: '#EEF2FF', color: '#4F46E5', fontSize: '2rem' }}>📖</div>
                        <div className="stat-value">{assignedCourses.length}</div>
                        <div className="stat-label">My Modules</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: '#F0FDF4', color: '#10B981', fontSize: '2rem' }}>🎓</div>
                        <div className="stat-value">{myStudents.length}</div>
                        <div className="stat-label">Students in Programme</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: '#FEF3C7', color: '#F59E0B', fontSize: '2rem' }}>🏛️</div>
                        <div className="stat-value">{teacher?.department || 'Faculty'}</div>
                        <div className="stat-label">Department</div>
                    </div>
                </div>

                <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '1.5rem', marginTop: '2rem' }}>
                    {/* My Courses Section */}
                    <div className="card" style={{ background: 'white', padding: '1.5rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                        <h3 style={{ margin: '0 0 1rem 0', display: 'flex', justifyContent: 'space-between' }}>
                            Assigned Courses
                            <span style={{ fontSize: '0.8rem', fontWeight: 'normal', color: '#64748b' }}>Curriculum {new Date().getFullYear()}</span>
                        </h3>
                        {assignedCourses.length > 0 ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {assignedCourses.map(course => (
                                    <div key={course.id} style={{ padding: '15px', background: '#f8fafc', borderRadius: '8px', borderLeft: '4px solid #4F46E5', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <div style={{ fontWeight: 'bold', fontSize: '1.05rem' }}>{course.code}: {course.name}</div>
                                            <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Credits: {course.credits} • Theoretical/Practical</div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <button className="btn btn-secondary btn-sm" style={{ padding: '4px 8px', fontSize: '0.8rem' }}>Gradebook</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div style={{ padding: '30px', textAlign: 'center', background: '#f8fafc', borderRadius: '8px', color: '#94a3b8' }}>
                                🚫 No specific subjects assigned to you yet.
                                <br />
                                <small>Contact Admin to link your profile to a Module.</small>
                            </div>
                        )}
                    </div>

                    {/* Weekly Schedule / Sessions Section */}
                    <div className="card" style={{ background: 'white', padding: '1.5rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                        <h3 style={{ margin: '0 0 1rem 0' }}>Academic Timetable (Sessions)</h3>
                        {mySchedule.length > 0 ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                                {mySchedule.sort((a, b) => {
                                    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
                                    return days.indexOf(a.dayOfWeek) - days.indexOf(b.dayOfWeek);
                                }).map(session => (
                                    <div key={session.id} style={{ padding: '12px', background: '#f8fafc', borderRadius: '8px', borderLeft: '4px solid #10B981', display: 'flex', justifyContent: 'space-between' }}>
                                        <div>
                                            <div style={{ fontWeight: '600' }}>{session.dayOfWeek}</div>
                                            <div style={{ fontSize: '0.85rem', color: '#64748b' }}>
                                                {session.startTime.substring(0, 5)} - {session.endTime.substring(0, 5)}
                                            </div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ fontWeight: '500', color: '#4F46E5' }}>Room {session.room}</div>
                                            <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Course ID: {session.courseId}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div style={{ padding: '20px', textAlign: 'center', color: '#94a3b8', fontStyle: 'italic' }}>
                                📅 No scheduled sessions found.
                            </div>
                        )}
                    </div>

                    {/* Managed Class Roster Section */}
                    <div className="card" style={{ background: 'white', padding: '1.5rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', gridColumn: 'span 2' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <h3 style={{ margin: 0 }}>Managed Class: {teacher?.managedClassName || 'Direct Roster'}</h3>
                            <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{myStudents.length} Students Enrolled</div>
                        </div>

                        {myStudents.length > 0 ? (
                            <div className="table-wrapper" style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <thead>
                                        <tr style={{ textAlign: 'left', background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                                            <th style={{ padding: '12px 15px' }}>ID</th>
                                            <th style={{ padding: '12px 15px' }}>Student Name</th>
                                            <th style={{ padding: '12px 15px' }}>Email</th>
                                            <th style={{ padding: '12px 15px', textAlign: 'right' }}>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {myStudents.map(student => (
                                            <tr key={student.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                                <td style={{ padding: '12px 15px' }}>{student.id}</td>
                                                <td style={{ padding: '12px 15px', fontWeight: '500' }}>{student.firstName} {student.lastName}</td>
                                                <td style={{ padding: '12px 15px', color: '#64748b' }}>{student.email}</td>
                                                <td style={{ padding: '12px 15px', textAlign: 'right' }}>
                                                    <button
                                                        onClick={() => handleOpenGradeModal(student)}
                                                        className="btn btn-primary btn-sm"
                                                        style={{ background: '#10B981', borderColor: '#10B981' }}
                                                    >
                                                        📝 Give Grade
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div style={{ padding: '40px', textAlign: 'center', background: '#fef2f2', borderRadius: '8px', color: '#dc2626' }}>
                                ⚠️ No students found in class "{teacher?.managedClassName}".
                                <br />
                                <small>Ensure students have the correct "className" assigned by Admin.</small>
                            </div>
                        )}
                    </div>
                </div>

                {showGradeModal && (
                    <div className="modal-overlay" onClick={() => setShowGradeModal(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '450px' }}>
                            <div className="modal-header">
                                <h2>Grade: {selectedStudent?.firstName} {selectedStudent?.lastName}</h2>
                                <button onClick={() => setShowGradeModal(false)} className="modal-close">×</button>
                            </div>
                            <form onSubmit={handleGradeSubmit} className="modal-form">
                                <div className="form-group">
                                    <label>Select Course Module</label>
                                    <select
                                        value={gradeForm.courseId}
                                        onChange={(e) => setGradeForm({ ...gradeForm, courseId: e.target.value })}
                                        required
                                    >
                                        <option value="">Select Module...</option>
                                        {assignedCourses.map(c => (
                                            <option key={c.id} value={c.id}>{c.name} ({c.code})</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Score (0-100) *</label>
                                        <input
                                            type="number"
                                            step="0.1"
                                            min="0"
                                            max="100"
                                            value={gradeForm.score}
                                            onChange={(e) => setGradeForm({ ...gradeForm, score: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Assessment Type</label>
                                        <select
                                            value={gradeForm.gradeType}
                                            onChange={(e) => setGradeForm({ ...gradeForm, gradeType: e.target.value })}
                                        >
                                            <option value="Exam">Exam</option>
                                            <option value="Assignment">Assignment</option>
                                            <option value="Quiz">Quiz</option>
                                            <option value="Participation">Participation</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Instructor Notes / Feedback</label>
                                    <textarea
                                        rows="3"
                                        value={gradeForm.feedback}
                                        onChange={(e) => setGradeForm({ ...gradeForm, feedback: e.target.value })}
                                        placeholder="Add comments on student performance..."
                                    />
                                </div>
                                <div className="form-actions">
                                    <button type="button" onClick={() => setShowGradeModal(false)} className="btn btn-secondary">Cancel</button>
                                    <button type="submit" className="btn btn-primary" style={{ background: '#10B981' }}>Post Grade</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                <div className="card" style={{ marginTop: '2rem', background: '#1e293b', color: 'white', padding: '1.5rem', borderRadius: '0.5rem' }}>
                    <h3 style={{ margin: '0 0 1rem 0' }}>Instructor Quick Actions</h3>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <button className="btn btn-primary" style={{ background: '#3b82f6' }}>📅 Generate Weekly Attendance</button>
                        <button className="btn btn-primary" style={{ background: '#10b981' }}>📝 Batch Update Grades</button>
                        <button className="btn btn-primary" style={{ background: '#f59e0b' }}>📧 Notify Students</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeacherDashboard;
