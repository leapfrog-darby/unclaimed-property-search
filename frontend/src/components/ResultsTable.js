import React, { useState, useMemo } from 'react';
import './ResultsTable.css';

const ResultsTable = ({ results }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [filterText, setFilterText] = useState('');

  // Sorting logic
  const sortedResults = useMemo(() => {
    let sortableResults = [...results];

    if (sortConfig.key) {
      sortableResults.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        // Handle different types
        if (typeof aValue === 'number' && typeof bValue === 'number') {
          return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
        }

        // String comparison
        const aStr = String(aValue).toLowerCase();
        const bStr = String(bValue).toLowerCase();

        if (aStr < bStr) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aStr > bStr) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return sortableResults;
  }, [results, sortConfig]);

  // Filtering logic
  const filteredResults = useMemo(() => {
    if (!filterText.trim()) {
      return sortedResults;
    }

    const searchText = filterText.toLowerCase();
    return sortedResults.filter(result => {
      return (
        result.first_name.toLowerCase().includes(searchText) ||
        result.last_name.toLowerCase().includes(searchText) ||
        result.city.toLowerCase().includes(searchText) ||
        result.state.toLowerCase().includes(searchText) ||
        result.property_type.toLowerCase().includes(searchText) ||
        result.reporting_entity.toLowerCase().includes(searchText) ||
        result.source.toLowerCase().includes(searchText)
      );
    });
  }, [sortedResults, filterText]);

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (columnKey) => {
    if (sortConfig.key !== columnKey) {
      return <span className="sort-icon">⇅</span>;
    }
    return sortConfig.direction === 'asc' ?
      <span className="sort-icon active">↑</span> :
      <span className="sort-icon active">↓</span>;
  };

  if (results.length === 0) {
    return (
      <div className="no-results">
        <h3>No Results Found</h3>
        <p>No unclaimed properties match your search criteria. Try:</p>
        <ul>
          <li>Using different name spellings or variations</li>
          <li>Searching with fewer criteria</li>
          <li>Checking different states if you've lived in multiple locations</li>
        </ul>
      </div>
    );
  }

  const totalValue = filteredResults.reduce((sum, result) => sum + result.amount, 0);

  return (
    <div className="results-container">
      <div className="results-header">
        <h2>Search Results</h2>
        <div className="results-summary">
          <span className="result-count">
            {filteredResults.length} {filteredResults.length === 1 ? 'property' : 'properties'} found
          </span>
          <span className="result-value">
            Total Value: ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      <div className="filter-container">
        <input
          type="text"
          placeholder="Filter results by name, city, state, property type, or source..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          className="filter-input"
        />
        {filterText && (
          <button className="clear-filter" onClick={() => setFilterText('')}>
            Clear
          </button>
        )}
      </div>

      <div className="table-container">
        <table className="results-table">
          <thead>
            <tr>
              <th onClick={() => requestSort('first_name')}>
                First Name {getSortIcon('first_name')}
              </th>
              <th onClick={() => requestSort('last_name')}>
                Last Name {getSortIcon('last_name')}
              </th>
              <th onClick={() => requestSort('city')}>
                City {getSortIcon('city')}
              </th>
              <th onClick={() => requestSort('state')}>
                State {getSortIcon('state')}
              </th>
              <th onClick={() => requestSort('property_type')}>
                Property Type {getSortIcon('property_type')}
              </th>
              <th onClick={() => requestSort('amount')}>
                Amount {getSortIcon('amount')}
              </th>
              <th onClick={() => requestSort('reporting_entity')}>
                Reporting Entity {getSortIcon('reporting_entity')}
              </th>
              <th onClick={() => requestSort('report_date')}>
                Report Date {getSortIcon('report_date')}
              </th>
              <th onClick={() => requestSort('source')}>
                Source {getSortIcon('source')}
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredResults.map((result) => (
              <tr key={result.id}>
                <td>{result.first_name}</td>
                <td><strong>{result.last_name}</strong></td>
                <td>{result.city}</td>
                <td><span className="state-badge">{result.state}</span></td>
                <td>{result.property_type}</td>
                <td className="amount-cell">
                  ${result.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td>{result.reporting_entity}</td>
                <td>{new Date(result.report_date).toLocaleDateString()}</td>
                <td className="source-cell">{result.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="results-footer">
        <p className="results-note">
          <strong>Next Steps:</strong> To claim these properties, visit the official state website listed in the "Source" column.
          You will need to provide proof of identity and ownership.
        </p>
      </div>
    </div>
  );
};

export default ResultsTable;
