const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("DisputeDAO", function () {
  it("Initializes eligible jurors", async function () {
    const [, j1, j2, j3] = await ethers.getSigners();
    const DisputeDAO = await ethers.getContractFactory("DisputeDAO");
    const dao = await DisputeDAO.deploy([j1.address, j2.address, j3.address]);
    await dao.waitForDeployment();

    expect(await dao.isJuror(j1.address)).to.equal(true);
    expect(await dao.isJuror(j2.address)).to.equal(true);
    expect(await dao.isJuror(j3.address)).to.equal(true);
  });

  // Pending: Add tests for openDispute, castVote, non-juror revert, and resolveDispute
});
