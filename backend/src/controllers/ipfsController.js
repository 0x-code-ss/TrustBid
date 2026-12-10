const { pinFileToIPFS, pinJSONToIPFS } = require("../utils/pinata");

/**
 * * Upload image, certificate, and inspectionReport to Pinata,
 * then pin standard ERC-721 metadata JSON and return metadataCID.
 */
async function uploadAssetBundle(req, res) {
  try {
    // Pending: // 1. Validate req.body (name, description) and req.files (allowed image/PDF mime types)
    // 2. Call pinFileToIPFS for image, certificate, inspectionReport
    // 3. Build metadata JSON: { name, description, image, certificate, inspectionReport }
    // 4. Call pinJSONToIPFS(metadata) and return { status: "success", metadataCID, metadataURI }
    return res.status(501).json({
      status: "todo",
      message: "Not implemented yet",
    });
  } catch (error) {
    console.error("IPFS upload error:", error);
    return res.status(500).json({ status: "error", message: error.message });
  }
}

module.exports = { uploadAssetBundle };
