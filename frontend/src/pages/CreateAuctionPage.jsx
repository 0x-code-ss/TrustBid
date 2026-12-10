/**
 * Create Auction + Pinata IPFS Upload + Mint AssetNFT + Approve + createAuction()
 */
export default function CreateAuctionPage() {
  return (
    <div className="panel">
      <h1 style={{ marginTop: 0 }}>Create Trustless Auction</h1>
      <p style={{ color: "#94a3b8" }}>
        Pending: Upload photos/certificates to Pinata (/api/v1/ipfs/upload), mint AssetNFT, approve AuctionHouse, and call createAuction().
      </p>
    </div>
  );
}
