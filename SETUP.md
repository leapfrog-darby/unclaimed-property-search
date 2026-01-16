# Quick Setup Guide

## GitHub Repository Setup

Since the project is already initialized with git, follow these steps to push to GitHub:

### Option 1: Using GitHub Website

1. Go to [github.com](https://github.com) and log in
2. Click the "+" icon in the top right, then "New repository"
3. Name it: `unclaimed-property-search`
4. **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"
6. Copy the repository URL (should be: `https://github.com/YOUR_USERNAME/unclaimed-property-search.git`)
7. Run these commands in the project directory:

```bash
cd "/Users/darbywestfall/Documents/Documents - Darby's MacBook Pro/Darby/Darby Career/AI Projects/unclaimed-property-search"
git remote add origin https://github.com/YOUR_USERNAME/unclaimed-property-search.git
git branch -M main
git push -u origin main
```

### Option 2: Using GitHub CLI (if installed)

```bash
cd "/Users/darbywestfall/Documents/Documents - Darby's MacBook Pro/Darby/Darby Career/AI Projects/unclaimed-property-search"
gh repo create unclaimed-property-search --public --source=. --remote=origin --push
```

## Running the Application

### Terminal 1 - Backend
```bash
cd "/Users/darbywestfall/Documents/Documents - Darby's MacBook Pro/Darby/Darby Career/AI Projects/unclaimed-property-search/backend"
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

Backend will run on: `http://localhost:5000`

### Terminal 2 - Frontend
```bash
cd "/Users/darbywestfall/Documents/Documents - Darby's MacBook Pro/Darby/Darby Career/AI Projects/unclaimed-property-search/frontend"
npm install
npm start
```

Frontend will run on: `http://localhost:3000`

## Testing the Application

1. Open your browser to `http://localhost:3000`
2. Try searching for:
   - Last Name: "Smith" (will find 2 results)
   - Last Name: "Johnson", City: "Los Angeles" (will find 1 result)
   - Last Name: "Brown", Min Amount: 500 (will find results over $500)
3. Click column headers to sort
4. Use the filter box to search within results

## Troubleshooting

### Backend Issues
- **Port 5000 already in use**: Kill the process using port 5000 or change the port in `backend/app.py`
- **Module not found**: Make sure you activated the virtual environment and ran `pip install -r requirements.txt`

### Frontend Issues
- **npm install fails**: Try deleting `node_modules` and `package-lock.json`, then run `npm install` again
- **Port 3000 already in use**: The app will prompt you to use another port (usually 3001)
- **CORS errors**: Make sure the backend is running on port 5000

## Next Steps

1. Push to GitHub (see instructions above)
2. Customize the sample data in `backend/app.py`
3. Add more state data sources
4. Consider deploying to:
   - **Frontend**: Vercel, Netlify, or GitHub Pages
   - **Backend**: Heroku, Railway, or AWS
