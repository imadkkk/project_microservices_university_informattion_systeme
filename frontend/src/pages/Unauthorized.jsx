import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Unauthorized = () => {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleGoBack = () => {
        navigate(-1);
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100vh',
            textAlign: 'center',
            padding: '20px',
            backgroundColor: '#f3f4f6'
        }}>
            <h1 style={{ fontSize: '2rem', color: '#ef4444', marginBottom: '1rem' }}>Unauthorized Access</h1>
            <p style={{ color: '#4b5563', marginBottom: '2rem' }}>
                You do not have permission to access this page or your role is not assigned correctly.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                    onClick={handleLogout}
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#4f46e5',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontSize: '1rem'
                    }}
                >
                    Logout
                </button>
                <button
                    onClick={handleGoBack}
                    style={{
                        padding: '10px 20px',
                        backgroundColor: '#9ca3af',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontSize: '1rem'
                    }}
                >
                    Go Back
                </button>
            </div>
        </div>
    );
};

export default Unauthorized;
