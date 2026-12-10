/**
 * PhaseBadge component
 */
const STYLES = {
  COMMIT: { bg: "rgba(56,189,248,0.18)", color: "#38bdf8" },
  REVEAL: { bg: "rgba(245,158,11,0.18)", color: "#fbbf24" },
  ENDED: { bg: "rgba(148,163,184,0.18)", color: "#cbd5e1" },
  SETTLED: { bg: "rgba(16,185,129,0.18)", color: "#34d399" },
  DISPUTED: { bg: "rgba(239,68,68,0.18)", color: "#f87171" },
};

export default function PhaseBadge({ phase = "COMMIT" }) {
  const s = STYLES[phase] || STYLES.COMMIT;
  return (
    <span
      style={{
        display: "inline-block",
        padding: "3px 9px",
        borderRadius: "999px",
        fontSize: "0.72rem",
        fontWeight: 700,
        background: s.bg,
        color: s.color,
      }}
    >
      {phase}
    </span>
  );
}
