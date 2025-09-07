Smart Tourist Safety - Blockchain Backend
This repository contains the Node.js backend for the Smart Tourist Safety project. It serves as the crucial link between the user-facing application (frontend/mobile app) and the TouristID smart contract deployed on the Sepolia test network.

The backend is responsible for securely managing tourist registrations, verifying tourist IDs, and handling all blockchain interactions.

Table of Contents
Project Structure

Prerequisites

Setup Instructions

Environment Variables

Running the Server

API Endpoints

Project Structure
The project follows a standard Model-View-Controller (MVC) like structure for separation of concerns:

/config: Contains configuration files, including the smart contract ABI.

/controllers: Holds the business logic for handling API requests.

/routes: Defines the API endpoints and connects them to controller functions.

/services: Manages the direct communication with the blockchain via Ethers.js.

server.js: The main entry point for the Express server.

.env: A file for storing secret keys and environment variables (this file is not on GitHub).

.env.example: A template for the required environment variables.

.gitignore: Specifies files and folders to be ignored by Git.

README.md: This documentation file.

Prerequisites
Node.js (version 18.x or higher is recommended)

npm (usually comes with Node.js)

A code editor like VS Code

Setup Instructions
Clone the Repository:

git clone <repository-url>
cd <repository-folder>

Install Dependencies:
This command will install all the necessary libraries listed in package.json.

npm install

Create Your Environment File:
Create a copy of the .env.example template file and rename it to .env. This is where you will store your secret keys.

# On Windows (in cmd)
copy .env.example .env

# On Mac/Linux
cp .env.example .env

Environment Variables
Before you can run the server, you must fill in the .env file with the correct values. Please contact Abhinav Ansh to get the secure values for the three variables listed below.

DO NOT COMMIT THE .env FILE TO GITHUB.

Variable 1: OWNER_PRIVATE_KEY
This is the secret private key of the wallet that deployed the smart contract. It is required to sign transactions like registering a new tourist.

How to get it: The contract owner must get this from their MetaMask wallet by going to Account details -> Show private key.

Format: It must be a 64-character hexadecimal string, and you must add the 0x prefix.

Example: OWNER_PRIVATE_KEY=0x4902ada399e0e6fc36177dd5a151b6f9f39c22848d372667234784b06f0da606

Variable 2: SEPOLIA_RPC_URL
This is the gateway URL for our backend to communicate with the Sepolia blockchain.

How to get it: Create a free account on a node provider service like Alchemy or Infura. Create a new app for the "Ethereum Sepolia" network and copy the HTTPS URL.

Example: SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/your-api-key-here

Variable 3: CONTRACT_ADDRESS
This is the public address of our deployed TouristID smart contract on the Sepolia network.

How to get it: The contract owner can copy this from the "Deployed Contracts" section in Remix after deployment.

Example: CONTRACT_ADDRESS=0x1Bd0f52Bb46ee6F92A66329DeF060ef8a613B879

Running the Server
Once you have installed the dependencies and filled in your .env file, you can start the server.

Open a terminal in the project's root directory.

Run the start command:

node server.js

Check for success: You should see the following message in your terminal, which means the server is running and connected to the blockchain.

Server running on port 3000

API Endpoints
You can test the following endpoints using a tool like Postman or the Thunder Client extension in VS Code.

1. Register a New Tourist
URL: http://localhost:3000/api/tourist/register

Method: POST

Body: raw (JSON)

Description: Creates a new digital ID for a tourist on the blockchain. The aadhar number sent in the body will be hashed by the backend before being sent to the smart contract.

Example Request Body:

{
    "name": "Priya Singh",
    "aadhar": "123456789012",
    "tripId": "SIH-PATNA-002",
    "validFrom": 1757875800,
    "validTo": 1758480600
}

Success Response (201 Created):

{
    "message": "Tourist registered successfully on the blockchain.",
    "touristId": "2"
}

2. Get Tourist Details & Verification Status
URL: http://localhost:3000/api/tourist/verify/:id (e.g., /verify/1)

Method: GET

Description: Retrieves a tourist's details from the blockchain and returns their current verification status (Upcoming, Valid, Expired, or Invalid).

Success Response (200 OK):

{
    "status": "VALID",
    "details": {
        "id": "1",
        "name": "Test Tourist",
        "tripId": "SIH-TEST-001",
        "validFrom": "2025-09-07T11:00:00.000Z",
        "validTo": "2025-09-14T11:00:00.000Z",
        "exists": true
    }
}
