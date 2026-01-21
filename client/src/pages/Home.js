import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home({ isAuthenticated, user, onLogout }) {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const filtered = filterDataHelper();
    setFilteredData(filtered);
  }, [data, searchTerm, filterLocation]);

  const filterDataHelper = () => {
    let filtered = data;

    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.phoneNumber.includes(searchTerm)
      );
    }

    if (filterLocation) {
      filtered = filtered.filter(item =>
        item.startLocation.toLowerCase().includes(filterLocation.toLowerCase()) ||
        item.endLocation.toLowerCase().includes(filterLocation.toLowerCase())
      );
    }

    return filtered;
  };

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/data');
      const result = await response.json();
      console.log('Fetched data:', result);
      setData(result);
      setFilteredData(result);
    } catch (err) {
      setError('Failed to load data');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  // This function is kept for backward compatibility

  const handleLogoutClick = () => {
    onLogout();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="home-container">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <h1 style={{fontSize: '3rem'}}>🚚 Logistics Hub</h1>
            </div>
            <nav className="nav">
              {isAuthenticated ? (
                <>
                  <span className="user-info">Welcome, {user?.phoneNumber}</span>
                  <Link to="/add-request" className="btn btn-primary">
                    + Add Route
                  </Link>
                  <button className="btn btn-logout" onClick={handleLogoutClick}>
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/login" className="btn btn-primary">
                  Login
                </Link>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Search and Filter Section */}
          <div className="search-filter-section">
            <h2>Available Loads</h2>
            <div className="search-filter-controls">
              <input
                type="text"
                placeholder="🔍 Search by name or phone number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
              <input
                type="text"
                placeholder="🗺️ Filter by location..."
                value={filterLocation}
                onChange={(e) => setFilterLocation(e.target.value)}
                className="filter-input"
              />
              <button className="btn-refresh" onClick={fetchData}>
                🔄 Refresh
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && <div className="error-message">{error}</div>}

          {/* Loading State */}
          {loading ? (
            <div className="loading-state">
              <p>Loading loads...</p>
            </div>
          ) : filteredData.length === 0 ? (
            <div className="empty-state">
              <p>📭 No loads found</p>
              {isAuthenticated && (
                <Link to="/add-request" className="btn btn-primary">
                  Add First Load Request
                </Link>
              )}
            </div>
          ) : (
            <>
              {/* Data Sheet */}
              <div className="data-sheet">
                <div className="table-responsive">
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Route</th>
                        <th>Dates</th>
                        <th>Capacity</th>
                        <th>Available</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredData.map((item, index) => (
                        <tr key={item._id || index}>
                          <td>
                            <strong>{item.name}</strong>
                          </td>
                          <td>{item.phoneNumber}</td>
                          <td>
                            <div className="route">
                              <span className="location">📍 {item.startLocation}</span>
                              <span className="arrow">→</span>
                              <span className="location">📍 {item.endLocation}</span>
                            </div>
                          </td>
                          <td>
                            <div className="dates">
                              <span className="date-badge">
                                {formatDate(item.startDate)} to {formatDate(item.endDate)}
                              </span>
                            </div>
                          </td>
                          <td>
                            <span className="capacity">{item.totalLoadCapacityKg} KG</span>
                          </td>
                          <td>
                            <span
                              className={`available ${
                                item.availableLoadCapacityKg > 0 ? 'available-yes' : 'available-no'
                              }`}
                            >
                              {item.availableLoadCapacityKg} KG
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      </main>

      {/* My Requests Button - Bottom Right */}
      <Link to="/my-requests" className="btn btn-my-requests">
        📦 My Requests
      </Link>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2026 Logistics Hub. All rights reserved.</p>
      </footer>
    </div>
  );
}
export default Home;
