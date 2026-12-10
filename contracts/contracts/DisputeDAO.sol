// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title DisputeDAO
 * @notice 3-5 Juror DAO Dispute Resolution Module for TrustBid.
 *  */
contract DisputeDAO is ReentrancyGuard {
    enum VoteChoice {
        NONE,
        REFUND_BUYER,
        RELEASE_SELLER,
        SPLIT_FIFTY_FIFTY
    }

    struct Dispute {
        uint256 auctionId;
        address buyer;
        address seller;
        uint256 escrowedAmount;
        string evidenceCID;
        uint256 votesForBuyer;
        uint256 votesForSeller;
        uint256 votesForSplit;
        uint256 deadline;
        bool resolved;
    }

    uint256 public nextDisputeId;
    mapping(address => bool) public isJuror;
    mapping(uint256 => Dispute) public disputes;
    mapping(uint256 => mapping(address => VoteChoice)) public jurorVotes;

    event DisputeOpened(uint256 indexed disputeId, uint256 indexed auctionId, address indexed buyer, string evidenceCID);
    event VoteCast(uint256 indexed disputeId, address indexed juror, VoteChoice choice);
    event DisputeResolved(uint256 indexed disputeId, VoteChoice outcome);

    constructor(address[] memory initialJurors) {
        for (uint256 i = 0; i < initialJurors.length; i++) {
            isJuror[initialJurors[i]] = true;
        }
    }

    function openDispute(
        uint256 auctionId,
        address seller,
        string calldata evidenceCID
    ) external payable returns (uint256) {
        // Pending: Store escrowed dispute, set deadline, emit DisputeOpened
        revert("Not implemented yet");
    }

    function castVote(uint256 disputeId, VoteChoice choice) external {
        // Pending: Require isJuror[msg.sender], active deadline, single vote, emit VoteCast
        revert("Not implemented yet");
    }

    function resolveDispute(uint256 disputeId) external nonReentrant {
        // Pending: Determine majority outcome, transfer escrowed ETH, emit DisputeResolved
        revert("Not implemented yet");
    }
}
