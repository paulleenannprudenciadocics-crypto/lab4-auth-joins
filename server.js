require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./config/db');

const authRoutes = require('./routes/authRoutes');      // Auth routes
const reportRoutes = require('./routes/reportRoutes');  // Report routes
const courseRoutes = require('./routes/courseRoutes');  // Course routes

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/auth', authRoutes); // <-- LOGIN route mounted here
app.use('/api', reportRoutes);
app.use('/api', courseRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
