# Quick Setup Guide

## Prerequisites
- Node.js v16+ installed
- MongoDB installed and running (or MongoDB Atlas account)
- Gemini API Key from [Google AI Studio](https://makersuite.google.com/app/apikey)

## Quick Start (5 minutes)

### 1. Install Dependencies
```bash
# Install all dependencies
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure Environment Variables

**Backend (.env)**
```bash
cd backend
# Edit .env file with your values:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/task-management
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

**Frontend (.env)**
```bash
cd frontend
# Edit .env file:
VITE_API_URL=http://localhost:5000/api
```

### 3. Start MongoDB
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod

# Or use MongoDB Atlas (cloud) - update MONGODB_URI in backend/.env
```

### 4. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 5. Access the Application
- Open browser: http://localhost:5173
- Backend API: http://localhost:5000/api

## Troubleshooting

### Can't connect to MongoDB
- Verify MongoDB is running: `mongosh` (should connect)
- Or use MongoDB Atlas with connection string

### Gemini API not working
- Verify API key is correct (no spaces)
- Check you have API access at https://makersuite.google.com

### Port already in use
- Change PORT in backend/.env
- Update VITE_API_URL in frontend/.env

## What to Test
1. Create a new project
2. Add tasks to different columns
3. Drag and drop tasks between columns
4. Edit and delete tasks
5. Click "Show AI Assistant"
6. Click "Summarize Project"
7. Ask questions like "What tasks are in progress?"

## Next Steps
See detailed documentation in README.md
