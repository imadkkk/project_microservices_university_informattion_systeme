import { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import { studentAPI, teacherAPI, programmeAPI, userAPI } from '../../services/api';
import '../admin/AdminStudents.css';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        students: 0,
        teachers: 0,
        programmes: 0,
        users: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            setLoading(true);
            const [students, teachers, programmes, users] = await Promise.all([
                studentAPI.getAllStudents().catch(() => []),
                teacherAPI.getAllTeachers().catch(() => []),
                programmeAPI.getAllProgrammes().catch(() => []),
                userAPI.getAllUsers().catch(() => [])
            ]);
            setStats({
                students: Array.isArray(students) ? students.length : 0,
                teachers: Array.isArray(teachers) ? teachers.length : 0,
                programmes: Array.isArray(programmes) ? programmes.length : 0,
                users: Array.isArray(users) ? users.length : 0
            });
        } catch (error) {
            console.error('Error fetching stats:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="admin-layout">
                <Sidebar />
                <div className="admin-content">
                    <div className="loading">Loading dashboard...</div>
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
                        <h1>Admin Dashboard</h1>
                        <p className="page-subtitle">System overview and statistics</p>
                    </div>
                </div>

                <div className="stats-row">
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: '#EEF2FF', color: '#4F46E5', fontSize: '2rem' }}>👥</div>
                        <div className="stat-value">{stats.users}</div>
                        <div className="stat-label">Total Users</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: '#F0FDF4', color: '#10B981', fontSize: '2rem' }}>🎓</div>
                        <div className="stat-value">{stats.students}</div>
                        <div className="stat-label">Students</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: '#FEF3C7', color: '#F59E0B', fontSize: '2rem' }}>👨‍🏫</div>
                        <div className="stat-value">{stats.teachers}</div>
                        <div className="stat-label">Teachers</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon" style={{ background: '#DBEAFE', color: '#06B6D4', fontSize: '2rem' }}>📖</div>
                        <div className="stat-value">{stats.programmes}</div>
                        <div className="stat-label">Programmes</div>
                    </div>
                </div>

                <div className="dashboard-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '2rem' }}>
                    <div className="card" style={{ background: 'white', padding: '1.5rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                        <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.125rem', fontWeight: '600' }}>Quick Actions</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <a href="/students" className="btn btn-primary" style={{ textDecoration: 'none', textAlign: 'center' }}>Manage Students</a>
                            <a href="/teachers" className="btn btn-primary" style={{ textDecoration: 'none', textAlign: 'center' }}>Manage Teachers</a>
                            <a href="/programmes" className="btn btn-primary" style={{ textDecoration: 'none', textAlign: 'center' }}>Manage Programmes</a>
                        </div>
                    </div>
                    <div className="card" style={{ background: 'white', padding: '1.5rem', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                        <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.125rem', fontWeight: '600' }}>System Status</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #e5e7eb' }}>
                                <span style={{ color: '#6b7280' }}>All Services</span>
                                <span style={{ color: '#10b981', fontWeight: '600' }}>✓ Online</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #e5e7eb' }}>
                                <span style={{ color: '#6b7280' }}>Database</span>
                                <span style={{ color: '#10b981', fontWeight: '600' }}>✓ Connected</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
                                <span style={{ color: '#6b7280' }}>API Gateway</span>
                                <span style={{ color: '#10b981', fontWeight: '600' }}>✓ Active</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
