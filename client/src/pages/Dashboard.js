import React, { useState, useEffect, useContext, useCallback } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import StatsCard from '../components/StatsCard';
import LeadTable from '../components/LeadTable';
import LeadModal from '../components/LeadModal';
import AddLeadModal from '../components/AddLeadModal';
import Toast from '../components/Toast';
import './Dashboard.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const Dashboard = () => {
  const { admin, logout } = useContext(AuthContext);
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState({ total: 0, new: 0, contacted: 0, converted: 0 });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedLead, setSelectedLead] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Show toast notification
  const showToast = useCallback((message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  }, []);

  // Fetch leads
  const fetchLeads = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.append('status', statusFilter);
      if (searchTerm) params.append('search', searchTerm);

      const response = await axios.get(`${API_URL}/leads?${params.toString()}`);
      setLeads(response.data.data);
    } catch (error) {
      showToast('Error fetching leads', 'error');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, searchTerm, showToast]);

  // Fetch statistics
  const fetchStats = useCallback(async () => {
    try {
      const response = await axios.get(`${API_URL}/leads/stats`);
      setStats(response.data.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  }, []);

  useEffect(() => {
    fetchLeads();
    fetchStats();
  }, [fetchLeads, fetchStats]);

  // Update lead status
  const updateLeadStatus = async (leadId, newStatus) => {
    try {
      await axios.put(`${API_URL}/leads/${leadId}`, { status: newStatus });
      fetchLeads();
      fetchStats();
      showToast('Lead status updated successfully');
    } catch (error) {
      showToast('Error updating lead status', 'error');
    }
  };

  // Update lead notes
  const updateLeadNotes = async (leadId, notes) => {
    try {
      await axios.put(`${API_URL}/leads/${leadId}`, { notes });
      fetchLeads();
      showToast('Notes updated successfully');
    } catch (error) {
      showToast('Error updating notes', 'error');
    }
  };

  // Delete lead
  const deleteLead = async (leadId) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await axios.delete(`${API_URL}/leads/${leadId}`);
        fetchLeads();
        fetchStats();
        showToast('Lead deleted successfully');
        setSelectedLead(null);
      } catch (error) {
        showToast('Error deleting lead', 'error');
      }
    }
  };

  // Add new lead
  const addLead = async (leadData) => {
    try {
      await axios.post(`${API_URL}/leads`, leadData);
      fetchLeads();
      fetchStats();
      setShowAddModal(false);
      showToast('Lead added successfully');
    } catch (error) {
      showToast(error.response?.data?.message || 'Error adding lead', 'error');
    }
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="brand">
            <div className="brand-icon">📊</div>
            <div>
              <h1>Mini CRM</h1>
              <p className="brand-subtitle">Lead Management Dashboard</p>
            </div>
          </div>
          <div className="header-actions">
            <div className="admin-info">
              <div className="admin-avatar">{admin?.name?.charAt(0).toUpperCase()}</div>
              <div>
                <p className="admin-name">{admin?.name}</p>
                <p className="admin-email">{admin?.email}</p>
              </div>
            </div>
            <button className="logout-btn" onClick={logout}>
              🚪 Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Statistics Cards */}
        <div className="stats-grid">
          <StatsCard
            title="Total Leads"
            value={stats.total}
            icon="📈"
            color="blue"
          />
          <StatsCard
            title="New Leads"
            value={stats.new}
            icon="🆕"
            color="purple"
          />
          <StatsCard
            title="Contacted"
            value={stats.contacted}
            icon="📞"
            color="orange"
          />
          <StatsCard
            title="Converted"
            value={stats.converted}
            icon="✅"
            color="green"
          />
        </div>

        {/* Controls */}
        <div className="controls-section">
          <div className="search-filter-group">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <select
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="converted">Converted</option>
            </select>
          </div>

          <button className="add-lead-btn" onClick={() => setShowAddModal(true)}>
            ➕ Add New Lead
          </button>
        </div>

        {/* Lead Table */}
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading leads...</p>
          </div>
        ) : leads.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No leads found</h3>
            <p>Start by adding your first lead or adjust your filters</p>
            <button className="add-lead-btn" onClick={() => setShowAddModal(true)}>
              ➕ Add Your First Lead
            </button>
          </div>
        ) : (
          <LeadTable
            leads={leads}
            onStatusChange={updateLeadStatus}
            onViewLead={setSelectedLead}
          />
        )}
      </main>

      {/* Modals */}
      {selectedLead && (
        <LeadModal
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
          onUpdateNotes={updateLeadNotes}
          onDelete={deleteLead}
          onStatusChange={updateLeadStatus}
        />
      )}

      {showAddModal && (
        <AddLeadModal
          onClose={() => setShowAddModal(false)}
          onAdd={addLead}
        />
      )}

      {/* Toast Notification */}
      {toast.show && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
};

export default Dashboard;
