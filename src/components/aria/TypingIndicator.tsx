interface TypingIndicatorProps {
  color: string;
}

export default function TypingIndicator({ color }: TypingIndicatorProps) {
  return (
    <div style={{ display: "flex", gap: "5px", padding: "14px 16px", alignItems: "center" }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: "7px", height: "7px", borderRadius: "50%",
          background: color,
          animation: `bounce 1.2s ${i * 0.2}s infinite`,
          opacity: 0.8,
        }} />
      ))}
    </div>
  );
}
