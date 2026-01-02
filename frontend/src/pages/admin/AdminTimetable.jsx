import { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import DataTable from '../../components/DataTable';
import { timetableAPI, programmeAPI, teacherAPI } from '../../services/api';
import './AdminStudents.css';

const AdminTimetable = () => {
    const [schedules, setSchedules] = useState([]);
    const [programmes, setProgrammes] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [allCourses, setAllCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    const [formData, setFormData] = useState({
        courseId: '',
        teacherId: '',
        programmeId: '',
        dayOfWeek: '',
        startTime: '',
        endTime: '',
        room: ''
    });

    useEffect(() => {
        fetchAllData();
    }, []);

    const fetchAllData = async () => {
        try {
            setLoading(true);
            const [schedData, progData, teachData, courseData] = await Promise.all([
                timetableAPI.getAllSchedules(),
                programmeAPI.getAllProgrammes(),
                teacherAPI.getAllTeachers(),
                programmeAPI.getAllCourses()
            ]);

            // Enrich schedules with names
            const enrichedSchedules = schedData.map(s => {
                const prog = progData.find(p => p.id === s.programmeId);
                const course = courseData.find(c => c.id === s.courseId);
                const teacher = teachData.find(t => t.id === s.teacherId);
                return {
                    ...s,
                    programmeName: prog ? prog.name : 'Unknown',
                    courseName: course ? course.name : 'Unknown',
                    teacherName: teacher ? `${teacher.firstName} ${teacher.lastName}` : 'Unknown'
                };
            });

            setSchedules(enrichedSchedules);
            setProgrammes(progData);
            setTeachers(teachData);
            setAllCourses(courseData);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = () => {
        setFormData({
            courseId: '',
            teacherId: '',
            programmeId: '',
            dayOfWeek: '',
            startTime: '',
            endTime: '',
            room: ''
        });
        setShowModal(true);
    };

    const handleCourseChange = (courseId) => {
        const selectedId = parseInt(courseId);
        const course = allCourses.find(c => c.id === selectedId);
        if (course) {
            setFormData({
                ...formData,
                courseId: selectedId,
                teacherId: course.teacherId || '',
                // Keep programmeId if it matches, or find it
                programmeId: course.programmeId || formData.programmeId
            });
        } else {
            setFormData({ ...formData, courseId });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await timetableAPI.createSchedule({
                ...formData,
                courseId: parseInt(formData.courseId),
                teacherId: parseInt(formData.teacherId),
                programmeId: parseInt(formData.programmeId)
            });
            setShowModal(false);
            fetchAllData();
        } catch (error) {
            alert('Error creating schedule: ' + error.message);
        }
    };

    const handleDelete = async (schedule) => {
        if (window.confirm('Delete this schedule entry?')) {
            try {
                await timetableAPI.deleteSchedule(schedule.id);
                fetchAllData();
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }
    };

    const columns = [
        { key: 'id', label: 'ID' },
        { key: 'programmeName', label: 'Programme' },
        { key: 'courseName', label: 'Module/Subject' },
        { key: 'teacherName', label: 'Professor' },
        { key: 'dayOfWeek', label: 'Day' },
        { key: 'startTime', label: 'Start' },
        { key: 'endTime', label: 'End' },
        { key: 'room', label: 'Location' },
    ];

    if (loading) return <div className="admin-layout"><Sidebar /><div className="admin-content"><div className="loading">Syncing Academic Calendar...</div></div></div>;

    return (
        <div className="admin-layout">
            <Sidebar />
            <div className="admin-content">
                <div className="page-header">
                    <div>
                        <h1>University Timetable</h1>
                        <p className="page-subtitle">Cross-programme scheduling and resource allocation</p>
                    </div>
                    <button onClick={handleCreate} className="btn btn-primary">➕ Add Session</button>
                </div>

                <div className="stats-row">
                    <div className="stat-card">
                        <div className="stat-value">{schedules.length}</div>
                        <div className="stat-label">Active Sessions</div>
                    </div>
                </div>

                <DataTable
                    columns={columns}
                    data={schedules}
                    onDelete={handleDelete}
                />

                {showModal && (
                    <div className="modal-overlay" onClick={() => setShowModal(false)}>
                        <div className="modal-content" style={{ maxWidth: '600px' }} onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>Schedule Academic Session</h2>
                                <button onClick={() => setShowModal(false)} className="modal-close">×</button>
                            </div>
                            <form onSubmit={handleSubmit} className="modal-form">
                                <div className="form-group">
                                    <label>Academic Programme *</label>
                                    <select
                                        value={formData.programmeId}
                                        onChange={(e) => setFormData({ ...formData, programmeId: e.target.value, courseId: '' })}
                                        required
                                    >
                                        <option value="">Select Programme</option>
                                        {programmes.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Subject Module (Course) *</label>
                                    <select
                                        value={formData.courseId}
                                        onChange={(e) => handleCourseChange(e.target.value)}
                                        required
                                        disabled={!formData.programmeId}
                                    >
                                        <option value="">Select Module</option>
                                        {allCourses
                                            .filter(c => !formData.programmeId || c.programmeId === parseInt(formData.programmeId))
                                            .map(c => <option key={c.id} value={c.id}>{c.code}: {c.name}</option>)
                                        }
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>Lead Professor (Instructor) *</label>
                                    <select
                                        value={formData.teacherId}
                                        onChange={(e) => setFormData({ ...formData, teacherId: e.target.value })}
                                        required
                                    >
                                        <option value="">Select Instructor</option>
                                        {teachers.map(t => <option key={t.id} value={t.id}>{t.firstName} {t.lastName} (ID: {t.id})</option>)}
                                    </select>
                                    {formData.courseId && !formData.teacherId && (
                                        <small style={{ color: '#ef4444' }}>⚠️ No teacher assigned to this module. Please select one manually.</small>
                                    )}
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Day of Week *</label>
                                        <select
                                            value={formData.dayOfWeek}
                                            onChange={(e) => setFormData({ ...formData, dayOfWeek: e.target.value })}
                                            required
                                        >
                                            <option value="">Day</option>
                                            <option value="MONDAY">Monday</option>
                                            <option value="TUESDAY">Tuesday</option>
                                            <option value="WEDNESDAY">Wednesday</option>
                                            <option value="THURSDAY">Thursday</option>
                                            <option value="FRIDAY">Friday</option>
                                            <option value="SATURDAY">Saturday</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Location (Room) *</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. Hall A-101"
                                            value={formData.room}
                                            onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Start Time *</label>
                                        <input type="time" value={formData.startTime} onChange={(e) => setFormData({ ...formData, startTime: e.target.value })} required />
                                    </div>
                                    <div className="form-group">
                                        <label>End Time *</label>
                                        <input type="time" value={formData.endTime} onChange={(e) => setFormData({ ...formData, endTime: e.target.value })} required />
                                    </div>
                                </div>

                                <div className="form-actions">
                                    <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary">Cancel</button>
                                    <button type="submit" className="btn btn-primary">Publish Schedule</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminTimetable;
