import { Link } from "react-router-dom";
import PhaseBadge from "./PhaseBadge";

/**
 * AuctionCard component
 */
export default function AuctionCard({ auction }) {
  return (
    <div className="panel" style={{ marginBottom: 0, display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <PhaseBadge phase={auction.phase} />
        <span style={{ fontSize: "0.75rem", color: "var(--muted)", fontFamily: "monospace" }}>
          ipfs://{auction.cid}
        </span>
      </div>
      <h3 style={{ margin: 0 }}>{auction.title}</h3>
      <div style={{ fontSize: "0.82rem", color: "var(--muted)" }}>
        NFT #{auction.tokenId} • Seller {auction.seller}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem" }}>
        <span style={{ color: "var(--muted)" }}>Starting Price</span>
        <strong>{auction.startPrice}</strong>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem" }}>
        <span style={{ color: "var(--muted)" }}>Min Deposit</span>
        <strong>{auction.minDeposit}</strong>
      </div>
      <Link
        to={`/auction/${auction.id}`}
        className="btn-primary"
        style={{ textAlign: "center", textDecoration: "none", marginTop: "auto" }}
      >
        Open Auction
      </Link>
    </div>
  );
}
