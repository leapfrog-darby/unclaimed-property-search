from flask import Flask, request, jsonify
from flask_cors import CORS
import json
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Sample unclaimed property data representing multiple state databases
# In production, this would be a real database with data from all 50 states
UNCLAIMED_PROPERTY_DATA = [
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
    },
    {
        "id": 2,
        "first_name": "Sarah",
        "last_name": "Johnson",
        "address": "456 Oak Ave",
        "city": "Los Angeles",
        "state": "CA",
        "zip": "90012",
        "property_type": "Utility Deposit",
        "amount": 125.50,
        "reporting_entity": "Pacific Gas & Electric",
        "report_date": "2022-11-20",
        "source": "California State Controller - SCO.ca.gov"
    },
    {
        "id": 3,
        "first_name": "Michael",
        "last_name": "Williams",
        "address": "789 Pine Rd",
        "city": "New York",
        "state": "NY",
        "zip": "10001",
        "property_type": "Stock/Dividend",
        "amount": 1250.00,
        "reporting_entity": "Fidelity Investments",
        "report_date": "2023-01-10",
        "source": "NY State Comptroller - osc.ny.gov"
    },
    {
        "id": 4,
        "first_name": "Emily",
        "last_name": "Brown",
        "address": "321 Elm St",
        "city": "Chicago",
        "state": "IL",
        "zip": "60601",
        "property_type": "Insurance Claim",
        "amount": 850.75,
        "reporting_entity": "State Farm Insurance",
        "report_date": "2022-08-05",
        "source": "Illinois State Treasurer - icash.illinoistreasurer.gov"
    },
    {
        "id": 5,
        "first_name": "John",
        "last_name": "Davis",
        "address": "654 Maple Dr",
        "city": "Houston",
        "state": "TX",
        "zip": "77002",
        "property_type": "Refund Check",
        "amount": 75.25,
        "reporting_entity": "Best Buy",
        "report_date": "2023-03-22",
        "source": "Texas Comptroller - ClaimItTexas.gov"
    },
    {
        "id": 6,
        "first_name": "Jessica",
        "last_name": "Martinez",
        "address": "987 Cedar Ln",
        "city": "Phoenix",
        "state": "AZ",
        "zip": "85001",
        "property_type": "Savings Account",
        "amount": 2100.00,
        "reporting_entity": "Wells Fargo Bank",
        "report_date": "2022-12-15",
        "source": "Arizona Department of Revenue - azunclaimed.gov"
    },
    {
        "id": 7,
        "first_name": "David",
        "last_name": "Anderson",
        "address": "147 Birch Ave",
        "city": "Seattle",
        "state": "WA",
        "zip": "98101",
        "property_type": "Paycheck",
        "amount": 525.00,
        "reporting_entity": "Tech Corp Inc",
        "report_date": "2023-02-28",
        "source": "Washington State Department of Revenue"
    },
    {
        "id": 8,
        "first_name": "Amanda",
        "last_name": "Smith",
        "address": "258 Willow Way",
        "city": "Miami",
        "state": "FL",
        "zip": "33101",
        "property_type": "Safety Deposit Box",
        "amount": 0.00,
        "reporting_entity": "SunTrust Bank",
        "report_date": "2023-04-12",
        "source": "Florida Department of Financial Services"
    },
    {
        "id": 9,
        "first_name": "Robert",
        "last_name": "Wilson",
        "address": "369 Spruce St",
        "city": "Denver",
        "state": "CO",
        "zip": "80201",
        "property_type": "Escrow Funds",
        "amount": 1850.50,
        "reporting_entity": "Mountain Title Company",
        "report_date": "2022-09-18",
        "source": "Colorado State Treasurer - colorado.gov/treasury"
    },
    {
        "id": 10,
        "first_name": "Jennifer",
        "last_name": "Taylor",
        "address": "741 Ash Blvd",
        "city": "Boston",
        "state": "MA",
        "zip": "02101",
        "property_type": "Retirement Account",
        "amount": 5600.00,
        "reporting_entity": "Vanguard",
        "report_date": "2023-06-30",
        "source": "Massachusetts State Treasurer"
    },
    {
        "id": 11,
        "first_name": "Christopher",
        "last_name": "Johnson",
        "address": "852 Poplar Ct",
        "city": "Portland",
        "state": "OR",
        "zip": "97201",
        "property_type": "Vendor Check",
        "amount": 325.00,
        "reporting_entity": "Nike Inc",
        "report_date": "2022-10-25",
        "source": "Oregon State Treasury - unclaimed.oregon.gov"
    },
    {
        "id": 12,
        "first_name": "Sarah",
        "last_name": "Anderson",
        "address": "963 Hickory Ln",
        "city": "Atlanta",
        "state": "GA",
        "zip": "30301",
        "property_type": "Court Settlement",
        "amount": 950.00,
        "reporting_entity": "Fulton County Court",
        "report_date": "2023-01-05",
        "source": "Georgia Department of Revenue"
    },
    {
        "id": 13,
        "first_name": "Matthew",
        "last_name": "Brown",
        "address": "159 Walnut Ave",
        "city": "Las Vegas",
        "state": "NV",
        "zip": "89101",
        "property_type": "Casino Winnings",
        "amount": 1500.00,
        "reporting_entity": "MGM Grand",
        "report_date": "2023-07-20",
        "source": "Nevada State Treasurer - nevadatreasurer.gov"
    },
    {
        "id": 14,
        "first_name": "Elizabeth",
        "last_name": "Davis",
        "address": "357 Chestnut Dr",
        "city": "Philadelphia",
        "state": "PA",
        "zip": "19101",
        "property_type": "Inheritance",
        "amount": 3200.00,
        "reporting_entity": "Philadelphia Estate Attorney",
        "report_date": "2022-07-14",
        "source": "Pennsylvania Treasury - patreasury.gov"
    },
    {
        "id": 15,
        "first_name": "James",
        "last_name": "Martinez",
        "address": "486 Sycamore Rd",
        "city": "San Diego",
        "state": "CA",
        "zip": "92101",
        "property_type": "Security Deposit",
        "amount": 1800.00,
        "reporting_entity": "Coastal Properties LLC",
        "report_date": "2023-02-10",
        "source": "California State Controller - SCO.ca.gov"
    }
]


@app.route('/api/search', methods=['POST'])
def search_properties():
    """
    Search unclaimed properties based on user criteria
    Accepts: first_name, last_name, city, state, min_amount, max_amount
    """
    try:
        data = request.get_json()

        # Extract search parameters
        first_name = data.get('first_name', '').strip().lower()
        last_name = data.get('last_name', '').strip().lower()
        city = data.get('city', '').strip().lower()
        state = data.get('state', '').strip().upper()
        min_amount = data.get('min_amount')
        max_amount = data.get('max_amount')

        # Filter results
        results = UNCLAIMED_PROPERTY_DATA.copy()

        # Apply filters
        if first_name:
            results = [r for r in results if first_name in r['first_name'].lower()]

        if last_name:
            results = [r for r in results if last_name in r['last_name'].lower()]

        if city:
            results = [r for r in results if city in r['city'].lower()]

        if state and state != 'ALL':
            results = [r for r in results if r['state'] == state]

        if min_amount is not None:
            try:
                min_val = float(min_amount)
                results = [r for r in results if r['amount'] >= min_val]
            except (ValueError, TypeError):
                pass

        if max_amount is not None:
            try:
                max_val = float(max_amount)
                results = [r for r in results if r['amount'] <= max_val]
            except (ValueError, TypeError):
                pass

        return jsonify({
            'success': True,
            'count': len(results),
            'results': results
        }), 200

    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@app.route('/api/states', methods=['GET'])
def get_states():
    """
    Get list of all US states
    """
    states = [
        {"code": "AL", "name": "Alabama"},
        {"code": "AK", "name": "Alaska"},
        {"code": "AZ", "name": "Arizona"},
        {"code": "AR", "name": "Arkansas"},
        {"code": "CA", "name": "California"},
        {"code": "CO", "name": "Colorado"},
        {"code": "CT", "name": "Connecticut"},
        {"code": "DE", "name": "Delaware"},
        {"code": "FL", "name": "Florida"},
        {"code": "GA", "name": "Georgia"},
        {"code": "HI", "name": "Hawaii"},
        {"code": "ID", "name": "Idaho"},
        {"code": "IL", "name": "Illinois"},
        {"code": "IN", "name": "Indiana"},
        {"code": "IA", "name": "Iowa"},
        {"code": "KS", "name": "Kansas"},
        {"code": "KY", "name": "Kentucky"},
        {"code": "LA", "name": "Louisiana"},
        {"code": "ME", "name": "Maine"},
        {"code": "MD", "name": "Maryland"},
        {"code": "MA", "name": "Massachusetts"},
        {"code": "MI", "name": "Michigan"},
        {"code": "MN", "name": "Minnesota"},
        {"code": "MS", "name": "Mississippi"},
        {"code": "MO", "name": "Missouri"},
        {"code": "MT", "name": "Montana"},
        {"code": "NE", "name": "Nebraska"},
        {"code": "NV", "name": "Nevada"},
        {"code": "NH", "name": "New Hampshire"},
        {"code": "NJ", "name": "New Jersey"},
        {"code": "NM", "name": "New Mexico"},
        {"code": "NY", "name": "New York"},
        {"code": "NC", "name": "North Carolina"},
        {"code": "ND", "name": "North Dakota"},
        {"code": "OH", "name": "Ohio"},
        {"code": "OK", "name": "Oklahoma"},
        {"code": "OR", "name": "Oregon"},
        {"code": "PA", "name": "Pennsylvania"},
        {"code": "RI", "name": "Rhode Island"},
        {"code": "SC", "name": "South Carolina"},
        {"code": "SD", "name": "South Dakota"},
        {"code": "TN", "name": "Tennessee"},
        {"code": "TX", "name": "Texas"},
        {"code": "UT", "name": "Utah"},
        {"code": "VT", "name": "Vermont"},
        {"code": "VA", "name": "Virginia"},
        {"code": "WA", "name": "Washington"},
        {"code": "WV", "name": "West Virginia"},
        {"code": "WI", "name": "Wisconsin"},
        {"code": "WY", "name": "Wyoming"}
    ]
    return jsonify(states), 200


@app.route('/api/stats', methods=['GET'])
def get_stats():
    """
    Get statistics about the database
    """
    total_properties = len(UNCLAIMED_PROPERTY_DATA)
    total_value = sum(p['amount'] for p in UNCLAIMED_PROPERTY_DATA)
    states_covered = len(set(p['state'] for p in UNCLAIMED_PROPERTY_DATA))

    return jsonify({
        'total_properties': total_properties,
        'total_value': round(total_value, 2),
        'states_covered': states_covered
    }), 200


@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat()
    }), 200


if __name__ == '__main__':
    app.run(debug=True, port=5000)
