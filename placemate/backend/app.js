const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const authRoutes = require('./routes/authRoutes');
const placementRoutes = require('./routes/placementRoutes');

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'PlaceMate API' });
});

app.use('/api/auth', authRoutes);
app.use('/api', placementRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'API route not found' });
});

app.use((error, req, res, next) => {
  console.error(error);
  if (error.name === 'ValidationError') {
    return res.status(400).json({ message: 'Validation failed', errors: error.errors });
  }
  if (error.code === 11000) {
    return res.status(409).json({ message: 'A record with this value already exists' });
  }
  res.status(error.status || 500).json({ message: error.message || 'Internal server error' });
});

module.exports = app;
