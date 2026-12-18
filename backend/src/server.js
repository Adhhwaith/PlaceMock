require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const { getDBStatus } = require('./config/db');
const apiRoutes = require('./routes/apiRoutes');

const app = express();

// Middleware
app.use(cors({
  origin: '*', // Allow frontend Vite client
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB Atlas or local instance
connectDB();

// API Health Check
app.get('/api/health', (req, res) => {
  const dbStatus = getDBStatus();
  res.json({
    status: 'healthy',
    service: 'Smart Placement Training & Mock Interview System API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    allowedRoles: ['STUDENT', 'FACULTY', 'PLACEMENT_OFFICER'],
    database: dbStatus,
  });
});

// Mount Routes
app.use('/api', apiRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(` SMART PLACEMENT & MOCK INTERVIEW SYSTEM (API SERVER)`);
  console.log(` Server running on: http://localhost:${PORT}`);
  console.log(` API Health Check: http://localhost:${PORT}/api/health`);
  console.log(` Tech Stack: Node.js, Express.js, MongoDB Atlas / Mongoose`);
  console.log(` 3 Strict Roles: STUDENT | FACULTY | PLACEMENT_OFFICER`);
  console.log(`====================================================`);
});

module.exports = app;
