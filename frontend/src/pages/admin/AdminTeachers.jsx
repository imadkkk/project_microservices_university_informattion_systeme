import { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import DataTable from '../../components/DataTable';
import { teacherAPI } from '../../services/api';
import '../admin/AdminStudents.css';

const AdminTeachers = () => {
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingTeacher, setEditingTeacher] = useState(null);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        department: '',
        specialization: '',
        managedClassName: ''
    });

    useEffect(() => {
        fetchTeachers();
    }, []);

    const fetchTeachers = async () => {
        try {
            setLoading(true);
            const data = await teacherAPI.getAllTeachers();
            setTeachers(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching teachers:', error);
            setTeachers([]);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = () => {
        setEditingTeacher(null);
        setFormData({ firstName: '', lastName: '', email: '', password: '', department: '', specialization: '', managedClassName: '' });
        setShowModal(true);
    };

    const handleEdit = (teacher) => {
        setEditingTeacher(teacher);
        setFormData({
            firstName: teacher.firstName || '',
            lastName: teacher.lastName || '',
            email: teacher.email || '',
            department: teacher.department || '',
            specialization: teacher.specialization || '',
            managedClassName: teacher.managedClassName || ''
        });
        setShowModal(true);
    };

    const handleDelete = async (teacher) => {
        if (window.confirm(`Delete ${teacher.firstName} ${teacher.lastName}?`)) {
            try {
                await teacherAPI.deleteTeacher(teacher.id);
                fetchTeachers();
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingTeacher) {
                await teacherAPI.updateTeacher(editingTeacher.id, formData);
            } else {
                await teacherAPI.createTeacher(formData);
            }
            setShowModal(false);
            fetchTeachers();
        } catch (error) {
            alert('Error: ' + error.message);
        }
    };

    const columns = [
        { key: 'id', label: 'ID' },
        { key: 'firstName', label: 'First Name' },
        { key: 'lastName', label: 'Last Name' },
        { key: 'email', label: 'Email' },
        { key: 'department', label: 'Department' },
        { key: 'specialization', label: 'Specialization' },
        { key: 'managedClassName', label: 'Assigned Class' },
    ];

    if (loading) return <div className="admin-layout"><Sidebar /><div className="admin-content"><div className="loading">Loading...</div></div></div>;

    return (
        <div className="admin-layout">
            <Sidebar />
            <div className="admin-content">
                <div className="page-header">
                    <div>
                        <h1>Teacher Management</h1>
                        <p className="page-subtitle">Manage teacher records and assignments</p>
                    </div>
                    <button onClick={handleCreate} className="btn btn-primary">➕ Add Teacher</button>
                </div>
                <div className="stats-row">
                    <div className="stat-card">
                        <div className="stat-value">{teachers.length}</div>
                        <div className="stat-label">Total Teachers</div>
                    </div>
                </div>
                <DataTable columns={columns} data={teachers} onEdit={handleEdit} onDelete={handleDelete} />
                {showModal && (
                    <div className="modal-overlay" onClick={() => setShowModal(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>{editingTeacher ? 'Edit Teacher' : 'Add Teacher'}</h2>
                                <button onClick={() => setShowModal(false)} className="modal-close">×</button>
                            </div>
                            <form onSubmit={handleSubmit} className="modal-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>First Name *</label>
                                        <input type="text" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} required />
                                    </div>
                                    <div className="form-group">
                                        <label>Last Name *</label>
                                        <input type="text" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} required />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Email *</label>
                                    <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                                </div>
                                {!editingTeacher && (
                                    <div className="form-group">
                                        <label>Password *</label>
                                        <input type="password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required />
                                    </div>
                                )}
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Department</label>
                                        <input type="text" value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} />
                                    </div>
                                    <div className="form-group">
                                        <label>Specialization</label>
                                        <input type="text" value={formData.specialization} onChange={(e) => setFormData({ ...formData, specialization: e.target.value })} />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Manage Class (Enrolled Group)</label>
                                    <input
                                        type="text"
                                        value={formData.managedClassName}
                                        onChange={(e) => setFormData({ ...formData, managedClassName: e.target.value })}
                                        placeholder="e.g. Class A"
                                    />
                                    <small style={{ color: '#64748b' }}>Assigned teacher will be able to grade students in this group.</small>
                                </div>
                                <div className="form-actions">
                                    <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary">Cancel</button>
                                    <button type="submit" className="btn btn-primary">{editingTeacher ? 'Update' : 'Create'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminTeachers;
