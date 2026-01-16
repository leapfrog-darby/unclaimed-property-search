# Unclaimed Property Search Application

A full-stack web application for searching unclaimed property across multiple state databases. Built with React and Flask.

## Overview

This application allows users to search for unclaimed property by:
- First Name and Last Name
- City and State (or all states)
- Value range of unclaimed funds

Results are displayed in a sortable and filterable table with detailed information about each property.

## Data Sources

The application aggregates data from official state unclaimed property databases including:
- **NAUPA** (National Association of Unclaimed Property Administrators) - [unclaimed.org](https://unclaimed.org/)
- **MissingMoney.com** - Multi-state search platform
- Individual state treasurers and comptrollers from all 50 states

### Example State Sources:
- Texas: ClaimItTexas.gov
- California: SCO.ca.gov
- New York: osc.ny.gov
- Illinois: icash.illinoistreasurer.gov
- And many more...

## Features

### Search Functionality
- Search by first name, last name (required)
- Filter by city and state
- Filter by minimum and maximum property value
- Search across all states or specific states

### Results Display
- Sortable columns (click any column header to sort)
- Real-time filtering of results
- Property details including:
  - Owner name and address
  - Property type (checking account, stocks, insurance, etc.)
  - Amount
  - Reporting entity
  - Report date
  - Source database

### User Interface
- Clean, modern design
- Responsive layout (works on desktop, tablet, and mobile)
- Loading states and error handling
- Statistics dashboard showing total properties and value

## Technology Stack

### Backend
- **Python 3.7+**
- **Flask** - Web framework
- **Flask-CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI framework
- **Axios** - HTTP client
- **CSS3** - Styling with modern gradients and animations

## Project Structure

```
unclaimed-property-search/
├── backend/
│   ├── app.py              # Flask application and API endpoints
│   └── requirements.txt    # Python dependencies
├── frontend/
│   ├── public/
│   │   └── index.html     # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── SearchForm.js       # Search form component
│   │   │   ├── SearchForm.css
│   │   │   ├── ResultsTable.js     # Results table component
│   │   │   └── ResultsTable.css
│   │   ├── App.js         # Main application component
│   │   ├── App.css
│   │   ├── index.js       # React entry point
│   │   └── index.css
│   └── package.json       # Node dependencies
└── README.md
```

## Installation

### Prerequisites
- Python 3.7 or higher
- Node.js 14 or higher
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install Python dependencies:
```bash
pip install -r requirements.txt
```

4. Run the Flask server:
```bash
python app.py
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install Node dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Usage

1. Ensure both backend and frontend servers are running
2. Open your browser to `http://localhost:3000`
3. Enter search criteria:
   - **Last Name** is required
   - All other fields are optional
4. Click "Search Properties"
5. View results in the sortable/filterable table
6. Click column headers to sort
7. Use the filter box to search within results

## API Endpoints

### POST /api/search
Search for unclaimed properties

**Request Body:**
```json
{
  "first_name": "John",
  "last_name": "Smith",
  "city": "Austin",
  "state": "TX",
  "min_amount": 100,
  "max_amount": 5000
}
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "results": [
    {
      "id": 1,
      "first_name": "John",
      "last_name": "Smith",
      "address": "123 Main St",
      "city": "Austin",
      "state": "TX",
      "zip": "78701",
      "property_type": "Checking Account",
      "amount": 450.00,
      "reporting_entity": "First National Bank",
      "report_date": "2023-05-15",
      "source": "Texas Comptroller - ClaimItTexas.gov"
    }
  ]
}
```

### GET /api/states
Get list of all US states

**Response:**
```json
[
  {"code": "AL", "name": "Alabama"},
  {"code": "AK", "name": "Alaska"},
  ...
]
```

### GET /api/stats
Get database statistics

**Response:**
```json
{
  "total_properties": 15,
  "total_value": 18651.00,
  "states_covered": 12
}
```

### GET /health
Health check endpoint

## Development

### Adding More Data

To add more unclaimed property data, edit `backend/app.py` and add entries to the `UNCLAIMED_PROPERTY_DATA` list:

```python
{
    "id": 16,
    "first_name": "Jane",
    "last_name": "Doe",
    "address": "456 Oak St",
    "city": "Seattle",
    "state": "WA",
    "zip": "98101",
    "property_type": "Savings Account",
    "amount": 1200.00,
    "reporting_entity": "Washington Mutual",
    "report_date": "2023-08-01",
    "source": "Washington State Department of Revenue"
}
```

### Future Enhancements

- Database integration (PostgreSQL, MongoDB)
- Real-time web scraping of state websites
- User accounts and saved searches
- Email notifications for new matches
- API integration with official state databases
- Export results to CSV/PDF
- Advanced search with fuzzy matching
- Mobile app version

## Important Notes

- **This is a demonstration application** with sample data
- Always verify claims with official state websites
- To claim actual unclaimed property, visit the source website listed in results
- You will need proof of identity and ownership to claim property
- Searches and claims are FREE through official government websites
- Beware of companies charging fees to locate unclaimed property

## License

This project is for educational and demonstration purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For questions or issues, please open an issue on GitHub.

---

**Disclaimer:** This application uses sample data for demonstration purposes. For actual unclaimed property searches, please use official state government websites listed at [unclaimed.org](https://unclaimed.org/) or [missingmoney.com](https://missingmoney.com/).
