import { useEffect, useState } from 'react';
import Sidebar from '../../components/Sidebar';
import DataTable from '../../components/DataTable';
import { userAPI } from '../../services/api';
import './AdminStudents.css';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const data = await userAPI.getAllUsers();
            setUsers(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching users:', error);
            setUsers([]);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (user) => {
        if (window.confirm(`Are you sure you want to delete user ${user.email}?`)) {
            try {
                await userAPI.deleteUser(user.id);
                fetchUsers();
            } catch (error) {
                alert('Error deleting user: ' + error.message);
            }
        }
    };

    const columns = [
        { key: 'id', label: 'ID' },
        { key: 'firstName', label: 'First Name' },
        { key: 'lastName', label: 'Last Name' },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Role' },
    ];

    if (loading) {
        return (
            <div className="admin-layout">
                <Sidebar />
                <div className="admin-content">
                    <div className="loading">Loading users...</div>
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
                        <h1>User Management</h1>
                        <p className="page-subtitle">Manage all system users and their roles</p>
                    </div>
                </div>

                <div className="stats-row">
                    <div className="stat-card">
                        <div className="stat-value">{users.length}</div>
                        <div className="stat-label">Total Users</div>
                    </div>
                </div>

                <DataTable
                    columns={columns}
                    data={users}
                    onDelete={handleDelete}
                // No direct edit for now to keep it simple
                />
            </div>
        </div>
    );
};

export default AdminUsers;
