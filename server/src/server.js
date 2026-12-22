
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

const contactRoutes = require('./routes/contactRoutes');

// Load environment variables
dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

// Middleware
app.use(cors({
  origin: CLIENT_URL.split(',').map(url => url.trim())
}));

app.use(express.json());

// Health check API
app.get('/api/health', (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;

  res.json({
    status: 'ok',
    server: 'running',
    database: dbConnected ? 'connected' : 'disconnected'
  });
});

// Contact routes
app.use('/api', contactRoutes);

// 404 route
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);
// Start server
async function startServer() {

  try {
    if (MONGO_URI) {
      await mongoose.connect(MONGO_URI);
      console.log('MongoDB connected successfully.');
    } else {
      console.log('MONGO_URI is missing in .env');
    }

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });

  } catch (error) {
    console.log('MongoDB connection failed:', error.message);
  }
}

startServer();
