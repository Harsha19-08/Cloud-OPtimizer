const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const http = require('http');
const socketIo = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(helmet());
app.use(compression());
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:3000",
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/cloud-optimizer', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/applications', require('./routes/applications'));
app.use('/api/metrics', require('./routes/metrics'));
app.use('/api/analysis', require('./routes/analysis'));
app.use('/api/optimizations', require('./routes/optimizations'));

// Socket.io for real-time updates
io.on('connection', (socket) => {
  console.log('🔌 New client connected:', socket.id);
  
  socket.on('join-application', (applicationId) => {
    socket.join(`app-${applicationId}`);
    console.log(`Client ${socket.id} joined application ${applicationId}`);
  });
  
  socket.on('disconnect', () => {
    console.log('🔌 Client disconnected:', socket.id);
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Dashboard: http://localhost:${PORT}`);
  console.log(`🔗 API Health: http://localhost:${PORT}/api/health`);
});

module.exports = { app, io }; // Backend update 6 
// Backend update 12 
// Backend update 18 
// Backend update 24 
// Backend update 30 
// Backend update 36 
// Backend update 42 
// Backend update 48 
// Backend update 54 
// Backend update 60 
// Backend update 66 
// Backend update 72 
// Backend update 78 
// Backend update 84 
// Backend update 90 
// Backend update 96 
// Backend update 102 
// Backend update 108 
// Backend update 114 
// Backend update 120 
// Backend update 126 
// Backend update 132 
// Backend update 6 
// Backend update 12 
// Backend update 18 
// Backend update 24 
// Backend update 30 
// Backend update 36 
// Backend update 42 
// Backend update 48 
// Backend update 54 
// Backend update 60 
// Backend update 66 
// Backend update 72 
// Backend update 78 
// Backend update 84 
// Backend update 90 
// Backend update 96 
// Backend update 102 
// Backend update 108 
// Backend update 114 
// Backend update 120 
// Backend update 126 
// Backend update 132 
// Backend update 138 
// Backend update 144 
// Backend update 150 
// Backend update 156 
// Backend update 162 
// Backend update 168 
// Backend update 174 
// Backend update 180 
// Backend update 186 
// Backend update 192 
// Backend update 198 
