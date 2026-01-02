import { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import DataTable from '../../components/DataTable';
import { programmeAPI, studentAPI, teacherAPI } from '../../services/api';
import './AdminStudents.css';

const AdminProgrammes = () => {
    const [programmes, setProgrammes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [showDetails, setShowDetails] = useState(false);
    const [selectedProgramme, setSelectedProgramme] = useState(null);
    const [editingProgramme, setEditingProgramme] = useState(null);
    const [formData, setFormData] = useState({ name: '', description: '', duration: '', credits: '' });

    // Course Management
    const [showCourseModal, setShowCourseModal] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);
    const [courseFormData, setCourseFormData] = useState({ name: '', code: '', credits: '', teacherId: '' });

    const [progStudents, setProgStudents] = useState([]);
    const [progTeachers, setProgTeachers] = useState([]);
    const [allTeachers, setAllTeachers] = useState([]);
    const [searchId, setSearchId] = useState('');
    const [assignMode, setAssignMode] = useState('STUDENT'); // STUDENT or TEACHER

    useEffect(() => {
        fetchProgrammes();
        fetchAllTeachers();
    }, []);

    const fetchAllTeachers = async () => {
        try {
            const data = await teacherAPI.getAllTeachers();
            setAllTeachers(data);
        } catch (error) {
            console.error('Error fetching all teachers:', error);
        }
    };

    const fetchProgrammes = async () => {
        try {
            setLoading(true);
            const data = await programmeAPI.getAllProgrammes();
            setProgrammes(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error:', error);
            setProgrammes([]);
        } finally {
            setLoading(false);
        }
    };

    const fetchProgrammeDetails = async (programme) => {
        try {
            // Re-fetch programme to get latest courses
            const updatedProg = await programmeAPI.getProgrammeById(programme.id);
            setSelectedProgramme(updatedProg);

            const students = await studentAPI.getStudentsByProgramme(programme.id);
            const teachers = await teacherAPI.getTeachersByProgramme(programme.id);
            setProgStudents(students);
            setProgTeachers(teachers);
            setShowDetails(true);
        } catch (error) {
            console.error('Error fetching details:', error);
        }
    };

    const handleCreate = () => {
        setEditingProgramme(null);
        setFormData({ name: '', description: '', duration: '', credits: '' });
        setShowModal(true);
    };

    const handleEdit = (programme) => {
        setEditingProgramme(programme);
        setFormData({
            name: programme.name || '',
            description: programme.description || '',
            duration: programme.durationYears || '',
            credits: programme.credits || ''
        });
        setShowModal(true);
    };

    const handleDelete = async (programme) => {
        if (window.confirm(`Delete ${programme.name}?`)) {
            try {
                await programmeAPI.deleteProgramme(programme.id);
                fetchProgrammes();
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingProgramme) {
                await programmeAPI.updateProgramme(editingProgramme.id, formData);
            } else {
                await programmeAPI.createProgramme(formData);
            }
            setShowModal(false);
            fetchProgrammes();
        } catch (error) {
            alert('Error: ' + error.message);
        }
    };

    const handleAssign = async () => {
        if (!searchId) return;
        try {
            if (assignMode === 'STUDENT') {
                const student = await studentAPI.getStudentById(searchId);
                await studentAPI.updateStudent(student.id, { ...student, programmeId: selectedProgramme.id });
            } else {
                const teacher = await teacherAPI.getTeacherById(searchId);
                await teacherAPI.updateTeacher(teacher.id, { ...teacher, programmeId: selectedProgramme.id });
            }
            fetchProgrammeDetails(selectedProgramme);
            setSearchId('');
        } catch (error) {
            alert('Error assigning: ' + error.message);
        }
    };

    const handleRemove = async (id, type) => {
        try {
            if (type === 'STUDENT') {
                const student = await studentAPI.getStudentById(id);
                await studentAPI.updateStudent(id, { ...student, programmeId: null });
            } else {
                const teacher = await teacherAPI.getTeacherById(id);
                await teacherAPI.updateTeacher(id, { ...teacher, programmeId: null });
            }
            fetchProgrammeDetails(selectedProgramme);
        } catch (error) {
            alert('Error removing: ' + error.message);
        }
    };

    // Course Logic
    const handleAddCourse = () => {
        setEditingCourse(null);
        setCourseFormData({ name: '', code: '', credits: '', teacherId: '' });
        setShowCourseModal(true);
    };

    const handleEditCourse = (course) => {
        setEditingCourse(course);
        setCourseFormData({
            name: course.name,
            code: course.code,
            credits: course.credits,
            teacherId: course.teacherId || ''
        });
        setShowCourseModal(true);
    };

    const handleCourseSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...courseFormData,
                credits: parseInt(courseFormData.credits),
                teacherId: courseFormData.teacherId ? parseInt(courseFormData.teacherId) : null
            };

            if (editingCourse) {
                await programmeAPI.updateCourse(editingCourse.id, payload);
            } else {
                await programmeAPI.addCourse(selectedProgramme.id, payload);
            }
            setShowCourseModal(false);
            fetchProgrammeDetails(selectedProgramme);
        } catch (error) {
            alert('Error: ' + error.message);
        }
    };

    const handleCourseDelete = async (courseId) => {
        if (window.confirm('Delete this course?')) {
            try {
                await programmeAPI.deleteCourse(courseId);
                fetchProgrammeDetails(selectedProgramme);
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }
    };

    const columns = [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Programme Name' },
        { key: 'durationYears', label: 'Duration (yrs)' },
        { key: 'description', label: 'Description' },
    ];

    if (loading) return <div className="admin-layout"><Sidebar /><div className="admin-content"><div className="loading">Loading...</div></div></div>;

    return (
        <div className="admin-layout">
            <Sidebar />
            <div className="admin-content">
                <div className="page-header">
                    <div>
                        <h1>Academic Operations</h1>
                        <p className="page-subtitle">Granular management of programmes, courses, and assignments</p>
                    </div>
                    <button onClick={handleCreate} className="btn btn-primary">➕ New Programme</button>
                </div>

                <DataTable
                    columns={columns}
                    data={programmes}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onView={fetchProgrammeDetails}
                />

                {/* Detailed Management Modal */}
                {showDetails && selectedProgramme && (
                    <div className="modal-overlay" onClick={() => setShowDetails(false)}>
                        <div className="modal-content" style={{ maxWidth: '900px', width: '95%' }} onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <div>
                                    <h2 style={{ margin: 0 }}>{selectedProgramme.name}</h2>
                                    <span style={{ fontSize: '0.9rem', color: '#64748b' }}>ID: {selectedProgramme.id} • {selectedProgramme.durationYears} Years</span>
                                </div>
                                <button onClick={() => setShowDetails(false)} className="modal-close">×</button>
                            </div>

                            <div className="modal-body" style={{ maxHeight: '75vh', overflowY: 'auto', padding: '20px' }}>
                                {/* Course Management Section */}
                                <div className="section" style={{ marginBottom: '30px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                                        <h3 style={{ margin: 0 }}>Subject Modules (Courses)</h3>
                                        <button onClick={handleAddCourse} className="btn btn-secondary btn-sm">➕ Add Module</button>
                                    </div>
                                    <div className="course-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '15px' }}>
                                        {selectedProgramme.courses && selectedProgramme.courses.length > 0 ? (
                                            selectedProgramme.courses.map(course => (
                                                <div key={course.id} className="card" style={{ padding: '15px', border: '1px solid #e2e8f0', position: 'relative' }}>
                                                    <div style={{ fontWeight: 'bold' }}>{course.code}: {course.name}</div>
                                                    <div style={{ fontSize: '0.85rem', color: '#64748b', margin: '5px 0' }}>{course.credits} Credits</div>
                                                    <div style={{ fontSize: '0.85rem', color: '#4F46E5', fontWeight: '600' }}>
                                                        👨‍🏫 {course.teacherId ?
                                                            (allTeachers.find(t => t.id === course.teacherId) ?
                                                                `${allTeachers.find(t => t.id === course.teacherId).firstName} ${allTeachers.find(t => t.id === course.teacherId).lastName}` :
                                                                `Teacher ID: ${course.teacherId}`) :
                                                            'No Teacher Assigned'}
                                                    </div>
                                                    <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
                                                        <button onClick={() => handleEditCourse(course)} style={{ fontSize: '0.75rem', padding: '4px 8px', borderRadius: '4px', border: '1px solid #cbd5e1', background: 'white', cursor: 'pointer' }}>Edit</button>
                                                        <button onClick={() => handleCourseDelete(course.id)} style={{ fontSize: '0.75rem', padding: '4px 8px', borderRadius: '4px', border: '1px solid #ef4444', color: '#ef4444', background: 'white', cursor: 'pointer' }}>Delete</button>
                                                    </div>
                                                </div>
                                            ))
                                        ) : <p style={{ color: '#94a3b8', fontStyle: 'italic' }}>No modules added yet.</p>}
                                    </div>
                                </div>

                                <div className="detail-tabs" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                                    {/* Member Management */}
                                    <div className="members-section">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                                            <select value={assignMode} onChange={(e) => setAssignMode(e.target.value)} style={{ padding: '5px', borderRadius: '4px', border: '1px solid #cbd5e1' }}>
                                                <option value="STUDENT">Students</option>
                                                <option value="TEACHER">Programme Staff</option>
                                            </select>
                                            <input
                                                type="number"
                                                placeholder="Enter ID..."
                                                value={searchId}
                                                onChange={(e) => setSearchId(e.target.value)}
                                                style={{ padding: '5px', borderRadius: '4px', border: '1px solid #cbd5e1', width: '100px' }}
                                            />
                                            <button onClick={handleAssign} className="btn btn-primary btn-sm">Assign</button>
                                        </div>

                                        <div className="list-container" style={{ border: '1px solid #e2e8f0', borderRadius: '8px', overflow: 'hidden' }}>
                                            <div style={{ background: '#f8fafc', padding: '10px', fontWeight: '600', borderBottom: '1px solid #e2e8f0' }}>
                                                {assignMode === 'STUDENT' ? `Enrolled Students (${progStudents.length})` : `Assigned Teachers (${progTeachers.length})`}
                                            </div>
                                            <div style={{ maxHeight: '250px', overflowY: 'auto' }}>
                                                {(assignMode === 'STUDENT' ? progStudents : progTeachers).map(m => (
                                                    <div key={m.id} style={{ padding: '10px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                        <span style={{ fontSize: '0.9rem' }}>{m.firstName} {m.lastName} <small>(ID: {m.id})</small></span>
                                                        <button onClick={() => handleRemove(m.id, assignMode)} className="btn-icon" style={{ color: '#ef4444' }}>×</button>
                                                    </div>
                                                ))}
                                                {(assignMode === 'STUDENT' ? progStudents : progTeachers).length === 0 && (
                                                    <p style={{ padding: '20px', textAlign: 'center', color: '#94a3b8' }}>None assigned</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Quick Info / Stats */}
                                    <div className="info-section" style={{ background: '#f8fafc', padding: '20px', borderRadius: '8px' }}>
                                        <h4 style={{ marginTop: 0 }}>Strategic Overview</h4>
                                        <div className="info-item" style={{ marginBottom: '10px' }}>
                                            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Capacity Status</div>
                                            <div style={{ fontWeight: '600' }}>{progStudents.length} / 100 Enrolled</div>
                                        </div>
                                        <div className="info-item" style={{ marginBottom: '10px' }}>
                                            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Curriculum Strength</div>
                                            <div style={{ fontWeight: '600' }}>{selectedProgramme.courses?.length || 0} Modules</div>
                                        </div>
                                        <div style={{ marginTop: '20px', fontSize: '0.85rem', color: '#64748b', fontStyle: 'italic' }}>
                                            "Assigning teachers to courses (modules) will automatically link them to the academic timetable and gradebook."
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Course Add/Edit Modal */}
                {showCourseModal && (
                    <div className="modal-overlay" onClick={() => setShowCourseModal(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>{editingCourse ? 'Edit Module' : 'New Module'}</h2>
                                <button onClick={() => setShowCourseModal(false)} className="modal-close">×</button>
                            </div>
                            <form onSubmit={handleCourseSubmit} className="modal-form">
                                <div className="form-group">
                                    <label>Module Name *</label>
                                    <input type="text" value={courseFormData.name} onChange={(e) => setCourseFormData({ ...courseFormData, name: e.target.value })} required />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Module Code (e.g. CS101) *</label>
                                        <input type="text" value={courseFormData.code} onChange={(e) => setCourseFormData({ ...courseFormData, code: e.target.value })} required />
                                    </div>
                                    <div className="form-group">
                                        <label>Credits *</label>
                                        <input type="number" value={courseFormData.credits} onChange={(e) => setCourseFormData({ ...courseFormData, credits: e.target.value })} required />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Assign Instructor (Teacher) *</label>
                                    <select
                                        value={courseFormData.teacherId}
                                        onChange={(e) => setCourseFormData({ ...courseFormData, teacherId: e.target.value })}
                                    >
                                        <option value="">Select Professor...</option>
                                        {allTeachers.map(t => (
                                            <option key={t.id} value={t.id}>{t.firstName} {t.lastName} (ID: {t.id})</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-actions">
                                    <button type="button" onClick={() => setShowCourseModal(false)} className="btn btn-secondary">Cancel</button>
                                    <button type="submit" className="btn btn-primary">{editingCourse ? 'Update Module' : 'Create Module'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Programme Add/Edit Modal */}
                {showModal && (
                    <div className="modal-overlay" onClick={() => setShowModal(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>{editingProgramme ? 'Edit Programme' : 'Add Programme'}</h2>
                                <button onClick={() => setShowModal(false)} className="modal-close">×</button>
                            </div>
                            <form onSubmit={handleSubmit} className="modal-form">
                                <div className="form-group">
                                    <label>Programme Name *</label>
                                    <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                                </div>
                                <div className="form-group">
                                    <label>Description</label>
                                    <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} rows="3" />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Duration (years)</label>
                                        <input type="number" value={formData.duration} onChange={(e) => setFormData({ ...formData, duration: e.target.value })} />
                                    </div>
                                </div>
                                <div className="form-actions">
                                    <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary">Cancel</button>
                                    <button type="submit" className="btn btn-primary">{editingProgramme ? 'Update' : 'Create'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminProgrammes;
