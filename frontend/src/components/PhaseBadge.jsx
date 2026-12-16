/**
 * PhaseBadge component
 */
const STYLES = {
  COMMIT: {
    bg: "light-dark(rgba(56,189,248,0.18), var(--tint))",
    color: "light-dark(#075985, var(--accent))",
  },
  REVEAL: { bg: "rgba(245,158,11,0.18)", color: "light-dark(#854000, #fbbf24)" },
  ENDED: { bg: "rgba(148,163,184,0.18)", color: "light-dark(#334155, #cbd5e1)" },
  SETTLED: { bg: "rgba(16,185,129,0.18)", color: "light-dark(#065f46, #34d399)" },
  DISPUTED: { bg: "rgba(239,68,68,0.18)", color: "light-dark(#991b1b, #ff9292)" },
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
