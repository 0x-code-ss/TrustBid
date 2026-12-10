const hre = require("hardhat");

/**
 * Deploy AssetNFT, AuctionHouse, and DisputeDAO
 * and export addresses/ABIs to frontend/src/abis/
 */
async function main() {
  const [deployer, juror1, juror2, juror3] = await hre.ethers.getSigners();
  console.log("Deploying TrustBid contracts with:", deployer.address);

  const AssetNFT = await hre.ethers.getContractFactory("AssetNFT");
  const assetNFT = await AssetNFT.deploy();
  await assetNFT.waitForDeployment();
  console.log("AssetNFT deployed to:", await assetNFT.getAddress());

  const AuctionHouse = await hre.ethers.getContractFactory("AuctionHouse");
  const auctionHouse = await AuctionHouse.deploy();
  await auctionHouse.waitForDeployment();
  console.log("AuctionHouse deployed to:", await auctionHouse.getAddress());

  const jurors = [
    juror1?.address || deployer.address,
    juror2?.address || deployer.address,
    juror3?.address || deployer.address,
  ];
  const DisputeDAO = await hre.ethers.getContractFactory("DisputeDAO");
  const disputeDAO = await DisputeDAO.deploy(jurors);
  await disputeDAO.waitForDeployment();
  console.log("DisputeDAO deployed to:", await disputeDAO.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
