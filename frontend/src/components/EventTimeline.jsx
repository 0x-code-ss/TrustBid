/**
 * Auditable On-Chain Event History Timeline
 */
export default function EventTimeline({ events = [] }) {
  return (
    <div className="panel">
      <h3 style={{ marginTop: 0 }}>Auditable On-Chain Event History</h3>
      {events.length === 0 ? (
        <p>
          Pending: Query AuctionCreated, BidCommitted, BidRevealed, and Settlement events.
        </p>
      ) : (
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          {events.map((ev, idx) => (
            <li key={idx} style={{ marginBottom: 6, fontSize: "0.86rem" }}>
              <strong>{ev.name}</strong> — {ev.summary}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
