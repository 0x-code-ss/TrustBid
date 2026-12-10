/**
 * CountdownTimer component
 */
export default function CountdownTimer({ label = "Remaining" }) {
  // Pending: Accept Unix deadline prop and tick every second to format HH:MM:SS
  return <span style={{ color: "#94a3b8", fontSize: "0.85rem" }}>{label}</span>;
}
