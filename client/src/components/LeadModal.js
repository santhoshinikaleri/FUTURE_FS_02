import React, { useState } from 'react';
import './LeadModal.css';

const LeadModal = ({ lead, onClose, onUpdateNotes, onDelete, onStatusChange }) => {
  const [notes, setNotes] = useState(lead.notes || '');
  const [isEditing, setIsEditing] = useState(false);

  const handleSaveNotes = () => {
    onUpdateNotes(lead.id, notes);
    setIsEditing(false);
  };

  const getStatusBadge = (status) => {
    const badges = {
      new: { className: 'badge-new', label: 'New', icon: '🆕' },
      contacted: { className: 'badge-contacted', label: 'Contacted', icon: '📞' },
      converted: { className: 'badge-converted', label: 'Converted', icon: '✅' }
    };
    return badges[status] || badges.new;
  };

  const badge = getStatusBadge(lead.status);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>Lead Details</h2>
            <p className="modal-subtitle">View and manage lead information</p>
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="lead-detail-grid">
            <div className="detail-item">
              <label>👤 Name</label>
              <p className="detail-value">{lead.name}</p>
            </div>

            <div className="detail-item">
              <label>📧 Email</label>
              <p className="detail-value">{lead.email}</p>
            </div>

            <div className="detail-item">
              <label>📱 Phone</label>
              <p className="detail-value">{lead.phone || 'Not provided'}</p>
            </div>

            <div className="detail-item">
              <label>🔗 Source</label>
              <p className="detail-value">{lead.source}</p>
            </div>

            <div className="detail-item">
              <label>📊 Status</label>
              <span className={`status-badge ${badge.className}`}>
                {badge.icon} {badge.label}
              </span>
            </div>

            <div className="detail-item">
              <label>📅 Created At</label>
              <p className="detail-value">{formatDate(lead.createdAt)}</p>
            </div>
          </div>

          <div className="status-update-section">
            <label>Update Status</label>
            <div className="status-buttons">
              <button
                className={`status-btn btn-new ${lead.status === 'new' ? 'active' : ''}`}
                onClick={() => onStatusChange(lead.id, 'new')}
              >
                🆕 New
              </button>
              <button
                className={`status-btn btn-contacted ${lead.status === 'contacted' ? 'active' : ''}`}
                onClick={() => onStatusChange(lead.id, 'contacted')}
              >
                📞 Contacted
              </button>
              <button
                className={`status-btn btn-converted ${lead.status === 'converted' ? 'active' : ''}`}
                onClick={() => onStatusChange(lead.id, 'converted')}
              >
                ✅ Converted
              </button>
            </div>
          </div>

          <div className="notes-section">
            <div className="notes-header">
              <label>📝 Notes</label>
              {!isEditing && (
                <button className="edit-notes-btn" onClick={() => setIsEditing(true)}>
                  ✏️ Edit
                </button>
              )}
            </div>

            {isEditing ? (
              <div className="notes-edit">
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add follow-up notes..."
                  rows={5}
                />
                <div className="notes-actions">
                  <button className="save-notes-btn" onClick={handleSaveNotes}>
                    💾 Save
                  </button>
                  <button
                    className="cancel-notes-btn"
                    onClick={() => {
                      setNotes(lead.notes || '');
                      setIsEditing(false);
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <p className="notes-text">
                {lead.notes || 'No notes added yet'}
              </p>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button className="delete-lead-btn" onClick={() => onDelete(lead.id)}>
            🗑️ Delete Lead
          </button>
          <button className="close-modal-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeadModal;
