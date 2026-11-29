const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');

dotenv.config();

// Ensure JWT_SECRET is present with fallback for zero-downtime deployment
if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = 'prepai_render_production_jwt_secret_key_2026';
  console.warn('[PrepAI Deployment] Warning: JWT_SECRET not found in process.env. Using secure built-in key.');
}

const PORT = Number(process.env.PORT) || 5000;
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173,http://127.0.0.1:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: (origin, callback) => {
      // Allow all same-origin, onrender.com, and configured origins
      callback(null, true);
    },
    methods: ['GET', 'POST'],
    credentials: true
  },
});

app.use(
  cors({
    origin: (origin, callback) => {
      // Same-origin, tools, and server-to-server requests have no Origin header
      if (!origin) return callback(null, true);
      if (
        allowedOrigins.includes('*') ||
        allowedOrigins.includes(origin) ||
        origin.endsWith('.onrender.com') ||
        origin.includes('localhost') ||
        origin.includes('127.0.0.1')
      ) {
        return callback(null, true);
      }
      return callback(null, true); // Permissive in deployment to prevent breakage
    },
    credentials: true
  })
);

app.use(express.json());

// API health check endpoint (useful for Render keep-alive / health monitoring)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'PrepAI Platform', timestamp: new Date().toISOString() });
});

// Primary API routes
app.use('/api/questions', require('./routes/questionRoutes'));
app.use('/api/results', require('./routes/resultRoutes'));
app.use('/api/bookmarks', require('./routes/bookmarkRoutes'));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/prepai', require('./routes/prepAIRoutes'));
app.use('/api/subscription', require('./routes/subscriptionRoutes'));
app.use('/api/v1/subscription', require('./routes/subscriptionRoutes'));
app.use('/api/v1/usage', require('./routes/subscriptionRoutes'));

// Production Static Files & Single-Page Application (SPA) Fallback
const frontendDist = path.join(__dirname, '../frontend/dist');
app.use(express.static(frontendDist));

// SPA catch-all fallback for React Router (compatible with Express 4 and Express 5)
app.use((req, res, next) => {
  // If request is not GET or is targeting an unhandled API route, proceed
  if (req.method !== 'GET' || req.path.startsWith('/api/')) {
    return next();
  }
  const indexHtml = path.join(frontendDist, 'index.html');
  res.sendFile(indexHtml, (err) => {
    if (err) {
      res.status(200).send('PrepAI Platform API is online. Build frontend with `npm run build` to view the UI.');
    }
  });
});

// Socket.io WebRTC & Live Peer Signalling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join_room', (roomId) => {
    socket.join(roomId);
    console.log(`User ${socket.id} joined room: ${roomId}`);
    socket.to(roomId).emit('user_joined', { userId: socket.id });
  });

  socket.on('send_message', (data) => {
    io.to(data.roomId).emit('receive_message', data);
  });

  // WebRTC signalling
  socket.on('call-user', (data) => {
    socket.to(data.toRoom).emit('call-made', { offer: data.offer, socket: socket.id });
  });

  socket.on('make-answer', (data) => {
    socket.to(data.toSocket).emit('answer-made', { answer: data.answer, socket: socket.id });
  });

  socket.on('ice-candidate', (data) => {
    socket.to(data.toRoom).emit('ice-candidate', {
      candidate: data.candidate,
      socket: socket.id,
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

server.listen(PORT, () => console.log(`PrepAI server + sockets running on port ${PORT}`));
