import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

const Sidebar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    // Role-based menu items
    const getMenuItems = () => {
        const role = user?.role;

        if (role === 'STUDENT') {
            return [
                { path: '/dashboard', icon: '📊', label: 'Dashboard' },
                { path: '/courses', icon: '📚', label: 'My Courses' },
                { path: '/grades', icon: '📝', label: 'Grades' },
                { path: '/schedule', icon: '📅', label: 'Schedule' },
            ];
        }

        if (role === 'TEACHER') {
            return [
                { path: '/dashboard', icon: '📊', label: 'Dashboard' },
                { path: '/courses', icon: '📚', label: 'My Courses' },
                { path: '/grades', icon: '📝', label: 'Manage Grades' },
                { path: '/schedule', icon: '📅', label: 'Schedule' },
            ];
        }

        if (role === 'ADMIN') {
            return [
                { path: '/dashboard', icon: '📊', label: 'Dashboard' },
                { path: '/users', icon: '👥', label: 'Users' },
                { path: '/students', icon: '🎓', label: 'Students' },
                { path: '/teachers', icon: '👨‍🏫', label: 'Teachers' },
                { path: '/programmes', icon: '📖', label: 'Programmes' },
                { path: '/timetable', icon: '🗓️', label: 'Timetable' },
            ];
        }

        return [];
    };

    const menuItems = getMenuItems();

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <h2>🎓 University</h2>
                <p className="sidebar-subtitle">{user?.role || 'Portal'}</p>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span className="nav-label">{item.label}</span>
                    </Link>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="user-info">
                    <div className="user-avatar">
                        {user?.firstName?.charAt(0) || 'U'}
                    </div>
                    <div className="user-details">
                        <div className="user-name">
                            {user?.firstName} {user?.lastName}
                        </div>
                        <div className="user-email">{user?.email}</div>
                    </div>
                </div>
                <button onClick={handleLogout} className="btn-logout">
                    🚪 Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
