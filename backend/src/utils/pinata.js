const axios = require("axios");
const FormData = require("form-data");

/**
 * Pinata IPFS helpers
 */
async function pinFileToIPFS(buffer, fileName) {
  // Pending: POST multipart form-data to https://api.pinata.cloud/pinning/pinFileToIPFS
  // using Authorization: Bearer ${process.env.PINATA_JWT} and return IpfsHash (CID)
  throw new Error("Pending: Implement pinFileToIPFS");
}

async function pinJSONToIPFS(jsonBody) {
  // Pending: POST JSON to https://api.pinata.cloud/pinning/pinJSONToIPFS
  // using Authorization: Bearer ${process.env.PINATA_JWT} and return IpfsHash (CID)
  throw new Error("Pending: Implement pinJSONToIPFS");
}

module.exports = { pinFileToIPFS, pinJSONToIPFS };
