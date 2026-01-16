import React, { useState, useEffect } from 'react';
import axios from 'axios';
import SearchForm from './components/SearchForm';
import ResultsTable from './components/ResultsTable';
import './App.css';

function App() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    // Load stats on component mount
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/stats');
      setStats(response.data);
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  const handleSearch = async (searchParams) => {
    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const response = await axios.post('http://localhost:5000/api/search', searchParams);

      if (response.data.success) {
        setResults(response.data.results);
      } else {
        setError('Search failed. Please try again.');
        setResults([]);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred while searching. Please try again.');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Unclaimed Property Search</h1>
        <p className="subtitle">Search for unclaimed property across state databases</p>
        {stats && (
          <div className="stats-bar">
            <div className="stat-item">
              <span className="stat-value">{stats.total_properties}</span>
              <span className="stat-label">Properties</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">${stats.total_value.toLocaleString()}</span>
              <span className="stat-label">Total Value</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">{stats.states_covered}</span>
              <span className="stat-label">States Covered</span>
            </div>
          </div>
        )}
      </header>

      <main className="App-main">
        <SearchForm onSearch={handleSearch} loading={loading} />

        {loading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Searching across state databases...</p>
          </div>
        )}

        {error && (
          <div className="error-message">
            <strong>Error:</strong> {error}
          </div>
        )}

        {!loading && hasSearched && (
          <ResultsTable results={results} />
        )}
      </main>

      <footer className="App-footer">
        <p>Data sources: State unclaimed property databases including NAUPA, MissingMoney.com, and individual state treasurers</p>
        <p className="disclaimer">This is a demonstration application. Always verify claims with official state websites.</p>
      </footer>
    </div>
  );
}

export default App;
