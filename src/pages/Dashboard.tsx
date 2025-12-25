import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getAllTickets } from '../api/ticketsApi';
import { RootState } from '../store/store';
import { Ticket } from '../api/ticketsApi';

const Dashboard: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const [stats, setStats] = useState<{
    total: number;
    open: number;
    closed: number;
  }>({ total: 0, open: 0, closed: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const tickets: Ticket[] = await getAllTickets();
        setStats({
          total: tickets.length,
          open: tickets.filter((t) => t.status_name === 'open').length,
          closed: tickets.filter((t) => t.status_name === 'closed').length,
        });
      } catch (err) {
        console.error('Failed to fetch tickets', err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ color: '#333', margin: '0 0 10px 0' }}>
          👋 Welcome, {user?.name || 'User'}!
        </h1>
        <p style={{ color: '#666', margin: 0 }}>
          Role: <strong>{user?.role?.toUpperCase()}</strong>
        </p>
      </div>

      {/* Stats Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          marginBottom: '40px',
        }}
      >
        <div
          style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            borderTop: '4px solid #007bff',
          }}
        >
          <h3 style={{ margin: '0 0 10px 0', color: '#666', fontSize: '14px' }}>
            Total Tickets
          </h3>
          <p style={{ fontSize: '2.5em', margin: 0, color: '#007bff', fontWeight: 'bold' }}>
            {stats.total}
          </p>
        </div>
        <div
          style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            borderTop: '4px solid #ffc107',
          }}
        >
          <h3 style={{ margin: '0 0 10px 0', color: '#666', fontSize: '14px' }}>
            Open Tickets
          </h3>
          <p style={{ fontSize: '2.5em', margin: 0, color: '#ffc107', fontWeight: 'bold' }}>
            {stats.open}
          </p>
        </div>
        <div
          style={{
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            borderTop: '4px solid #28a745',
          }}
        >
          <h3 style={{ margin: '0 0 10px 0', color: '#666', fontSize: '14px' }}>
            Closed Tickets
          </h3>
          <p style={{ fontSize: '2.5em', margin: 0, color: '#28a745', fontWeight: 'bold' }}>
            {stats.closed}
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div
        style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        }}
      >
        <h3 style={{ margin: '0 0 20px 0', color: '#333' }}>Quick Actions</h3>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Link to="/tickets">
            <button
              style={{
                padding: '12px 24px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '14px',
              }}
            >
              📋 View All Tickets
            </button>
          </Link>
          {user?.role === 'customer' && (
            <Link to="/tickets/new">
              <button
                style={{
                  padding: '12px 24px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '14px',
                }}
              >
                ➕ Create New Ticket
              </button>
            </Link>
          )}
          {user?.role === 'admin' && (
            <Link to="/users/add">
              <button
                style={{
                  padding: '12px 24px',
                  backgroundColor: '#6f42c1',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '14px',
                }}
              >
                👤 Add New User
              </button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
