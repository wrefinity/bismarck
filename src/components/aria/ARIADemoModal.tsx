import { useEffect } from "react";
import ARIALive from "./ARIALive";

interface ARIADemoModalProps {
  onClose: () => void;
}

export default function ARIADemoModal({ onClose }: ARIADemoModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(8px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "24px",
        animation: "ariaModalIn 0.25s ease",
      }}
    >
      <style>{`
        @keyframes ariaModalIn {
          from { opacity: 0; transform: scale(0.97); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>

      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: "100%", maxWidth: "1100px",
          height: "min(90vh, 700px)",
          borderRadius: "18px",
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
          position: "relative",
          display: "flex", flexDirection: "column",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute", top: "14px", right: "16px", zIndex: 20,
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "8px", padding: "5px 10px",
            color: "rgba(255,255,255,0.6)", cursor: "pointer",
            fontSize: "12px", fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600, letterSpacing: "0.04em",
            transition: "all 0.2s",
          }}
          onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
          onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
        >
          ✕ CLOSE
        </button>

        <ARIALive />
      </div>
    </div>
  );
}
