const express = require("express");
const multer = require("multer");
const { uploadAssetBundle } = require("../controllers/ipfsController");

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

// Pin asset image, certificate, inspection report + ERC-721 metadata JSON
router.post(
  "/upload",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "certificate", maxCount: 1 },
    { name: "inspectionReport", maxCount: 1 },
  ]),
  uploadAssetBundle
);

module.exports = router;
