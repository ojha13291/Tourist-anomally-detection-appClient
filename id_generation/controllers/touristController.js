// controllers/touristController.js
// Handles the business logic for each API request.

const blockchainService = require('../services/blockchainService');
const crypto = require('crypto');

// Handles tourist registration
const registerTourist = async (req, res) => {
  try {
    const { name, aadharNumber, tripId, validFrom, validTo } = req.body;

    // --- Critical Backend Step: Hashing ---
    // The raw Aadhar number should NEVER be sent to the blockchain.
    const aadharHash = '0x' + crypto.createHash('sha256').update(aadharNumber).digest('hex');

    const result = await blockchainService.registerTourist(name, aadharHash, tripId, validFrom, validTo);
    res.status(201).json({ message: 'Tourist registered successfully', transactionHash: result.hash });
  } catch (error) {
    console.error('Registration Error:', error.message);
    res.status(500).json({ error: error.message });
  }
};

// Gets tourist details by ID
const getTouristDetails = async (req, res) => {
  try {
    const touristId = req.params.id;
    const details = await blockchainService.getTouristDetails(touristId);
    res.status(200).json(details);
  } catch (error) {
    console.error('Get Details Error:', error.message);
    res.status(500).json({ error: error.message });
  }
};

// Gets verification status by ID
const getVerificationStatus = async (req, res) => {
    try {
        const touristId = req.params.id;
        const status = await blockchainService.getVerificationStatus(touristId);
        res.status(200).json({ status });
    } catch (error) {
        console.error('Get Status Error:', error.message);
        res.status(500).json({ error: error.message });
    }
};

// Logs a verification attempt
const logVerificationAttempt = async (req, res) => {
    try {
        const { touristId } = req.body;
        const result = await blockchainService.logVerificationAttempt(touristId);
        res.status(200).json({ message: 'Verification logged', status: result.status, transactionHash: result.hash });
    } catch (error) {
        console.error('Log Verification Error:', error.message);
        res.status(500).json({ error: error.message });
    }
};


module.exports = {
  registerTourist,
  getTouristDetails,
  getVerificationStatus,
  logVerificationAttempt
};



