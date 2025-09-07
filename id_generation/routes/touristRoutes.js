// routes/touristRoutes.js
// Defines the API endpoints for tourist-related actions.

const express = require('express');
const {
  registerTourist,
  getTouristDetails,
  getVerificationStatus,
  logVerificationAttempt
} = require('../controllers/touristController');

const router = express.Router();

// Endpoint to register a new tourist
// POST /api/tourist/register
router.post('/register', registerTourist);

// Endpoint to get details of a specific tourist
// GET /api/tourist/details/:id
router.get('/details/:id', getTouristDetails);

// Endpoint to get the verification status of a tourist
// GET /api/tourist/verify/:id
router.get('/verify/:id', getVerificationStatus);

// Endpoint to log a verification attempt for a tourist
// POST /api/tourist/log-verification
router.post('/log-verification', logVerificationAttempt);


module.exports = router;

