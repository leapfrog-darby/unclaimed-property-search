import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './SearchForm.css';

const SearchForm = ({ onSearch, loading }) => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    city: '',
    state: 'ALL',
    min_amount: '',
    max_amount: ''
  });

  const [states, setStates] = useState([]);

  useEffect(() => {
    // Fetch states list
    const fetchStates = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/states');
        setStates(response.data);
      } catch (err) {
        console.error('Error fetching states:', err);
      }
    };
    fetchStates();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate that at least last name is provided
    if (!formData.last_name.trim()) {
      alert('Please enter a last name to search.');
      return;
    }

    // Prepare search params (only send non-empty values)
    const searchParams = {};
    if (formData.first_name.trim()) searchParams.first_name = formData.first_name.trim();
    if (formData.last_name.trim()) searchParams.last_name = formData.last_name.trim();
    if (formData.city.trim()) searchParams.city = formData.city.trim();
    if (formData.state && formData.state !== 'ALL') searchParams.state = formData.state;
    if (formData.min_amount) searchParams.min_amount = parseFloat(formData.min_amount);
    if (formData.max_amount) searchParams.max_amount = parseFloat(formData.max_amount);

    onSearch(searchParams);
  };

  const handleReset = () => {
    setFormData({
      first_name: '',
      last_name: '',
      city: '',
      state: 'ALL',
      min_amount: '',
      max_amount: ''
    });
  };

  return (
    <div className="search-form-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="form-section">
          <h3>Personal Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="first_name">First Name</label>
              <input
                type="text"
                id="first_name"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                placeholder="Enter first name"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="last_name">Last Name *</label>
              <input
                type="text"
                id="last_name"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                placeholder="Enter last name"
                required
                disabled={loading}
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Location</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter city (optional)"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="state">State</label>
              <select
                id="state"
                name="state"
                value={formData.state}
                onChange={handleChange}
                disabled={loading}
              >
                <option value="ALL">All States</option>
                {states.map(state => (
                  <option key={state.code} value={state.code}>
                    {state.name} ({state.code})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Value Range (Optional)</h3>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="min_amount">Minimum Amount ($)</label>
              <input
                type="number"
                id="min_amount"
                name="min_amount"
                value={formData.min_amount}
                onChange={handleChange}
                placeholder="0.00"
                min="0"
                step="0.01"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="max_amount">Maximum Amount ($)</label>
              <input
                type="number"
                id="max_amount"
                name="max_amount"
                value={formData.max_amount}
                onChange={handleChange}
                placeholder="999999.99"
                min="0"
                step="0.01"
                disabled={loading}
              />
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Searching...' : 'Search Properties'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={handleReset} disabled={loading}>
            Reset
          </button>
        </div>

        <p className="form-hint">* Required field</p>
      </form>
    </div>
  );
};

export default SearchForm;
