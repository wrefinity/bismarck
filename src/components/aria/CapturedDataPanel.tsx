interface Scenario {
  color: string;
}

interface CapturedDataPanelProps {
  data: Record<string, string>;
  scenario: Scenario;
}

export default function CapturedDataPanel({ data, scenario }: CapturedDataPanelProps) {
  if (Object.keys(data).length === 0) return null;
  return (
    <div style={{
      background: `${scenario.color}0d`,
      border: `1px solid ${scenario.color}33`,
      borderRadius: "12px",
      padding: "14px 16px",
      marginBottom: "12px",
    }}>
      <div style={{
        fontSize: "10px", fontWeight: 700, letterSpacing: "0.1em",
        color: scenario.color, marginBottom: "10px",
        fontFamily: "'Space Mono', monospace",
      }}>CAPTURED DATA</div>
      {Object.entries(data).map(([key, value]) => (
        <div key={key} style={{
          display: "flex", gap: "8px", marginBottom: "5px",
          fontSize: "12px", fontFamily: "'DM Sans', sans-serif",
        }}>
          <span style={{ color: "rgba(255,255,255,0.4)", minWidth: "120px", textTransform: "capitalize" }}>
            {key.replace(/_/g, " ")}:
          </span>
          <span style={{ color: "rgba(255,255,255,0.85)", fontWeight: 600 }}>{value}</span>
        </div>
      ))}
    </div>
  );
}
