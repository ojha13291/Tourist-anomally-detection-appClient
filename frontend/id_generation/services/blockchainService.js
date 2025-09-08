// services/blockchainService.js
// Handles all direct interactions with the smart contract.

const { ethers } = require('ethers');
const contractABI = require('../config/contractABI.json');

// --- 1. INITIALIZE CONNECTION ---
// Get connection details from environment variables
const SEPOLIA_RPC_URL = process.env.SEPOLIA_RPC_URL;
const OWNER_PRIVATE_KEY = process.env.OWNER_PRIVATE_KEY;
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;

// Create a provider to connect to the Sepolia network
const provider = new ethers.JsonRpcProvider(SEPOLIA_RPC_URL);

// Create a wallet instance to sign transactions
const wallet = new ethers.Wallet(OWNER_PRIVATE_KEY, provider);

// Create the contract instance
const touristContract = new ethers.Contract(CONTRACT_ADDRESS, contractABI, wallet);

// An object to map status numbers to human-readable strings
const STATUS_MAP = {
    0: 'VALID',
    1: 'EXPIRED',
    2: 'UPCOMING',
    3: 'INVALID'
};


// --- 2. DEFINE SERVICE FUNCTIONS ---

/**
 * Calls the registerTourist function on the smart contract.
 * @returns {Promise<ethers.TransactionResponse>} The transaction response object.
 */
const registerTourist = async (name, aadharHash, tripId, validFrom, validTo) => {
    console.log('Sending transaction to register tourist...');
    const tx = await touristContract.registerTourist(name, aadharHash, tripId, validFrom, validTo);
    // Wait for the transaction to be mined and confirmed
    await tx.wait();
    console.log('Transaction confirmed:', tx.hash);
    return tx;
};

/**
 * Calls the getTouristDetails function on the smart contract.
 * @returns {Promise<object>} An object containing the tourist's details.
 */
const getTouristDetails = async (touristId) => {
    const details = await touristContract.getTouristDetails(touristId);
    // The contract returns an array-like object; we convert it to a clean JS object.
    return {
        id: Number(details.id),
        name: details.name,
        tripId: details.tripId,
        validFrom: Number(details.validFrom),
        validTo: Number(details.validTo),
        exists: details.exists
    };
};

/**
 * Calls the getVerificationStatus function on the smart contract.
 * @returns {Promise<string>} The verification status as a string (e.g., "VALID").
 */
const getVerificationStatus = async (touristId) => {
    const statusEnum = await touristContract.getVerificationStatus(touristId);
    return STATUS_MAP[Number(statusEnum)] || 'UNKNOWN';
};

/**
 * Calls the logVerificationAttempt function on the smart contract.
 * @returns {Promise<{status: string, hash: string}>} An object with the status and transaction hash.
 */
const logVerificationAttempt = async (touristId) => {
    const tx = await touristContract.logVerificationAttempt(touristId);
    const receipt = await tx.wait();

    // It's good practice to get the status from the transaction receipt's events if available,
    // but a simpler way is to just call the status function again.
    const currentStatus = await getVerificationStatus(touristId);

    return {
        status: currentStatus,
        hash: tx.hash
    };
};


module.exports = {
  registerTourist,
  getTouristDetails,
  getVerificationStatus,
  logVerificationAttempt,
};

