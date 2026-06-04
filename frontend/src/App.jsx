import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ContactForm from './pages/ContactForm';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import './index.css';

function App() {
  return (
    <Router>
      <div className="container">
        <nav className="navbar">
          <Link to="/" className="nav-brand">She Can Foundation</Link>
          <div className="nav-links">
            <Link to="/admin" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
              Admin Access
            </Link>
          </div>
        </nav>
        
        <main>
          <Routes>
            <Route path="/" element={<ContactForm />} />
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
