
import React from 'react';
import '../style/AdminDashboard.css';
import { LayoutDashboard, Book, User } from 'lucide-react';

const AdminDashboard = () => {
  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <h1>Admin Panel</h1>
      </header>
      <div className="admin-body">
        <aside className="admin-sidebar">
          <ul>
            <li><LayoutDashboard size={20} /> Dashboard</li>
            <li><Book size={20} /> Orders</li>
            <li><Book size={20} /> Products</li>
            <li><User size={20} /> Users</li>
          </ul>
        </aside>
        <main className="admin-main">
          <h2>Welcome, Admin!</h2>
          <div className="dashboard-cards">
            <div className="card">Total Orders: 120</div>
            <div className="card">Total Products: 80</div>
            <div className="card">Users Registered: 200</div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;