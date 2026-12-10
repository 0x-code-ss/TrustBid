const express = require("express");
const router = express.Router();

// Placeholder routes for off-chain auction metadata cache
router.get("/", (req, res) => {
  res.json({ auctions: [], message: "Placeholder — wire to on-chain events or indexer" });
});

router.get("/:id", (req, res) => {
  res.json({ auctionId: req.params.id, status: "placeholder" });
});

module.exports = router;
