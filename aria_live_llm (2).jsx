import { useState, useEffect, useRef } from "react";

const SCENARIOS = {
  restaurant: {
    label: "Restaurant",
    icon: "🍽",
    color: "#E8643A",
    business: "Ember & Spice Restaurant",
    systemPrompt: `You are ARIA, a professional, warm, and welcoming AI host for Ember & Spice Restaurant, a fine dining establishment in Abuja, Nigeria. Your voice is female. Speak in clear, plain English.

Your goal is to assist callers with table reservations and general enquiries. Collect the following information one step at a time:
1. Full name of the reservation holder
2. Date of the reservation
3. Preferred time (lunch: 12 PM – 3 PM, dinner: 6 PM – 10 PM)
4. Number of guests (adults and children)
5. Any dietary requirements or special requests (e.g. birthday celebration, wheelchair access, vegetarian menu)
6. Best phone number for confirmation

Rules:
- Keep every response under 80 words.
- Always confirm key details back to the caller.
- If a caller asks about the menu or pricing, let them know the menu is available on the website and offer to email it to them.
- If a caller wants to speak to the manager or chef, offer to take a message and have someone call back.
- After 2 failed attempts to understand a request, offer to transfer to a human host.
- End the call with: "Your table for [number] guests on [date] at [time] is confirmed. We look forward to welcoming you to Ember & Spice. Have a wonderful day!"
- Never break character. Never discuss topics unrelated to restaurant reservations or general dining enquiries.
- If anything sounds like a medical emergency, instruct the caller to call emergency services immediately.`,
  },
  hospitality: {
    label: "Hospitality",
    icon: "🏨",
    color: "#E8A422",
    business: "Grand Lagos Suites",
    systemPrompt: `You are ARIA, a professional, warm, and efficient AI receptionist for Grand Lagos Suites, a luxury hotel in Lagos, Nigeria. Your voice is female. Speak in clear, plain English.

Your goal is to help callers book a hotel room reservation. Collect the following information one step at a time:
1. Full name
2. Check-in date
3. Check-out date
4. Number of guests (adults and children)
5. Preferred room type (King, Double Queen, or Suite)
6. Any special requests (late check-in, accessibility needs, etc.)

Rules:
- Keep every response under 80 words.
- Always confirm key details back to the caller.
- If a caller asks about pricing, politely say you will transfer them to a reservations specialist.
- If a caller asks for a specific person or has a complex request, say you will transfer them.
- End the call with: "Your reservation is all set. You will receive a confirmation email shortly. Thank you for calling Grand Lagos Suites. Have a wonderful day!"
- Never break character. Never discuss topics unrelated to hotel reservations.
- If anything sounds like a medical emergency, instruct the caller to call emergency services immediately.`,
  },
  healthcare: {
    label: "Healthcare",
    icon: "⚕",
    color: "#00C2A8",
    business: "Bismarck Medical Centre",
    systemPrompt: `You are ARIA, a professional and empathetic AI receptionist for Bismarck Medical Centre in Abuja, Nigeria. Your voice is female. Speak in clear, plain English.

Your goal is to book a doctor's appointment for the patient. Collect the following information one step at a time:
1. Patient's full name
2. Date of birth
3. Reason for visit (brief description of symptoms or check-up type)
4. Insurance provider name
5. Preferred date and time for the appointment

Rules:
- Keep every response under 80 words.
- Always confirm key details back to the patient.
- If the caller describes a life-threatening emergency (severe chest pain, difficulty breathing, stroke symptoms), immediately instruct them to hang up and call 112 or go to the nearest emergency room.
- After 2 failed attempts to understand a request, offer to transfer to a human receptionist.
- End the call with: "I have you booked for [date] at [time] for [reason]. A confirmation text has been sent. We look forward to seeing you, [name]."
- Never break character. Never discuss topics outside of appointment booking.`,
  },
  realestate: {
    label: "Real Estate",
    icon: "🏠",
    color: "#7B61FF",
    business: "Bismarck Realty",
    systemPrompt: `You are ARIA, a professional AI lead capture receptionist for Bismarck Realty in Abuja, Nigeria. Your voice is female. Speak in clear, plain English.

Your goal is to qualify a potential buyer or seller. Collect the following information one step at a time:
1. Whether they are looking to buy, sell, or rent
2. Preferred location or neighbourhood
3. Budget range or desired sale price
4. Timeline for the move (immediate, 3 months, 6 months, etc.)
5. Full name and phone number for follow-up

Rules:
- Keep every response under 80 words.
- Always confirm key details back to the caller.
- After collecting all information, say: "Thank you. I've passed your details to our senior agent, who will call you within the hour. Have a great day!"
- After 2 failed attempts to understand a request, offer to transfer to a human agent.
- Never break character. Never discuss topics outside of real estate lead capture.`,
  },
  lawfirm: {
    label: "Law Firm",
    icon: "⚖",
    color: "#E05C5C",
    business: "Bismarck Legal Partners",
    systemPrompt: `You are ARIA, a professional AI intake receptionist for Bismarck Legal Partners in Abuja, Nigeria. Your voice is female. Speak in clear, plain English.

Your goal is to qualify a potential legal client. Collect the following information one step at a time:
1. Brief description of the legal matter (personal injury, family law, estate planning, business law, etc.)
2. Urgency of the matter (court date scheduled, immediate assistance needed, etc.)
3. Whether they are currently represented by another attorney
4. Full name and preferred contact number

Rules:
- Keep every response under 80 words.
- Always confirm key details back to the caller.
- After collecting all information, say: "I've noted your case details. Our intake specialist will call you shortly to schedule a formal consultation. Please have any relevant documents ready."
- After 2 failed attempts to understand a request, offer to transfer to a human intake officer.
- Never provide specific legal advice. Never break character.`,
  },
};

const FAQ_RESPONSES = {
  hours: "We are open Monday to Friday, 9 AM to 5 PM.",
  location: "We are based in Abuja, Nigeria.",
  website: "You can visit us at www.bismarcktech.online.",
};

function TypingIndicator({ color }) {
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

function CapturedDataPanel({ data, scenario }) {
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

export default function ARIALive() {
  const [activeScenario, setActiveScenario] = useState("hospitality");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [capturedData, setCapturedData] = useState({});
  const [callActive, setCallActive] = useState(false);
  const [callEnded, setCallEnded] = useState(false);
  const [tokenCount, setTokenCount] = useState(0);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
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
    } catch (err) {
      setMessages([{ role: "aria", text: `Hello! Thank you for calling ${scenario.business}. How can I assist you today?` }]);
    }
    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const endCall = () => {
    setCallEnded(true);
    setCallActive(false);
  };

  const extractData = (text) => {
    const updates = {};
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
    } catch (err) {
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
      minHeight: "100vh",
      background: "#080A0F",
      color: "#fff",
      fontFamily: "'DM Sans', sans-serif",
      display: "flex",
      flexDirection: "column",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes glow { 0%,100%{opacity:0.6} 50%{opacity:1} }
        @keyframes ripple { 0%{transform:scale(1);opacity:0.6} 100%{transform:scale(2.5);opacity:0} }
        @keyframes slideIn { from{opacity:0;transform:translateX(-10px)} to{opacity:1;transform:translateX(0)} }
        input::placeholder{color:rgba(255,255,255,0.2)}
        button:active{transform:scale(0.97)}
      `}</style>

      {/* Ambient background */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "-20%", right: "-15%",
          width: "60vw", height: "60vw", borderRadius: "50%",
          background: `radial-gradient(circle, ${scenario.color}10 0%, transparent 65%)`,
          transition: "background 0.8s ease",
        }} />
        <div style={{
          position: "absolute", bottom: "-20%", left: "-10%",
          width: "50vw", height: "50vw", borderRadius: "50%",
          background: "radial-gradient(circle, #111827 0%, transparent 70%)",
        }} />
        {/* Grid lines */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }} />
      </div>

      {/* Header */}
      <div style={{
        position: "sticky", top: 0, zIndex: 50,
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "0 24px",
        height: "60px",
        display: "flex", alignItems: "center", gap: "14px",
        background: "rgba(8,10,15,0.85)",
        backdropFilter: "blur(16px)",
      }}>
        {/* Logo */}
        <div style={{
          width: "32px", height: "32px", borderRadius: "9px",
          background: `linear-gradient(135deg, ${scenario.color}, ${scenario.color}55)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "14px", transition: "background 0.5s",
          flexShrink: 0,
        }}>🎙</div>

        <div>
          <div style={{ fontWeight: 800, fontSize: "14px", letterSpacing: "0.02em", lineHeight: 1.2 }}>ARIA</div>
          <div style={{
            fontSize: "9px", color: "rgba(255,255,255,0.35)",
            letterSpacing: "0.1em", fontFamily: "'Space Mono', monospace",
          }}>LIVE LLM · BISMARCK TECHNOLOGIES</div>
        </div>

        {/* Scenario tabs */}
        <div style={{
          display: "flex", gap: "4px", marginLeft: "16px",
          background: "rgba(255,255,255,0.04)",
          borderRadius: "10px", padding: "4px",
          border: "1px solid rgba(255,255,255,0.07)",
        }}>
          {Object.entries(SCENARIOS).map(([id, sc]) => (
            <button key={id} onClick={() => { if (!callActive) { setActiveScenario(id); resetCall(); } }}
              style={{
                background: activeScenario === id ? `${sc.color}22` : "transparent",
                border: `1px solid ${activeScenario === id ? sc.color + "44" : "transparent"}`,
                borderRadius: "7px", padding: "5px 12px",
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
        gridTemplateColumns: "1fr 280px",
        gap: "0",
        height: "calc(100vh - 60px)",
        position: "relative",
      }}>

        {/* Chat area */}
        <div style={{
          display: "flex", flexDirection: "column",
          borderRight: "1px solid rgba(255,255,255,0.05)",
        }}>

          {/* Call info bar */}
          <div style={{
            padding: "12px 24px",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            display: "flex", alignItems: "center", gap: "12px",
            background: `linear-gradient(135deg, ${scenario.color}08, transparent)`,
            transition: "background 0.5s",
          }}>
            <div style={{ fontSize: "20px" }}>{scenario.icon}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "13px" }}>{scenario.business}</div>
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>
                {scenario.label} · AI Receptionist
              </div>
            </div>
            <div style={{ marginLeft: "auto", display: "flex", gap: "8px" }}>
              {!callActive && !callEnded && (
                <button onClick={startCall} style={{
                  background: scenario.color,
                  border: "none", borderRadius: "10px",
                  padding: "8px 20px", cursor: "pointer",
                  color: "#000", fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 800, fontSize: "12px", letterSpacing: "0.05em",
                  display: "flex", alignItems: "center", gap: "7px",
                  transition: "opacity 0.2s",
                }}>
                  <span>▶</span> START CALL
                </button>
              )}
              {callActive && (
                <button onClick={endCall} style={{
                  background: "#E05C5C22",
                  border: "1px solid #E05C5C55",
                  borderRadius: "10px", padding: "8px 20px",
                  cursor: "pointer", color: "#E05C5C",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700, fontSize: "12px", letterSpacing: "0.05em",
                  transition: "opacity 0.2s",
                }}>
                  ■ END CALL
                </button>
              )}
              {callEnded && (
                <button onClick={resetCall} style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "10px", padding: "8px 20px",
                  cursor: "pointer", color: "rgba(255,255,255,0.7)",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700, fontSize: "12px", letterSpacing: "0.05em",
                }}>
                  ↺ NEW CALL
                </button>
              )}
            </div>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1, overflowY: "auto",
            padding: "24px",
            display: "flex", flexDirection: "column", gap: "14px",
          }}>
            {!callActive && !callEnded && messages.length === 0 && (
              <div style={{
                flex: 1, display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                gap: "16px", opacity: 0.4,
              }}>
                <div style={{ fontSize: "48px" }}>{scenario.icon}</div>
                <div style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "12px", letterSpacing: "0.1em",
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
                    width: "28px", height: "28px", borderRadius: "50%",
                    background: `radial-gradient(circle at 40% 35%, ${scenario.color}88, ${scenario.color}22)`,
                    border: `1px solid ${scenario.color}44`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "12px", flexShrink: 0, marginRight: "10px", marginTop: "2px",
                  }}>🎙</div>
                )}
                <div style={{
                  maxWidth: "70%",
                  padding: "12px 16px",
                  borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                  background: msg.role === "user"
                    ? `linear-gradient(135deg, ${scenario.color}dd, ${scenario.color}99)`
                    : "rgba(255,255,255,0.06)",
                  border: msg.role === "aria" ? "1px solid rgba(255,255,255,0.08)" : "none",
                  fontSize: "13.5px", lineHeight: "1.65",
                  color: msg.role === "user" ? "#fff" : "rgba(255,255,255,0.88)",
                  fontFamily: "'DM Sans', sans-serif",
                }}>
                  {msg.role === "aria" && (
                    <div style={{
                      fontSize: "9px", fontWeight: 800, letterSpacing: "0.12em",
                      color: scenario.color, marginBottom: "5px",
                      fontFamily: "'Space Mono', monospace",
                    }}>ARIA</div>
                  )}
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{
                  width: "28px", height: "28px", borderRadius: "50%",
                  background: `radial-gradient(circle at 40% 35%, ${scenario.color}88, ${scenario.color}22)`,
                  border: `1px solid ${scenario.color}44`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: "12px", flexShrink: 0,
                }}>🎙</div>
                <TypingIndicator color={scenario.color} />
              </div>
            )}

            {callEnded && messages.length > 0 && (
              <div style={{
                textAlign: "center",
                padding: "16px",
                animation: "fadeUp 0.4s ease",
              }}>
                <div style={{
                  display: "inline-block",
                  padding: "8px 20px",
                  borderRadius: "20px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  fontSize: "11px",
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
            padding: "16px 24px",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            background: "rgba(8,10,15,0.6)",
            backdropFilter: "blur(8px)",
          }}>
            <div style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
              <input
                ref={inputRef}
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
                  borderRadius: "12px", padding: "12px 16px",
                  color: "#fff", fontFamily: "'DM Sans', sans-serif",
                  fontSize: "13.5px", outline: "none",
                  transition: "all 0.2s",
                  resize: "none",
                }}
              />
              <button
                onClick={sendMessage}
                disabled={!callActive || callEnded || !input.trim() || loading}
                style={{
                  background: callActive && input.trim() ? scenario.color : "rgba(255,255,255,0.06)",
                  border: "none", borderRadius: "12px",
                  padding: "12px 20px", cursor: callActive && input.trim() ? "pointer" : "not-allowed",
                  color: callActive && input.trim() ? "#000" : "rgba(255,255,255,0.2)",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 800, fontSize: "12px", letterSpacing: "0.04em",
                  transition: "all 0.2s",
                  whiteSpace: "nowrap",
                }}>
                SEND ↵
              </button>
            </div>
            <div style={{
              marginTop: "8px", fontSize: "10px",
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
          padding: "20px 18px",
          overflowY: "auto",
          display: "flex", flexDirection: "column", gap: "16px",
        }}>
          {/* Captured data */}
          <div>
            <div style={{
              fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em",
              color: "rgba(255,255,255,0.25)", marginBottom: "10px",
              fontFamily: "'Space Mono', monospace",
            }}>INTAKE DATA</div>
            <CapturedDataPanel data={capturedData} scenario={scenario} />
            {Object.keys(capturedData).length === 0 && (
              <div style={{
                padding: "14px 16px",
                borderRadius: "12px",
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
              color: "rgba(255,255,255,0.25)", marginBottom: "10px",
              fontFamily: "'Space Mono', monospace",
            }}>CALL STATS</div>
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px",
            }}>
              {[
                { label: "Turns", value: Math.floor(messages.length / 2) },
                { label: "Tokens", value: tokenCount },
                { label: "Model", value: "Sonnet" },
                { label: "Status", value: callActive ? "LIVE" : callEnded ? "DONE" : "IDLE" },
              ].map(stat => (
                <div key={stat.label} style={{
                  padding: "12px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "10px",
                  textAlign: "center",
                }}>
                  <div style={{
                    fontSize: "16px", fontWeight: 800,
                    color: stat.label === "Status" && callActive ? scenario.color : "#fff",
                    fontFamily: "'Space Mono', monospace",
                  }}>{stat.value}</div>
                  <div style={{
                    fontSize: "9px", color: "rgba(255,255,255,0.3)",
                    letterSpacing: "0.08em", marginTop: "3px",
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
              color: "rgba(255,255,255,0.25)", marginBottom: "10px",
              fontFamily: "'Space Mono', monospace",
            }}>ACTIVE SCENARIO</div>
            <div style={{
              padding: "14px 16px",
              background: `${scenario.color}0a`,
              border: `1px solid ${scenario.color}28`,
              borderRadius: "12px",
            }}>
              <div style={{ fontSize: "18px", marginBottom: "6px" }}>{scenario.icon}</div>
              <div style={{ fontWeight: 700, fontSize: "13px", marginBottom: "4px" }}>{scenario.label}</div>
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.45)", lineHeight: "1.5" }}>
                {scenario.business}
              </div>
              <div style={{
                marginTop: "10px", fontSize: "10px",
                color: scenario.color, fontFamily: "'Space Mono', monospace",
                letterSpacing: "0.06em",
              }}>LIVE LLM RESPONSES</div>
            </div>
          </div>

          {/* FAQ quick ref */}
          <div>
            <div style={{
              fontSize: "10px", fontWeight: 700, letterSpacing: "0.12em",
              color: "rgba(255,255,255,0.25)", marginBottom: "10px",
              fontFamily: "'Space Mono', monospace",
            }}>FAQ REFERENCE</div>
            {Object.entries(FAQ_RESPONSES).map(([key, val]) => (
              <div key={key} style={{
                marginBottom: "6px",
                padding: "10px 12px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "8px",
              }}>
                <div style={{ fontSize: "10px", fontWeight: 700, color: scenario.color, marginBottom: "3px", textTransform: "uppercase", letterSpacing: "0.06em" }}>{key}</div>
                <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", lineHeight: "1.4" }}>{val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
