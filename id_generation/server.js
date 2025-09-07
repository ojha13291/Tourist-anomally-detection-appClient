// server.js
// Main entry point for the backend application.

// Load environment variables from the .env file
require('dotenv').config();

const express = require('express');
const touristRoutes = require('./routes/touristRoutes');

const app = express();

// Middleware to parse incoming JSON requests
app.use(express.json());

// Mount the tourist routes at the /api/tourist endpoint
app.use('/api/tourist', touristRoutes);

// Get the port from environment variables or default to 3000
const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});