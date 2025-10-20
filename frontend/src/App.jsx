import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProjectList from './components/ProjectList';
import KanbanBoard from './components/KanbanBoard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <h1>Task Management System</h1>
        </header>
        <Routes>
          <Route path="/" element={<ProjectList />} />
          <Route path="/project/:projectId" element={<KanbanBoard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App
