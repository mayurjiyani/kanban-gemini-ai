import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { getProject } from '../api/projects';
import { getTasksByProject, createTask, updateTask, deleteTask, bulkUpdateTasks } from '../api/tasks';
import Column from './Column';
import TaskCard from './TaskCard';
import TaskModal from './TaskModal';
import AIAssistant from './AIAssistant';
import './KanbanBoard.css';

const COLUMNS = ['To Do', 'In Progress', 'Done'];

function KanbanBoard() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [showAI, setShowAI] = useState(false);
  const [loading, setLoading] = useState(true);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  useEffect(() => {
    fetchProjectData();
  }, [projectId]);

  const fetchProjectData = async () => {
    try {
      const [projectData, tasksData] = await Promise.all([
        getProject(projectId),
        getTasksByProject(projectId),
      ]);
      setProject(projectData);
      setTasks(tasksData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeTask = tasks.find((t) => t._id === active.id);
    const overColumn = over.id;

    if (!activeTask) return;

    // If dropped on a column
    if (COLUMNS.includes(overColumn)) {
      if (activeTask.status !== overColumn) {
        const updatedTask = { ...activeTask, status: overColumn };
        setTasks(tasks.map((t) => (t._id === activeTask._id ? updatedTask : t)));

        try {
          await updateTask(activeTask._id, { status: overColumn });
        } catch (error) {
          console.error('Error updating task:', error);
          fetchProjectData();
        }
      }
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      await createTask({ ...taskData, project: projectId });
      fetchProjectData();
    } catch (error) {
      console.error('Error creating task:', error);
    }
  };

  const handleUpdateTask = async (taskId, taskData) => {
    try {
      await updateTask(taskId, taskData);
      fetchProjectData();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(taskId);
        fetchProjectData();
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowTaskModal(true);
  };

  const handleCloseModal = () => {
    setShowTaskModal(false);
    setEditingTask(null);
  };

  const getTasksByStatus = (status) => {
    return tasks.filter((task) => task.status === status);
  };

  if (loading) {
    return <div className="loading">Loading project...</div>;
  }

  if (!project) {
    return <div className="error">Project not found</div>;
  }

  const activeTask = activeId ? tasks.find((t) => t._id === activeId) : null;

  return (
    <div className="kanban-board">
      <div className="board-header">
        <button className="btn-back" onClick={() => navigate('/')}>
          ← Back to Projects
        </button>
        <div className="board-title">
          <h2>{project.name}</h2>
          <p>{project.description}</p>
        </div>
        <button className="btn-ai" onClick={() => setShowAI(!showAI)}>
          {showAI ? 'Hide AI Assistant' : 'Show AI Assistant'}
        </button>
      </div>

      <div className="board-content">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="columns-container">
            {COLUMNS.map((columnId) => (
              <Column
                key={columnId}
                id={columnId}
                title={columnId}
                tasks={getTasksByStatus(columnId)}
                onAddTask={(status) => {
                  setEditingTask({ status });
                  setShowTaskModal(true);
                }}
                onEditTask={handleEditTask}
                onDeleteTask={handleDeleteTask}
              />
            ))}
          </div>

          <DragOverlay>
            {activeTask ? <TaskCard task={activeTask} isDragging /> : null}
          </DragOverlay>
        </DndContext>

        {showAI && <AIAssistant projectId={projectId} tasks={tasks} />}
      </div>

      {showTaskModal && (
        <TaskModal
          task={editingTask}
          onSave={(taskData) => {
            if (editingTask?._id) {
              handleUpdateTask(editingTask._id, taskData);
            } else {
              handleCreateTask({ ...taskData, status: editingTask?.status || 'To Do' });
            }
            handleCloseModal();
          }}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default KanbanBoard;
