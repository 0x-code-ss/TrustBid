import { useState } from "react";
import { useParams } from "react-router-dom";
import { ethers } from "ethers";
import { computeBidCommitment } from "../services/contractService";
import EventTimeline from "../components/EventTimeline";

const previewBidder = "0x70997970C51812dc3A010C7d01b50e0d17dc79C8";

function validateBid(value) {
  if (!value.trim()) return { error: "Enter your bid amount." };

  try {
    const wei = ethers.parseEther(value.trim());
    if (wei <= 0n) return { error: "Bid amount must be greater than zero." };
    if (wei > ethers.MaxUint256) return { error: "Bid amount is too large." };
    return { wei };
  } catch {
    return { error: "Enter a valid ETH amount with up to 18 decimal places." };
  }
}

function SealedBid() {
  const [bidEth, setBidEth] = useState("2.40");
  const [secret, setSecret] = useState("");
  const [visible, setVisible] = useState(false);
  const { wei, error } = validateBid(bidEth);
  const hash = !error && secret.trim()
    ? computeBidCommitment(wei, secret, previewBidder)
    : "";

  return (
    <div className="panel sealed-bid">
      <h2>Commit-Reveal Sealed Bid</h2>
      <div>
        <label htmlFor="bid-amount">Bid Amount (ETH)</label>
        <input
          id="bid-amount"
          inputMode="decimal"
          value={bidEth}
          onChange={(event) => setBidEth(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "bid-error" : undefined}
        />
        {error && <p id="bid-error" role="alert">{error}</p>}
      </div>
      <div>
        <label htmlFor="passphrase">Secret Passphrase</label>
        <div className="secret-field">
          <input
            id="passphrase"
            type={visible ? "text" : "password"}
            autoComplete="new-password"
            spellCheck={false}
            placeholder="Enter your passphrase"
            value={secret}
            onChange={(event) => setSecret(event.target.value)}
          />
          <button
            type="button"
            aria-controls="passphrase"
            aria-label={visible ? "Hide passphrase" : "Show passphrase"}
            onClick={() => setVisible(!visible)}
          >
            {visible ? "Hide" : "Show"}
          </button>
        </div>
      </div>
      <div>
        <label htmlFor="commitment-hash">Commitment Hash</label>
        <output id="commitment-hash" htmlFor="bid-amount passphrase">
          {hash || "—"}
        </output>
      </div>
      <button type="button" className="btn-primary" disabled={!hash}>Commit Sealed Bid</button>
    </div>
  );
}

export default function AuctionDetailPage() {
  const { id } = useParams();

  return (
    <div className="auction-detail">
      <div>
        <div className="panel">
          <h1>Auction #{id}</h1>
          <p>
            Pending: Render asset metadata, ERC-721 Token ID, and Pinata IPFS Document Verifier links.
          </p>
        </div>
        <EventTimeline />
      </div>
      <SealedBid key={id} />
    </div>
  );
}
