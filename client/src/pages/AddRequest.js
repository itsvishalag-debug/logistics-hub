import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './AddRequest.css';

function AddRequest() {
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    startLocation: '',
    endLocation: '',
    startDate: '',
    endDate: '',
    totalLoadCapacityKg: '',
    availableLoadCapacityKg: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    // Validation
    if (!formData.name || !formData.phoneNumber || !formData.startLocation || 
        !formData.endLocation || !formData.startDate || !formData.endDate || 
        !formData.totalLoadCapacityKg || formData.availableLoadCapacityKg === '') {
      setError('All fields are required');
      setLoading(false);
      return;
    }

    if (new Date(formData.endDate) <= new Date(formData.startDate)) {
      setError('End date must be after start date');
      setLoading(false);
      return;
    }

    if (Number(formData.availableLoadCapacityKg) > Number(formData.totalLoadCapacityKg)) {
      setError('Available capacity cannot exceed total capacity');
      setLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Route added successfully!');
        setTimeout(() => {
          navigate('/');
        }, 1500);
      } else {
        setError(data.error || 'Failed to add request');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-request-container">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <Link to="/" className="btn btn-back">← Back to Home</Link>
            <Link to="/my-requests" className="btn btn-secondary">📦 My Requests</Link>
          </div>
        </div>
      </header>

      <div className="add-request-card">
        <div className="card-header">
          <h1>📝 Add New Route</h1>
          <p>Submit your route details below</p>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleInputChange}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number *</label>
              <input
                id="phoneNumber"
                type="tel"
                name="phoneNumber"
                placeholder="10-digit phone number"
                value={formData.phoneNumber}
                onChange={(e) => handleInputChange({
                  target: {
                    name: 'phoneNumber',
                    value: e.target.value.replace(/\D/g, '').slice(0, 10)
                  }
                })}
                disabled={loading}
                maxLength="10"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="startLocation">Start Location *</label>
              <input
                id="startLocation"
                type="text"
                name="startLocation"
                placeholder="e.g., Mumbai"
                value={formData.startLocation}
                onChange={handleInputChange}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="endLocation">End Location *</label>
              <input
                id="endLocation"
                type="text"
                name="endLocation"
                placeholder="e.g., Delhi"
                value={formData.endLocation}
                onChange={handleInputChange}
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="startDate">Start Date *</label>
              <input
                id="startDate"
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleInputChange}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="endDate">End Date *</label>
              <input
                id="endDate"
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleInputChange}
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="totalLoadCapacityKg">Total Capacity (KG) *</label>
              <input
                id="totalLoadCapacityKg"
                type="number"
                name="totalLoadCapacityKg"
                placeholder="e.g., 5000"
                value={formData.totalLoadCapacityKg}
                onChange={handleInputChange}
                disabled={loading}
                min="0"
              />
            </div>

            <div className="form-group">
              <label htmlFor="availableLoadCapacityKg" style={{ color: '#d9534f' }}>
                🔴 Available Capacity (KG) *
              </label>
              <input
                id="availableLoadCapacityKg"
                type="number"
                name="availableLoadCapacityKg"
                placeholder="e.g., 2000"
                value={formData.availableLoadCapacityKg}
                onChange={handleInputChange}
                disabled={loading}
                min="0"
                style={{
                  borderColor: '#d9534f',
                  backgroundColor: '#ffe6e6'
                }}
              />
              <small style={{ color: '#d9534f' }}>This field is highlighted in red to distinguish available capacity</small>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? 'Submitting...' : '✓ Add Load Request'}
            </button>
            <button
              type="button"
              className="btn-cancel"
              onClick={() => navigate('/')}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>

        <div className="info-box">
          <p>
            💡 <strong>Tip:</strong> Make sure all dates are valid and available capacity
            does not exceed total capacity.
          </p>
        </div>
      </div>
    </div>
  );
}

export default AddRequest;
