const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Serve static files from the React app build folder
app.use(express.static(path.join(__dirname, 'build')));

// Store the current text content (in-memory, resets on server restart)
let currentText = '';

// Handle socket connections
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  // Send current text to newly connected client
  socket.emit('textUpdate', currentText);

  // Listen for text updates from clients
  socket.on('textChange', (newText) => {
    currentText = newText;
    // Broadcast to all other clients
    socket.broadcast.emit('textUpdate', newText);
  });

  // Listen for clear requests
  socket.on('clearText', () => {
    currentText = '';
    // Broadcast to all clients including sender
    io.emit('textUpdate', '');
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// All other GET requests return the React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

// Use PORT environment variable for Azure or default to 3000
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0'; // Listen on all network interfaces

server.listen(PORT, HOST, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Access locally: http://localhost:${PORT}`);
  console.log(`Access from network: http://<your-ip>:${PORT}`);
  
  // Display local IP addresses
  const os = require('os');
  const networkInterfaces = os.networkInterfaces();
  console.log('\nYour IP addresses:');
  Object.keys(networkInterfaces).forEach(interfaceName => {
    networkInterfaces[interfaceName].forEach(interface => {
      if (interface.family === 'IPv4' && !interface.internal) {
        console.log(`  - ${interface.address} (${interfaceName})`);
      }
    });
  });
});
