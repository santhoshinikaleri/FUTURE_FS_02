import React from 'react';
import './LeadTable.css';

const LeadTable = ({ leads, onStatusChange, onViewLead }) => {
  const getStatusBadge = (status) => {
    const badges = {
      new: { className: 'badge-new', label: 'New' },
      contacted: { className: 'badge-contacted', label: 'Contacted' },
      converted: { className: 'badge-converted', label: 'Converted' }
    };
    return badges[status] || badges.new;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="table-container">
      <table className="lead-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Source</th>
            <th>Status</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => {
            const badge = getStatusBadge(lead.status);
            return (
              <tr key={lead.id} className="table-row">
                <td>
                  <div className="lead-name">{lead.name}</div>
                </td>
                <td>
                  <div className="lead-email">{lead.email}</div>
                </td>
                <td>{lead.phone || '-'}</td>
                <td>
                  <span className="source-badge">{lead.source}</span>
                </td>
                <td>
                  <select
                    className={`status-select ${badge.className}`}
                    value={lead.status}
                    onChange={(e) => onStatusChange(lead.id, e.target.value)}
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="converted">Converted</option>
                  </select>
                </td>
                <td>{formatDate(lead.createdAt)}</td>
                <td>
                  <button
                    className="view-btn"
                    onClick={() => onViewLead(lead)}
                  >
                    👁️ View
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default LeadTable;
