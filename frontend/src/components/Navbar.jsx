import { Link } from "react-router-dom";
import { useWeb3 } from "../context/Web3Context";

/**
 * Navbar + MetaMask Connect
 */
export default function Navbar() {
  const { account, connectWallet } = useWeb3();

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 24px",
        background: "#0f172a",
        borderBottom: "1px solid #24324d",
      }}
    >
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link to="/" style={{ color: "#38bdf8", fontWeight: 800, textDecoration: "none", fontSize: "1.15rem" }}>
          TrustBid
        </Link>
        <Link to="/" style={{ color: "#e2e8f0", textDecoration: "none" }}>Explore</Link>
        <Link to="/create" style={{ color: "#e2e8f0", textDecoration: "none" }}>Create Auction</Link>
        <Link to="/my-bids" style={{ color: "#e2e8f0", textDecoration: "none" }}>My Bids</Link>
        <Link to="/disputes" style={{ color: "#e2e8f0", textDecoration: "none" }}>Dispute DAO</Link>
      </div>
      <button className="btn-primary" onClick={connectWallet}>
        {account ? `${account.slice(0, 6)}...${account.slice(-4)}` : "Connect MetaMask"}
      </button>
    </header>
  );
}
