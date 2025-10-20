# Task Management System with AI Assistant

A full-stack MERN application that provides project and task management with an AI-powered assistant using Google's Gemini AI.

## Features

- **Project Management**: Create, read, update, and delete projects
- **Kanban Board**: Visual task management with drag-and-drop functionality
- **Task Organization**: Organize tasks into columns (To Do, In Progress, Done)
- **AI Assistant**:
  - Summarize all tasks in a project
  - Ask questions about tasks and get AI-powered responses
  - Context-aware assistance powered by Gemini AI
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Changes persist across sessions with MongoDB

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **Gemini 2.0** - Google's latest Generative AI API (@google/genai package)

### Frontend
- **React.js** - UI library
- **React Router** - Navigation
- **@dnd-kit** - Drag and drop functionality
- **Axios** - HTTP client
- **Vite** - Build tool

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas account)
- Gemini API Key (Get it from [Google AI Studio](https://makersuite.google.com/app/apikey))

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd "task management- gemini AI"
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

Edit the `.env` file with your configuration:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/task-management
GEMINI_API_KEY=your_gemini_api_key_here
```

**Getting Gemini API Key:**
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and paste it in your `.env` file

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from root)
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

Edit the `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. MongoDB Setup

**Option A: Local MongoDB**
- Install MongoDB Community Edition from [mongodb.com](https://www.mongodb.com/try/download/community)
- Start MongoDB service:
  ```bash
  # Windows
  net start MongoDB

  # macOS/Linux
  sudo systemctl start mongod
  ```

**Option B: MongoDB Atlas (Cloud)**
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string and update `MONGODB_URI` in backend `.env`
4. Format: `mongodb+srv://<username>:<password>@cluster.mongodb.net/task-management`

## Running the Application

### Start Backend Server

```bash
cd backend
npm run dev
```

The backend will run on `http://localhost:5000`

### Start Frontend Development Server

Open a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage Guide

### Creating a Project

1. Navigate to the home page
2. Click "New Project"
3. Enter project name and description
4. Click "Create Project"

### Managing Tasks

1. Click on a project to open its Kanban board
2. Click "+ Add Task" in any column
3. Fill in task details and click "Create Task"
4. Drag and drop tasks between columns to update status
5. Click edit (✏️) or delete (🗑️) icons on tasks

### Using AI Assistant

1. Open a project's Kanban board
2. Click "Show AI Assistant"
3. Click "Summarize Project" to get an AI-generated summary of all tasks
4. Type questions about your tasks and get AI-powered responses
5. Examples:
   - "What tasks are in progress?"
   - "How many tasks are done?"
   - "What should I prioritize?"

## API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks
- `GET /api/tasks/project/:projectId` - Get tasks by project
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `PUT /api/tasks/bulk/update` - Bulk update tasks
- `DELETE /api/tasks/:id` - Delete task

### AI
- `POST /api/ai/summarize/:projectId` - Summarize project tasks
- `POST /api/ai/ask/:taskId` - Ask about specific task
- `POST /api/ai/chat/:projectId` - Chat about project

## Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm run dev  # Uses Vite HMR
```

### Building for Production

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
```

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/task-management
GEMINI_API_KEY=your_gemini_api_key_here
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```
