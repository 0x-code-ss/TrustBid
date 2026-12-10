const express = require("express");
const cors = require("cors");
require("dotenv").config();

const ipfsRoutes = require("./routes/ipfsRoutes");
const auctionRoutes = require("./routes/auctionRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get("/api/v1/health", (req, res) => {
  res.json({ status: "ok", service: "trustbid-backend" });
});

app.use("/api/v1/ipfs", ipfsRoutes);
app.use("/api/v1/auctions", auctionRoutes);

app.listen(PORT, () => {
  console.log(`TrustBid backend running on port ${PORT}`);
});
