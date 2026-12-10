const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AssetNFT", function () {
  it("Mints an AssetNFT with IPFS metadataURI", async function () {
    const [seller] = await ethers.getSigners();
    const AssetNFT = await ethers.getContractFactory("AssetNFT");
    const nft = await AssetNFT.deploy();
    await nft.waitForDeployment();

    await expect(nft.mintAsset(seller.address, "ipfs://QmExampleCID"))
      .to.emit(nft, "AssetMinted")
      .withArgs(1, seller.address, "ipfs://QmExampleCID");

    expect(await nft.ownerOf(1)).to.equal(seller.address);
    expect(await nft.tokenURI(1)).to.equal("ipfs://QmExampleCID");
  });
});
