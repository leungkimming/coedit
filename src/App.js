import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [connected, setConnected] = useState(false);
  const [activeUsers, setActiveUsers] = useState(1);
  const socketRef = useRef(null);
  const isLocalChange = useRef(false);

  useEffect(() => {
    // Connect to Socket.IO server
    // In production (Azure), this will connect to the same server
    // In development, you can change this to http://localhost:3000
    const socket = io(window.location.origin);
    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('Connected to server');
      setConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from server');
      setConnected(false);
    });

    // Receive text updates from server
    socket.on('textUpdate', (newText) => {
      setText(newText);
    });

    // Cleanup on component unmount
    return () => {
      socket.disconnect();
    };
  }, []);

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setText(newText);
    isLocalChange.current = true;
    
    // Send update to server
    if (socketRef.current) {
      socketRef.current.emit('textChange', newText);
    }
  };

  const handleClear = () => {
    // Send clear request to server
    if (socketRef.current) {
      socketRef.current.emit('clearText');
    }
  };

  return (
    <div className="App">
      <header className="header">
        <h1>📝 Co-Edit</h1>
        <div className="status">
          <span className={`status-indicator ${connected ? 'connected' : 'disconnected'}`}>
            {connected ? '🟢 Connected' : '🔴 Disconnected'}
          </span>
        </div>
      </header>
      
      <div className="container">
        <div className="toolbar">
          <button 
            className="clear-button" 
            onClick={handleClear}
            disabled={!connected}
          >
            🗑️ Clear All Text
          </button>
          <div className="info">
            Real-time collaborative text editor • All connected users see the same text
          </div>
        </div>

        <textarea
          className="editor"
          value={text}
          onChange={handleTextChange}
          placeholder="Start typing... All connected browsers will see your text in real-time."
          disabled={!connected}
        />

        <div className="footer">
          <p>💡 Tip: Open this page in multiple browser tabs or devices to see real-time collaboration</p>
        </div>
      </div>
    </div>
  );
}

export default App;
