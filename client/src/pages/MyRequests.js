import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './MyRequests.css';

function MyRequests() {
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
      // Add isPrivate flag so it won't show on home page
      const dataToSend = {
        ...formData,
        isPrivate: true
      };

      const response = await fetch('/api/data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(dataToSend)
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Route added successfully!');
        // Reset form
        setFormData({
          name: '',
          phoneNumber: '',
          startLocation: '',
          endLocation: '',
          startDate: '',
          endDate: '',
          totalLoadCapacityKg: '',
          availableLoadCapacityKg: ''
        });
        setTimeout(() => {
          setSuccess('');
        }, 3000);
      } else {
        setError(data.error || 'Failed to add route');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="my-requests-container">
      <header className="my-requests-header">
        <div className="container">
          <div className="header-content">
            <h1>📦 My Requests</h1>
            <button className="btn-back" onClick={() => navigate('/')}>
              ← Back to Home
            </button>
          </div>
        </div>
      </header>

      <main className="my-requests-main">
        <div className="container">
          <div className="form-section">
            <div className="form-card">
              <div className="card-header">
                <h2>Add Your Private Route</h2>
                <p>This route will not appear on the home page</p>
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
                      placeholder="From location"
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
                      placeholder="To location"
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
                    <label htmlFor="availableLoadCapacityKg">
                      Available Capacity (KG) *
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
                      style={{backgroundColor: '#ffe6e6'}}
                    />
                  </div>
                </div>

                <button type="submit" disabled={loading} className="btn-submit">
                  {loading ? 'Adding...' : '✅ Add Route'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <footer className="my-requests-footer">
        <p>&copy; 2026 Logistics Hub. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default MyRequests;
