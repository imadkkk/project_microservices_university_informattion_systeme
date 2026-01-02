import { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import DataTable from '../../components/DataTable';
import { studentAPI, programmeAPI } from '../../services/api';
import './AdminStudents.css';

const AdminStudents = () => {
    const [students, setStudents] = useState([]);
    const [programmes, setProgrammes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [showImportModal, setShowImportModal] = useState(false);
    const [showCredentialsModal, setShowCredentialsModal] = useState(false);
    const [editingStudent, setEditingStudent] = useState(null);

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        className: '',
        dateOfBirth: '',
        enrollmentDate: '',
        programmeId: ''
    });

    const [importData, setImportData] = useState({
        file: null,
        programmeId: '',
        className: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [studentData, programmeData] = await Promise.all([
                studentAPI.getAllStudents(),
                programmeAPI.getAllProgrammes()
            ]);
            setStudents(Array.isArray(studentData) ? studentData : []);
            setProgrammes(Array.isArray(programmeData) ? programmeData : []);
        } catch (error) {
            console.error('Error fetching data:', error);
            setStudents([]);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = () => {
        setEditingStudent(null);
        setFormData({
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            className: '',
            dateOfBirth: '',
            enrollmentDate: new Date().toISOString().split('T')[0],
            programmeId: ''
        });
        setShowModal(true);
    };

    const handleEdit = (student) => {
        setEditingStudent(student);
        setFormData({
            firstName: student.firstName || '',
            lastName: student.lastName || '',
            email: student.email || '',
            password: '', // Don't show password on edit
            className: student.className || '',
            dateOfBirth: student.dateOfBirth || '',
            enrollmentDate: student.enrollmentDate || '',
            programmeId: student.programmeId || ''
        });
        setShowModal(true);
    };

    const handleDelete = async (student) => {
        if (window.confirm(`Are you sure you want to delete ${student.firstName} ${student.lastName}?`)) {
            try {
                await studentAPI.deleteStudent(student.id);
                fetchData();
            } catch (error) {
                alert('Error deleting student: ' + error.message);
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingStudent) {
                await studentAPI.updateStudent(editingStudent.id, formData);
            } else {
                await studentAPI.createStudent(formData);
            }
            setShowModal(false);
            fetchData();
        } catch (error) {
            alert('Error saving student: ' + error.message);
        }
    };

    const handleImportSubmit = async (e) => {
        e.preventDefault();
        if (!importData.file || !importData.programmeId) {
            alert('Please select a file and a programme');
            return;
        }

        const formData = new FormData();
        formData.append('file', importData.file);
        formData.append('programmeId', importData.programmeId);
        formData.append('className', importData.className);

        try {
            setLoading(true);
            await studentAPI.importStudents(formData);
            setShowImportModal(false);
            fetchData();
            alert('Students imported successfully!');
        } catch (error) {
            alert('Import failed: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const columns = [
        { key: 'id', label: 'ID' },
        { key: 'firstName', label: 'First Name' },
        { key: 'lastName', label: 'Last Name' },
        { key: 'email', label: 'Email' },
        { key: 'className', label: 'Class/Group' },
        { key: 'enrollmentDate', label: 'Enrollment' },
    ];

    if (loading) {
        return (
            <div className="admin-layout">
                <Sidebar />
                <div className="admin-content">
                    <div className="loading">Processing...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-layout">
            <Sidebar />
            <div className="admin-content">
                <div className="page-header">
                    <div>
                        <h1>Student Hub</h1>
                        <p className="page-subtitle">Roster management and bulk enrollment</p>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button onClick={() => setShowCredentialsModal(true)} className="btn btn-secondary" style={{ background: '#f8fafc', color: '#1e293b', border: '1px solid #e2e8f0' }}>
                            📋 Credential Sheet
                        </button>
                        <button onClick={() => setShowImportModal(true)} className="btn btn-secondary">
                            📥 Bulk Import
                        </button>
                        <button onClick={handleCreate} className="btn btn-primary">
                            ➕ Add Student
                        </button>
                    </div>
                </div>

                <div className="stats-row">
                    <div className="stat-card">
                        <div className="stat-value">{students.length}</div>
                        <div className="stat-label">Total Enrolled</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-value">{new Set(students.map(s => s.className).filter(Boolean)).size}</div>
                        <div className="stat-label">Active Classes</div>
                    </div>
                </div>

                <DataTable
                    columns={columns}
                    data={students}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

                {/* Import Modal */}
                {showImportModal && (
                    <div className="modal-overlay" onClick={() => setShowImportModal(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>Bulk Enrollment (CSV)</h2>
                                <button onClick={() => setShowImportModal(false)} className="modal-close">×</button>
                            </div>
                            <form onSubmit={handleImportSubmit} className="modal-form">
                                <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '15px' }}>
                                    CSV Format: <code>FirstName, LastName, Email, [Password]</code>
                                </p>
                                <div className="form-group">
                                    <label>Choose CSV File *</label>
                                    <input
                                        type="file"
                                        accept=".csv"
                                        onChange={(e) => setImportData({ ...importData, file: e.target.files[0] })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Assign to Programme *</label>
                                    <select
                                        value={importData.programmeId}
                                        onChange={(e) => setImportData({ ...importData, programmeId: e.target.value })}
                                        required
                                    >
                                        <option value="">Select Programme...</option>
                                        {programmes.map(p => (
                                            <option key={p.id} value={p.id}>{p.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Class/Group Name (Optional)</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Class 2024-A"
                                        value={importData.className}
                                        onChange={(e) => setImportData({ ...importData, className: e.target.value })}
                                    />
                                </div>
                                <div className="form-actions">
                                    <button type="button" onClick={() => setShowImportModal(false)} className="btn btn-secondary">Cancel</button>
                                    <button type="submit" className="btn btn-primary">Start Import</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Credentials Modal */}
                {showCredentialsModal && (
                    <div className="modal-overlay" onClick={() => setShowCredentialsModal(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '800px' }}>
                            <div className="modal-header">
                                <h2>Students Login Credentials</h2>
                                <button onClick={() => setShowCredentialsModal(false)} className="modal-close">×</button>
                            </div>
                            <div style={{ marginBottom: '20px', padding: '10px', background: '#f0f9ff', borderRadius: '8px', color: '#0369a1', fontSize: '0.85rem' }}>
                                💡 <strong>Note:</strong> For students imported via CSV without a specified password, the default is <code>Student123!</code>.
                                Share these details with students so they can log in to their portals.
                            </div>
                            <div className="table-wrapper" style={{ maxHeight: '500px', overflowY: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <thead>
                                        <tr style={{ textAlign: 'left', background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                                            <th style={{ padding: '10px' }}>Student Name</th>
                                            <th style={{ padding: '10px' }}>Email (Login)</th>
                                            <th style={{ padding: '10px' }}>Default Password</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {students.map(student => (
                                            <tr key={student.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                                <td style={{ padding: '10px' }}>{student.firstName} {student.lastName}</td>
                                                <td style={{ padding: '10px', fontWeight: '500', color: '#4F46E5' }}>{student.email}</td>
                                                <td style={{ padding: '10px', color: '#64748b' }}>
                                                    <code style={{ background: '#f1f5f9', padding: '2px 5px', borderRadius: '4px' }}>Student123!</code>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="form-actions" style={{ marginTop: '20px' }}>
                                <button onClick={() => window.print()} className="btn btn-secondary">🖨️ Print Sheet</button>
                                <button onClick={() => setShowCredentialsModal(false)} className="btn btn-primary">Close</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Manual Add/Edit Modal */}
                {showModal && (
                    <div className="modal-overlay" onClick={() => setShowModal(false)}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>{editingStudent ? 'Edit Student' : 'Add New Student'}</h2>
                                <button onClick={() => setShowModal(false)} className="modal-close">×</button>
                            </div>
                            <form onSubmit={handleSubmit} className="modal-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>First Name *</label>
                                        <input
                                            type="text"
                                            value={formData.firstName}
                                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Last Name *</label>
                                        <input
                                            type="text"
                                            value={formData.lastName}
                                            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group" style={{ flex: 2 }}>
                                        <label>Email *</label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            required
                                        />
                                    </div>
                                    {!editingStudent && (
                                        <div className="form-group">
                                            <label>Password *</label>
                                            <input
                                                type="password"
                                                value={formData.password}
                                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                                placeholder="Set initial password"
                                                required
                                            />
                                        </div>
                                    )}
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Programme *</label>
                                        <select
                                            value={formData.programmeId}
                                            onChange={(e) => setFormData({ ...formData, programmeId: e.target.value })}
                                            required
                                        >
                                            <option value="">Select...</option>
                                            {programmes.map(p => (
                                                <option key={p.id} value={p.id}>{p.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Class/Group</label>
                                        <input
                                            type="text"
                                            value={formData.className}
                                            onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                                            placeholder="e.g. Group A"
                                        />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Date of Birth</label>
                                        <input
                                            type="date"
                                            value={formData.dateOfBirth}
                                            onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Enrollment Date *</label>
                                        <input
                                            type="date"
                                            value={formData.enrollmentDate}
                                            onChange={(e) => setFormData({ ...formData, enrollmentDate: e.target.value })}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="form-actions">
                                    <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary">
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary">
                                        {editingStudent ? 'Update' : 'Create'} Student
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminStudents;
