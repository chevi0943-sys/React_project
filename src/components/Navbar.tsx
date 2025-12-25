import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';
import { RootState } from '../store/store';

const Navbar: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = (): void => {
    dispatch(logout());
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav
      style={{
        padding: '0 20px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        height: '60px',
      }}
    >
      <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
        <div style={{ fontSize: '18px', fontWeight: 'bold' }}>🎫 Helpdesk</div>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>
            Dashboard
          </Link>
          <Link to="/tickets" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>
            Tickets
          </Link>
          {user.role === 'customer' && (
            <Link to="/tickets/new" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>
              New Ticket
            </Link>
          )}
        </div>
      </div>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <div
          style={{
            backgroundColor: 'rgba(255,255,255,0.2)',
            padding: '8px 12px',
            borderRadius: '4px',
            fontSize: '14px',
          }}
        >
          <span>{user.name}</span>
          <span style={{ marginLeft: '8px', opacity: 0.8 }}>({user.role})</span>
        </div>
        <button
          onClick={handleLogout}
          style={{
            padding: '8px 16px',
            backgroundColor: 'rgba(255,255,255,0.2)',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: 'background-color 0.2s',
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.3)')}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)')}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
