import { ethers } from "ethers";

/**
 * Client-side commitment hash helper
 * Must match Solidity: keccak256(abi.encodePacked(bidAmount, secret, bidderAddress))
 */
export function computeBidCommitment(bidAmountWei, secret, bidderAddress) {
  return ethers.solidityPackedKeccak256(
    ["uint256", "string", "address"],
    [bidAmountWei, secret, bidderAddress]
  );
}
