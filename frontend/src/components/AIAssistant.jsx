import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { summarizeProject, chatAboutProject } from '../api/ai';
import './AIAssistant.css';

function AIAssistant({ projectId, tasks }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSummarize = async () => {
    setLoading(true);
    try {
      const response = await summarizeProject(projectId);
      setMessages([
        ...messages,
        { type: 'user', text: 'Summarize all tasks in this project' },
        { type: 'ai', text: response.summary },
      ]);
    } catch (error) {
      console.error('Error:', error);
      setMessages([
        ...messages,
        { type: 'error', text: 'Failed to generate summary. Please check your API key.' },
      ]);
    }
    setLoading(false);
  };

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages([...messages, { type: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const response = await chatAboutProject(projectId, userMessage);
      setMessages((prev) => [...prev, { type: 'ai', text: response.answer }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages((prev) => [
        ...prev,
        { type: 'error', text: 'Failed to get response. Please check your API key.' },
      ]);
    }
    setLoading(false);
  };

  return (
    <div className="ai-assistant">
      <div className="ai-header">
        <h3>AI Assistant</h3>
        <button className="btn-summarize" onClick={handleSummarize} disabled={loading || tasks.length === 0}>
          Summarize Project
        </button>
      </div>

      <div className="ai-messages">
        {messages.length === 0 ? (
          <div className="ai-welcome">
            <p>Ask me anything about your project tasks!</p>
            <p>Try: "What tasks are in progress?" or click "Summarize Project"</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className={`message message-${msg.type}`}>
              <div className="message-content">
                {msg.type === 'ai' ? (
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                ) : (
                  msg.text
                )}
              </div>
            </div>
          ))
        )}
        {loading && (
          <div className="message message-ai">
            <div className="message-content typing">Thinking...</div>
          </div>
        )}
      </div>

      <form className="ai-input-form" onSubmit={handleAsk}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question about your tasks..."
          disabled={loading}
        />
        <button type="submit" disabled={loading || !input.trim()}>
          Send
        </button>
      </form>
    </div>
  );
}

export default AIAssistant;
