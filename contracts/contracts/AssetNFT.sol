// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title AssetNFT
 * @notice Digital representation / verifiable claim of an auctioned asset.
 *         For physical assets (e.g., watch, car), this NFT serves as a digital
 *         claim/receipt linked to IPFS records, not automatic legal title.
 *  */
contract AssetNFT is ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;

    event AssetMinted(uint256 indexed tokenId, address indexed owner, string metadataURI);

    constructor() ERC721("TrustBid Asset", "TBID") Ownable(msg.sender) {}

    function mintAsset(address to, string calldata metadataURI) external returns (uint256) {
        // Pending: Validate non-zero recipient and non-empty metadataURI
        require(to != address(0), "Invalid recipient");
        require(bytes(metadataURI).length > 0, "Empty metadataURI");
        uint256 tokenId = ++_nextTokenId;
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, metadataURI);
        emit AssetMinted(tokenId, to, metadataURI);
        return tokenId;
    }
}
