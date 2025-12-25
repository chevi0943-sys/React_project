import React, { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  getTicketById,
  addComment,
  updateTicketStatus,
  assignTicket,
} from '../api/ticketsApi';
import { getAllUsers } from '../api/usersApi';
import { RootState } from '../store/store';
import { Ticket } from '../api/ticketsApi';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

const TicketDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useSelector((state: RootState) => state.auth);
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [comment, setComment] = useState<string>('');
  const [newStatus, setNewStatus] = useState<string>('');
  const [agents, setAgents] = useState<User[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<string>('');

  useEffect(() => {
    const fetchTicket = async () => {
      if (!id) return;
      try {
        const data = await getTicketById(id);
        setTicket(data);
        setNewStatus(data.status_id);
      } catch (err) {
        console.error('Failed to fetch ticket', err);
      }
    };
    fetchTicket();
  }, [id]);

  useEffect(() => {
    if (user?.role === 'admin') {
      const fetchAgents = async () => {
        try {
          const data = await getAllUsers();
          const agentsList = data.filter((u) => u.role === 'agent');
          setAgents(agentsList);
        } catch (err) {
          console.error('Failed to fetch agents', err);
        }
      };
      fetchAgents();
    }
  }, [user]);

  const handleAddComment = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!id) return;
    try {
      await addComment(id, { content: comment });
      setComment('');
      const updated = await getTicketById(id);
      setTicket(updated);
    } catch (err: any) {
      console.error('Failed to add comment', err);
      alert(
        'Failed to add comment: ' + (err.response?.data?.message || err.message)
      );
    }
  };

  const handleStatusChange = async () => {
    if (!id) return;
    try {
      await updateTicketStatus(id, newStatus);
      const updated = await getTicketById(id);
      setTicket(updated);
    } catch (err) {
      console.error('Failed to update status', err);
      alert('Failed to update status');
    }
  };

  const handleAssignAgent = async () => {
    if (!id) return;
    try {
      await assignTicket(id, selectedAgent);
      const updated = await getTicketById(id);
      setTicket(updated);
      setSelectedAgent('');
    } catch (err) {
      console.error('Failed to assign agent', err);
      alert('Failed to assign agent');
    }
  };

  // Check access permissions
  if (!ticket) return <div style={{ padding: '20px' }}><p>Loading...</p></div>;

  // Customer can only see their own tickets
  if (user?.role === 'customer' && ticket.created_by_name !== user.name) {
    return <Navigate to="/tickets" />;
  }

  // Agent can only see tickets assigned to them (or admin sees all)
  if (user?.role === 'agent' && ticket.assignee_name !== user.name) {
    return <Navigate to="/tickets" />;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '30px', borderBottom: '2px solid #007bff', paddingBottom: '15px' }}>
        <h1 style={{ margin: '0 0 10px 0', color: '#333' }}>{ticket.subject}</h1>
        <div style={{ display: 'flex', gap: '20px', fontSize: '14px', color: '#666' }}>
          <div>
            <strong>Status:</strong>{' '}
            <span
              style={{
                padding: '4px 8px',
                borderRadius: '4px',
                backgroundColor:
                  ticket.status_name === 'open'
                    ? '#fff3cd'
                    : ticket.status_name === 'closed'
                    ? '#d4edda'
                    : '#e2e3e5',
                color:
                  ticket.status_name === 'open'
                    ? '#856404'
                    : ticket.status_name === 'closed'
                    ? '#155724'
                    : '#383d41',
              }}
            >
              {ticket.status_name}
            </span>
          </div>
          <div>
            <strong>Priority:</strong>{' '}
            <span
              style={{
                padding: '4px 8px',
                borderRadius: '4px',
                backgroundColor:
                  ticket.priority_name === 'high'
                    ? '#f8d7da'
                    : ticket.priority_name === 'medium'
                    ? '#fff3cd'
                    : '#d1ecf1',
                color:
                  ticket.priority_name === 'high'
                    ? '#721c24'
                    : ticket.priority_name === 'medium'
                    ? '#856404'
                    : '#0c5460',
              }}
            >
              {ticket.priority_name}
            </span>
          </div>
        </div>
      </div>

      {/* Ticket Details */}
      <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '4px', marginBottom: '20px' }}>
        <p style={{ margin: '10px 0' }}>
          <strong>Description:</strong>
          <br />
          {ticket.description}
        </p>
        <p style={{ margin: '10px 0', color: '#666', fontSize: '14px' }}>
          <strong>Created by:</strong> {ticket.created_by_name || 'Unknown'}
        </p>
        <p style={{ margin: '10px 0', color: '#666', fontSize: '14px' }}>
          <strong>Created at:</strong> {new Date(ticket.created_at).toLocaleString()}
        </p>
        {ticket.assignee_name && (
          <p style={{ margin: '10px 0', color: '#666', fontSize: '14px' }}>
            <strong>Assigned to:</strong> {ticket.assignee_name}
          </p>
        )}
      </div>

      {/* Actions */}
      {(user?.role === 'agent' || user?.role === 'admin') && (
        <div
          style={{
            backgroundColor: '#e7f3ff',
            padding: '15px',
            borderRadius: '4px',
            marginBottom: '20px',
            borderLeft: '4px solid #007bff',
          }}
        >
          <h4 style={{ margin: '0 0 15px 0' }}>Change Status</h4>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              style={{
                padding: '8px',
                border: '1px solid #ccc',
                borderRadius: '4px',
              }}
            >
              <option value="1">Open</option>
              <option value="2">In Progress</option>
              <option value="3">Closed</option>
            </select>
            <button
              onClick={handleStatusChange}
              style={{
                padding: '8px 16px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
            >
              Update Status
            </button>
          </div>
        </div>
      )}

      {user?.role === 'admin' && (
        <div
          style={{
            backgroundColor: '#f0e7ff',
            padding: '15px',
            borderRadius: '4px',
            marginBottom: '20px',
            borderLeft: '4px solid #6f42c1',
          }}
        >
          <h4 style={{ margin: '0 0 15px 0' }}>Assign to Agent</h4>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <select
              value={selectedAgent}
              onChange={(e) => setSelectedAgent(e.target.value)}
              style={{
                padding: '8px',
                border: '1px solid #ccc',
                borderRadius: '4px',
              }}
            >
              <option value="">Select Agent</option>
              {agents.map((agent) => (
                <option key={agent.id} value={agent.id}>
                  {agent.name}
                </option>
              ))}
            </select>
            <button
              onClick={handleAssignAgent}
              style={{
                padding: '8px 16px',
                backgroundColor: '#6f42c1',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold',
              }}
            >
              Assign
            </button>
          </div>
        </div>
      )}

      {/* Comments Section */}
      <div style={{ marginTop: '30px' }}>
        <h3 style={{ color: '#333', borderBottom: '2px solid #ddd', paddingBottom: '10px' }}>
          Comments ({ticket.comments?.length || 0})
        </h3>
        <div style={{ marginBottom: '20px' }}>
          {ticket.comments && ticket.comments.length > 0 ? (
            ticket.comments.map((c, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#f9f9f9',
                  padding: '12px',
                  marginBottom: '10px',
                  borderRadius: '4px',
                  borderLeft: '4px solid #007bff',
                }}
              >
                <p style={{ margin: '0 0 8px 0' }}>
                  <strong style={{ color: '#007bff' }}>{c.author_name}</strong>
                  <span style={{ color: '#999', fontSize: '12px', marginLeft: '10px' }}>
                    {new Date(c.created_at).toLocaleString()}
                  </span>
                </p>
                <p style={{ margin: 0, color: '#333' }}>{c.content}</p>
              </div>
            ))
          ) : (
            <p style={{ color: '#999', fontStyle: 'italic' }}>No comments yet.</p>
          )}
        </div>

        {/* Add Comment Form */}
        <form
          onSubmit={handleAddComment}
          style={{
            backgroundColor: '#f0f8ff',
            padding: '15px',
            borderRadius: '4px',
            borderLeft: '4px solid #17a2b8',
          }}
        >
          <h4 style={{ margin: '0 0 15px 0' }}>Add a Comment</h4>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Enter your comment here..."
            style={{
              width: '100%',
              padding: '10px',
              minHeight: '100px',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontFamily: 'Arial, sans-serif',
              fontSize: '14px',
              resize: 'vertical',
              boxSizing: 'border-box',
            }}
            required
          />
          <button
            type="submit"
            style={{
              marginTop: '10px',
              padding: '10px 20px',
              backgroundColor: '#17a2b8',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '14px',
            }}
          >
            Post Comment
          </button>
        </form>
      </div>
    </div>
  );
};

export default TicketDetails;
