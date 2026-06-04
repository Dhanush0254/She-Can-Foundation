import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiTrash2, FiLogOut, FiMail, FiUser, FiClock, FiHeart } from 'react-icons/fi';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [submissions, setSubmissions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin');
      return;
    }

    fetchSubmissions(token);
  }, [navigate]);

  const fetchSubmissions = async (token) => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/submissions', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.status === 401) {
        localStorage.removeItem('adminToken');
        navigate('/admin');
        return;
      }

      const data = await response.json();
      if (response.ok) {
        setSubmissions(data);
      } else {
        setError(data.message || 'Failed to fetch submissions');
      }
    } catch (err) {
      setError('Failed to connect to the server');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this submission?')) return;

    const token = localStorage.getItem('adminToken');
    try {
      const response = await fetch(`http://localhost:5000/api/admin/submissions/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setSubmissions(submissions.filter(sub => sub._id !== id));
      } else {
        alert('Failed to delete submission');
      }
    } catch (err) {
      alert('Error deleting submission');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin');
  };

  const filteredSubmissions = submissions.filter(sub => {
    return sub.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
           sub.email.toLowerCase().includes(searchTerm.toLowerCase());
  });

  if (isLoading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner large"></div>
      </div>
    );
  }

  return (
    <div className="dashboard-page animate-fade-in">
      <div className="dashboard-header">
        <div>
          <h2>Admin Dashboard</h2>
          <p>Total Submissions: <span className="badge">{submissions.length}</span></p>
        </div>
        <button onClick={handleLogout} className="btn btn-danger logout-btn">
          <FiLogOut className="btn-icon-left" /> Logout
        </button>
      </div>

      {error && <div className="toast toast-error">{error}</div>}

      <div className="dashboard-controls glass-panel">
        <div className="filters-container">
          <div className="search-bar">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input"
            />
          </div>
        </div>
      </div>

      <div className="submissions-grid">
        {filteredSubmissions.length === 0 ? (
          <div className="no-results glass-panel">
            <p>No submissions found matching your filters.</p>
          </div>
        ) : (
          filteredSubmissions.map((sub) => (
            <div key={sub._id} className="submission-card glass-panel">
              <div className="card-header">
                <div className="card-user-info">
                  <h3 className="user-name"><FiUser /> {sub.name}</h3>
                  <a href={`mailto:${sub.email}`} className="user-email"><FiMail /> {sub.email}</a>
                </div>
                <button onClick={() => handleDelete(sub._id)} className="delete-btn" title="Delete Submission">
                  <FiTrash2 />
                </button>
              </div>
              <div className="card-body">
                <p className="message-text">{sub.message}</p>
              </div>
              <div className="card-footer">
                <span className="timestamp">
                  <FiClock /> {new Date(sub.submittedAt).toLocaleString()}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
