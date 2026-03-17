import { useState, useEffect, useRef } from "react";
import { SCENARIOS, FAQ_RESPONSES } from "./ariaConstants";
import TypingIndicator from "./TypingIndicator";
import CapturedDataPanel from "./CapturedDataPanel";

export default function ARIALive() {
  const [activeScenario, setActiveScenario] = useState("hospitality");
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [capturedData, setCapturedData] = useState<Record<string, string>>({});
  const [callActive, setCallActive] = useState(false);
  const [callEnded, setCallEnded] = useState(false);
  const [tokenCount, setTokenCount] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scenario = SCENARIOS[activeScenario];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const startCall = async () => {
    setCallActive(true);
    setCallEnded(false);
    setMessages([]);
    setCapturedData({});
    setTokenCount(0);
    setLoading(true);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: scenario.systemPrompt,
          messages: [{ role: "user", content: "Hello" }],
        }),
      });
      const data = await response.json();
      const ariaText = data.content?.[0]?.text || "Hello! How can I assist you today?";
      setTokenCount(t => t + (data.usage?.output_tokens || 0));
      setMessages([{ role: "aria", text: ariaText }]);
    } catch {
      setMessages([{ role: "aria", text: `Hello! Thank you for calling ${scenario.business}. How can I assist you today?` }]);
    }
    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const endCall = () => {
    setCallEnded(true);
    setCallActive(false);
  };

  const extractData = (text: string): Record<string, string> => {
    const updates: Record<string, string> = {};
    const patterns = [
      { key: "name", regex: /(?:name is|I have your name as|caller is)\s+([A-Z][a-zA-Z\s]+?)(?:\.|,|\n|$)/i },
      { key: "date_of_birth", regex: /(?:date of birth|born on|DOB)[:\s]+([A-Za-z0-9\s,]+?)(?:\.|,|\n|$)/i },
      { key: "check_in", regex: /(?:check(?:ing)?[- ]in|arrival)[:\s]+([A-Za-z0-9\s,]+?)(?:\.|,|\n|$)/i },
      { key: "check_out", regex: /(?:check(?:ing)?[- ]out|departure)[:\s]+([A-Za-z0-9\s,]+?)(?:\.|,|\n|$)/i },
      { key: "room_type", regex: /(?:King|Double Queen|Suite)\s+room/i },
      { key: "insurance", regex: /(?:insurance(?:\s+provider)?(?:\s+is)?)[:\s]+([A-Za-z\s]+?)(?:\.|,|\n|$)/i },
      { key: "appointment", regex: /(?:appointment|booked)[:\s]+(?:for\s+)?([A-Za-z0-9\s,]+?)(?:\.|,|\n|$)/i },
    ];
    patterns.forEach(({ key, regex }) => {
      const match = text.match(regex);
      if (match) updates[key] = match[1]?.trim() || match[0]?.trim();
    });
    return updates;
  };

  const sendMessage = async () => {
    if (!input.trim() || loading || callEnded) return;
    const userText = input.trim();
    setInput("");

    const newMessages = [...messages, { role: "user", text: userText }];
    setMessages(newMessages);
    setLoading(true);

    const apiMessages = newMessages.map(m => ({
      role: m.role === "aria" ? "assistant" : "user",
      content: m.text,
    }));

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: scenario.systemPrompt,
          messages: apiMessages,
        }),
      });
      const data = await response.json();
      const ariaText = data.content?.[0]?.text || "I'm sorry, I didn't catch that. Could you repeat?";
      setTokenCount(t => t + (data.usage?.output_tokens || 0));

      const extracted = extractData(ariaText);
      if (Object.keys(extracted).length > 0) {
        setCapturedData(prev => ({ ...prev, ...extracted }));
      }

      const isEnding = /thank you for calling|have a wonderful day|goodbye|see you soon/i.test(ariaText);
      setMessages(prev => [...prev, { role: "aria", text: ariaText }]);

      if (isEnding) {
        setTimeout(() => {
          setCallEnded(true);
          setCallActive(false);
        }, 2000);
      }
    } catch {
      setMessages(prev => [...prev, { role: "aria", text: "I apologise, I encountered a brief issue. Could you repeat that?" }]);
    }
    setLoading(false);
  };

  const resetCall = () => {
    setCallActive(false);
    setCallEnded(false);
    setMessages([]);
    setCapturedData({});
    setTokenCount(0);
    setInput("");
  };

  return (
    <div style={{
      height: "100%",
      background: "#080A0F",
      color: "#fff",
      fontFamily: "'DM Sans', sans-serif",
      display: "flex",
      flexDirection: "column",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Space+Mono:wght@400;700&display=swap');
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes glow { 0%,100%{opacity:0.6} 50%{opacity:1} }
        @keyframes ripple { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(2.5);opacity:0} }
        .aria-input::placeholder{color:rgba(255,255,255,0.2)}
        .aria-btn:active{transform:scale(0.97)}
      `}</style>

      {/* Ambient background */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", borderRadius: "inherit" }}>
        <div style={{
          position: "absolute", top: "-20%", right: "-15%",
          width: "60%", height: "60%", borderRadius: "50%",
          background: `radial-gradient(circle, ${scenario.color}10 0%, transparent 65%)`,
          transition: "background 0.8s ease",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }} />
      </div>

      {/* Header */}
      <div style={{
        position: "relative", zIndex: 10,
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "0 20px",
        height: "56px",
        display: "flex", alignItems: "center", gap: "12px",
        background: "rgba(8,10,15,0.85)",
        backdropFilter: "blur(16px)",
        flexShrink: 0,
      }}>
        <div style={{
          width: "30px", height: "30px", borderRadius: "8px",
          background: `linear-gradient(135deg, ${scenario.color}, ${scenario.color}55)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "13px", transition: "background 0.5s", flexShrink: 0,
        }}>🎙</div>

        <div>
          <div style={{ fontWeight: 800, fontSize: "13px", letterSpacing: "0.02em", lineHeight: 1.2 }}>ARIA</div>
          <div style={{
            fontSize: "9px", color: "rgba(255,255,255,0.35)",
            letterSpacing: "0.1em", fontFamily: "'Space Mono', monospace",
          }}>LIVE LLM · BISMARCK TECHNOLOGIES</div>
        </div>

        {/* Scenario tabs */}
        <div style={{
          display: "flex", gap: "3px", marginLeft: "12px",
          background: "rgba(255,255,255,0.04)",
          borderRadius: "10px", padding: "3px",
          border: "1px solid rgba(255,255,255,0.07)",
          overflowX: "auto",
        }}>
          {Object.entries(SCENARIOS).map(([id, sc]) => (
            <button key={id} className="aria-btn"
              onClick={() => { if (!callActive) { setActiveScenario(id); resetCall(); } }}
              style={{
                background: activeScenario === id ? `${sc.color}22` : "transparent",
                border: `1px solid ${activeScenario === id ? sc.color + "44" : "transparent"}`,
                borderRadius: "7px", padding: "4px 10px",
                color: activeScenario === id ? sc.color : "rgba(255,255,255,0.35)",
                fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "11px",
                cursor: callActive ? "not-allowed" : "pointer",
                transition: "all 0.2s", whiteSpace: "nowrap",
              }}>
              {sc.icon} {sc.label}
            </button>
          ))}
        </div>

        {/* Status */}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "10px" }}>
          {tokenCount > 0 && (
            <div style={{
              fontSize: "10px", color: "rgba(255,255,255,0.3)",
              fontFamily: "'Space Mono', monospace",
            }}>{tokenCount} tokens</div>
          )}
          <div style={{
            display: "flex", alignItems: "center", gap: "6px",
            fontSize: "11px", fontWeight: 600,
            color: callActive ? scenario.color : callEnded ? "#888" : "rgba(255,255,255,0.3)",
          }}>
            <div style={{
              width: "7px", height: "7px", borderRadius: "50%",
              background: callActive ? scenario.color : callEnded ? "#555" : "rgba(255,255,255,0.2)",
              animation: callActive ? "glow 1.5s infinite" : "none",
              position: "relative",
            }}>
              {callActive && (
                <div style={{
                  position: "absolute", inset: "-3px", borderRadius: "50%",
                  border: `1px solid ${scenario.color}`,
                  animation: "ripple 1.5s infinite",
                }} />
              )}
            </div>
            {callActive ? "LIVE" : callEnded ? "ENDED" : "IDLE"}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div style={{
        flex: 1, display: "grid",
        gridTemplateColumns: "1fr 260px",
        minHeight: 0,
        position: "relative", zIndex: 5,
      }}>

        {/* Chat area */}
        <div style={{ display: "flex", flexDirection: "column", borderRight: "1px solid rgba(255,255,255,0.05)" }}>

          {/* Call info bar */}
          <div style={{
            padding: "10px 20px",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            display: "flex", alignItems: "center", gap: "10px",
            background: `linear-gradient(135deg, ${scenario.color}08, transparent)`,
            transition: "background 0.5s",
            flexShrink: 0,
          }}>
            <div style={{ fontSize: "18px" }}>{scenario.icon}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "12px" }}>{scenario.business}</div>
              <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)" }}>
                {scenario.label} · AI Receptionist
              </div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: "8px" }}>
              {!callActive && !callEnded && (
                <button className="aria-btn" onClick={startCall} style={{
                  background: scenario.color,
                  border: "none", borderRadius: "10px",
                  padding: "7px 18px", cursor: "pointer",
                  color: "#000", fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 800, fontSize: "11px", letterSpacing: "0.05em",
                  display: "flex", alignItems: "center", gap: "6px",
                  transition: "opacity 0.2s",
                }}>
                  <span>▶</span> START CALL
                </button>
              )}
              {callActive && (
                <button className="aria-btn" onClick={endCall} style={{
                  background: "#E05C5C22",
                  border: "1px solid #E05C5C55",
                  borderRadius: "10px", padding: "7px 18px",
                  cursor: "pointer", color: "#E05C5C",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700, fontSize: "11px", letterSpacing: "0.05em",
                  transition: "opacity 0.2s",
                }}>
                  ■ END CALL
                </button>
              )}
              {callEnded && (
                <button className="aria-btn" onClick={resetCall} style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "10px", padding: "7px 18px",
                  cursor: "pointer", color: "rgba(255,255,255,0.7)",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700, fontSize: "11px", letterSpacing: "0.05em",
                }}>
                  ↺ NEW CALL
                </button>
              )}
            </div>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1, overflowY: "auto",
            padding: "20px",
            display: "flex", flexDirection: "column", gap: "12px",
          }}>
            {!callActive && !callEnded && messages.length === 0 && (
              <div style={{
                flex: 1, display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                gap: "14px", opacity: 0.4,
              }}>
                <div style={{ fontSize: "44px" }}>{scenario.icon}</div>
                <div style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "11px", letterSpacing: "0.1em",
                  color: "rgba(255,255,255,0.5)", textAlign: "center",
                }}>
                  PRESS START CALL TO BEGIN<br />
                  <span style={{ fontSize: "10px", opacity: 0.6 }}>ARIA IS READY · {scenario.business.toUpperCase()}</span>
                </div>
              </div>
            )}

            {messages.map((msg, i) => (
              <div key={i} style={{
                display: "flex",
                justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                animation: "fadeUp 0.3s ease",
              }}>
                {msg.role === "aria" && (
                  <div style={{
                    width: "26px", height: "26px", borderRadius: "50%",
                    background: `radial-gradient(circle at 40% 35%, ${scenario.color}88, ${scenario.color}22)`,
                    border: `1px solid ${scenario.color}44`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "11px", flexShrink: 0, marginRight: "8px", marginTop: "2px",
                  }}>🎙</div>
                )}
                <div style={{
                  maxWidth: "70%",
                  padding: "10px 14px",
                  borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                  background: msg.role === "user"
                    ? `linear-gradient(135deg, ${scenario.color}dd, ${scenario.color}99)`
                    : "rgba(255,255,255,0.06)",
                  border: msg.role === "aria" ? "1px solid rgba(255,255,255,0.08)" : "none",
                  fontSize: "13px", lineHeight: "1.65",
                  color: msg.role === "user" ? "#fff" : "rgba(255,255,255,0.88)",
                  fontFamily: "'DM Sans', sans-serif",
                }}>
                  {msg.role === "aria" && (
                    <div style={{
                      fontSize: "9px", fontWeight: 800, letterSpacing: "0.12em",
                      color: scenario.color, marginBottom: "4px",
                      fontFamily: "'Space Mono', monospace",
                    }}>ARIA</div>
                  )}
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{
                  width: "26px", height: "26px", borderRadius: "50%",
                  background: `radial-gradient(circle at 40% 35%, ${scenario.color}88, ${scenario.color}22)`,
                  border: `1px solid ${scenario.color}44`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "11px", flexShrink: 0,
                }}>🎙</div>
                <TypingIndicator color={scenario.color} />
              </div>
            )}

            {callEnded && messages.length > 0 && (
              <div style={{ textAlign: "center", padding: "14px", animation: "fadeUp 0.4s ease" }}>
                <div style={{
                  display: "inline-block",
                  padding: "7px 18px",
                  borderRadius: "20px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  fontSize: "10px",
                  color: "rgba(255,255,255,0.35)",
                  fontFamily: "'Space Mono', monospace",
                  letterSpacing: "0.08em",
                }}>— CALL ENDED —</div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={{
            padding: "14px 20px",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            background: "rgba(8,10,15,0.6)",
            backdropFilter: "blur(8px)",
            flexShrink: 0,
          }}>
            <div style={{ display: "flex", gap: "8px", alignItems: "flex-end" }}>
              <input
                ref={inputRef}
                className="aria-input"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage()}
                placeholder={
                  !callActive ? "Start a call to begin..." :
                  callEnded ? "Call has ended." :
                  "Type your response as the caller..."
                }
                disabled={!callActive || callEnded}
                style={{
                  flex: 1,
                  background: callActive ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.02)",
                  border: `1px solid ${callActive ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.05)"}`,
                  borderRadius: "10px", padding: "10px 14px",
                  color: "#fff", fontFamily: "'DM Sans', sans-serif",
                  fontSize: "13px", outline: "none",
                  transition: "all 0.2s",
                }}
              />
              <button
                className="aria-btn"
                onClick={sendMessage}
                disabled={!callActive || callEnded || !input.trim() || loading}
                style={{
                  background: callActive && input.trim() ? scenario.color : "rgba(255,255,255,0.06)",
                  border: "none", borderRadius: "10px",
                  padding: "10px 16px", cursor: callActive && input.trim() ? "pointer" : "not-allowed",
                  color: callActive && input.trim() ? "#000" : "rgba(255,255,255,0.2)",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 800, fontSize: "11px", letterSpacing: "0.04em",
                  transition: "all 0.2s", whiteSpace: "nowrap",
                }}>
                SEND ↵
              </button>
            </div>
            <div style={{
              marginTop: "6px", fontSize: "9px",
              color: "rgba(255,255,255,0.2)",
              fontFamily: "'Space Mono', monospace",
              letterSpacing: "0.05em",
            }}>
              POWERED BY CLAUDE SONNET · ANTHROPIC API · BISMARCK TECHNOLOGIES
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div style={{
          padding: "16px 14px",
          overflowY: "auto",
          display: "flex", flexDirection: "column", gap: "14px",
        }}>
          {/* Captured data */}
          <div>
            <div style={{
              fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em",
              color: "rgba(255,255,255,0.25)", marginBottom: "8px",
              fontFamily: "'Space Mono', monospace",
            }}>INTAKE DATA</div>
            <CapturedDataPanel data={capturedData} scenario={scenario} />
            {Object.keys(capturedData).length === 0 && (
              <div style={{
                padding: "12px 14px",
                borderRadius: "10px",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.05)",
                fontSize: "11px",
                color: "rgba(255,255,255,0.25)",
                fontFamily: "'DM Sans', sans-serif",
                lineHeight: "1.5",
              }}>
                Caller data will appear here as ARIA captures it during the call.
              </div>
            )}
          </div>

          {/* Call stats */}
          <div>
            <div style={{
              fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em",
              color: "rgba(255,255,255,0.25)", marginBottom: "8px",
              fontFamily: "'Space Mono', monospace",
            }}>CALL STATS</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
              {[
                { label: "Turns", value: Math.floor(messages.length / 2) },
                { label: "Tokens", value: tokenCount },
                { label: "Model", value: "Sonnet" },
                { label: "Status", value: callActive ? "LIVE" : callEnded ? "DONE" : "IDLE" },
              ].map(stat => (
                <div key={stat.label} style={{
                  padding: "10px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "8px", textAlign: "center",
                }}>
                  <div style={{
                    fontSize: "14px", fontWeight: 800,
                    color: stat.label === "Status" && callActive ? scenario.color : "#fff",
                    fontFamily: "'Space Mono', monospace",
                  }}>{stat.value}</div>
                  <div style={{
                    fontSize: "9px", color: "rgba(255,255,255,0.3)",
                    letterSpacing: "0.08em", marginTop: "2px",
                    fontFamily: "'Space Mono', monospace",
                  }}>{stat.label.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Scenario info */}
          <div>
            <div style={{
              fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em",
              color: "rgba(255,255,255,0.25)", marginBottom: "8px",
              fontFamily: "'Space Mono', monospace",
            }}>ACTIVE SCENARIO</div>
            <div style={{
              padding: "12px 14px",
              background: `${scenario.color}0a`,
              border: `1px solid ${scenario.color}28`,
              borderRadius: "10px",
            }}>
              <div style={{ fontSize: "16px", marginBottom: "5px" }}>{scenario.icon}</div>
              <div style={{ fontWeight: 700, fontSize: "12px", marginBottom: "3px" }}>{scenario.label}</div>
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.45)", lineHeight: "1.5" }}>
                {scenario.business}
              </div>
              <div style={{
                marginTop: "8px", fontSize: "10px",
                color: scenario.color, fontFamily: "'Space Mono', monospace",
                letterSpacing: "0.06em",
              }}>LIVE LLM RESPONSES</div>
            </div>
          </div>

          {/* FAQ quick ref */}
          <div>
            <div style={{
              fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em",
              color: "rgba(255,255,255,0.25)", marginBottom: "8px",
              fontFamily: "'Space Mono', monospace",
            }}>FAQ REFERENCE</div>
            {Object.entries(FAQ_RESPONSES).map(([key, val]) => (
              <div key={key} style={{
                marginBottom: "5px",
                padding: "9px 10px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "7px",
              }}>
                <div style={{ fontSize: "9px", fontWeight: 700, color: scenario.color, marginBottom: "2px", textTransform: "uppercase", letterSpacing: "0.06em" }}>{key}</div>
                <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", lineHeight: "1.4" }}>{val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
