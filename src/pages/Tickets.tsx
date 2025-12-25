import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { getAllTickets } from '../api/ticketsApi';
import { setTickets, setLoading, setError } from '../store/ticketsSlice';
import { RootState, AppDispatch } from '../store/store';
import { Ticket } from '../api/ticketsApi';

const Tickets: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { list, loading, error } = useSelector(
    (state: RootState) => state.tickets
  );
  const { user } = useSelector((state: RootState) => state.auth);
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchText, setSearchText] = useState<string>('');

  useEffect(() => {
    const fetchTickets = async () => {
      dispatch(setLoading(true));
      try {
        const data = await getAllTickets();
        dispatch(setTickets(data));
      } catch (err: any) {
        dispatch(setError(err.message));
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchTickets();
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  // Filter by role first
  let ticketsByRole = list;
  if (user?.role === 'customer') {
    ticketsByRole = list.filter((t) => t.created_by_name === user.name);
  } else if (user?.role === 'agent') {
    ticketsByRole = list.filter((t) => t.assignee_name === user.name);
  }
  // admin sees all

  // Then apply priority, status, and search filters
  const filteredTickets: Ticket[] = ticketsByRole.filter((ticket) => {
    const matchesPriority =
      filterPriority === 'all' ||
      ticket.priority_name?.toLowerCase() === filterPriority.toLowerCase();
    const matchesStatus =
      filterStatus === 'all' ||
      ticket.status_name?.toLowerCase() === filterStatus.toLowerCase();
    const matchesSearch =
      searchText === '' ||
      ticket.subject?.toLowerCase().includes(searchText.toLowerCase());
    return matchesPriority && matchesStatus && matchesSearch;
  });

  return (
    <div style={{ padding: '20px' }}>
      <h2>Tickets</h2>
      {user?.role === 'customer' && (
        <Link to="/tickets/new">
          <button>Create New Ticket</button>
        </Link>
      )}

      <div style={{ marginTop: '20px', marginBottom: '20px' }}>
        {/* Search */}
        <div style={{ marginBottom: '15px' }}>
          <label>Search by Subject: </label>
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Enter ticket subject..."
            style={{
              padding: '5px',
              marginLeft: '10px',
              width: '300px',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
          />
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '20px' }}>
          {/* Priority Filter */}
          <div>
            <label>Filter by Priority: </label>
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              style={{
                padding: '5px',
                marginLeft: '10px',
                border: '1px solid #ccc',
                borderRadius: '4px',
              }}
            >
              <option value="all">All</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label>Filter by Status: </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              style={{
                padding: '5px',
                marginLeft: '10px',
                border: '1px solid #ccc',
                borderRadius: '4px',
              }}
            >
              <option value="all">All</option>
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>
          </div>
        </div>
      </div>

      {filteredTickets.length === 0 ? (
        <p style={{ fontSize: '16px', color: '#666' }}>No tickets found.</p>
      ) : (
        <table
          style={{
            width: '100%',
            marginTop: '20px',
            borderCollapse: 'collapse',
            backgroundColor: '#fff',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            borderRadius: '4px',
            overflow: 'hidden',
          }}
        >
          <thead>
            <tr style={{ backgroundColor: '#f5f5f5', borderBottom: '2px solid #ddd' }}>
              <th style={{ padding: '12px', textAlign: 'left' }}>Subject</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Priority</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Created By</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Assigned To</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Created</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredTickets.map((ticket) => (
              <tr
                key={ticket.id}
                style={{
                  borderBottom: '1px solid #eee',
                }}
              >
                <td style={{ padding: '12px' }}>
                  <strong>{ticket.subject}</strong>
                </td>
                <td style={{ padding: '12px' }}>
                  <span
                    style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px',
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
                </td>
                <td style={{ padding: '12px' }}>
                  <span
                    style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '12px',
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
                </td>
                <td style={{ padding: '12px' }}>{ticket.created_by_name || 'Unknown'}</td>
                <td style={{ padding: '12px' }}>
                  {ticket.assignee_name || <span style={{ color: '#999' }}>Unassigned</span>}
                </td>
                <td style={{ padding: '12px', fontSize: '12px', color: '#666' }}>
                  {new Date(ticket.created_at).toLocaleDateString()}
                </td>
                <td style={{ padding: '12px', textAlign: 'center' }}>
                  <Link to={`/tickets/${ticket.id}`}>
                    <button
                      style={{
                        padding: '6px 12px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '12px',
                      }}
                    >
                      View
                    </button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Tickets;
