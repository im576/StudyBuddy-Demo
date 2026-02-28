import React, { useState, useRef, useEffect } from "react";
import * as Tone from "tone";

/* ═══════════════════════════════════════════════════
   CONSTANTS & DATA
   ═══════════════════════════════════════════════════ */
const C = {
    mint: "#00C9A7", mintDk: "#00A88A", coral: "#FF6B6B", purple: "#845EF7",
    yellow: "#FFD93D", orange: "#FF922B", blue: "#4DABF7", pink: "#F06595",
    bg: "#0F1129", bgCard: "#1A1D3A", bgLight: "#252850", text: "#FFFFFF",
    textDim: "#8B8FAE", success: "#22C55E", danger: "#EF4444"
};

const INITIAL_MESSAGES = [
    { id: 1, role: "user", text: "What's the difference between 'affect' and 'effect'?" },
    { id: 2, role: "buddy", text: "Great question! Generally, 'affect' is a verb meaning to influence something. For example: 'The weather will affect our plans.' \n\n'Effect' is usually a noun meaning the result or outcome. For example: 'The weather had a bad effect on our plans.'\n\nA good trick is RAVEN: Remember Affect is a Verb, Effect is a Noun!" }
];

/* ═══════════════════════════════════════════════════
   SOUND ENGINE
   ═══════════════════════════════════════════════════ */
const Sounds = {
    _ready: false,
    async init() { if (this._ready) return; try { await Tone.start(); this._ready = true; } catch (e) { } },
    click() { if (!this._ready) return; const s = new Tone.Synth({ oscillator: { type: "sine" }, envelope: { attack: 0.001, decay: 0.05, sustain: 0, release: 0.05 } }).toDestination(); s.triggerAttackRelease("A5", "32n", Tone.now(), 0.1); setTimeout(() => s.dispose(), 500); },
    receive() { if (!this._ready) return; const s = new Tone.Synth({ oscillator: { type: "sine" }, envelope: { attack: 0.01, decay: 0.1, sustain: 0, release: 0.1 } }).toDestination(); s.triggerAttackRelease("E5", "16n", Tone.now(), 0.1); s.triggerAttackRelease("G5", "16n", Tone.now() + 0.1, 0.1); setTimeout(() => s.dispose(), 500); },
};

/* ═══════════════════════════════════════════════════
   MASCOT ICON
   ═══════════════════════════════════════════════════ */
function BuddyMascotIcon({ size = 40 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 100 100">
            <defs><radialGradient id="bodyG" cx="50%" cy="40%" r="60%"><stop offset="0%" stopColor="#00E5C4" /><stop offset="100%" stopColor="#00A88A" /></radialGradient></defs>
            <ellipse cx="50" cy="62" rx="30" ry="28" fill="url(#bodyG)" />
            <circle cx="50" cy="35" r="24" fill="url(#bodyG)" />
            <circle cx="38" cy="30" r="10" fill="white" /><circle cx="62" cy="30" r="10" fill="white" />
            <circle cx="40" cy="30" r="5" fill="#1A1A2E" /><circle cx="64" cy="30" r="5" fill="#1A1A2E" />
            <circle cx="41" cy="28" r="2" fill="white" /><circle cx="65" cy="28" r="2" fill="white" />
            <path d="M 40 42 Q 50 52 60 42" stroke="#1A1A2E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <polygon points="50,10 22,22 50,16 78,22" fill="#1A1A2E" />
            <rect x="32" y="16" width="36" height="5" rx="2" fill="#1A1A2E" />
        </svg>
    );
}

/* ═══════════════════════════════════════════════════
   CHATBOT COMPONENT
   ═══════════════════════════════════════════════════ */
export default function ChatBot() {
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    // Auto-scroll to bottom of chat
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    const handleSend = () => {
        if (!input.trim()) return;
        Sounds.init();
        Sounds.click();

        const userMsg = input.trim();
        setInput("");

        // Add user message
        setMessages(prev => [...prev, { id: Date.now(), role: "user", text: userMsg }]);

        // Simulate AI thinking and responding
        setIsTyping(true);
        setTimeout(() => {
            Sounds.receive();
            setIsTyping(false);
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                role: "buddy",
                text: `You asked: "${userMsg}". As a demo chatbot, I'm here to say keep up the great studying! 📚`
            }]);
        }, 1500);
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") handleSend();
    };

    return (
        <div style={{ height: "100%", display: "flex", flexDirection: "column", background: C.bg, position: "relative" }}>

            {/* ─── HEADER ─── */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", background: C.bgCard, borderBottom: `1px solid ${C.bgLight}`, zIndex: 10 }}>
                {/* Top Left: Mascot Icon */}
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg, ${C.mint}, ${C.mintDk})`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 2px 10px ${C.mint}40` }}>
                        <BuddyMascotIcon size={38} />
                    </div>
                    <div>
                        <h1 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 16, fontWeight: 700, color: "white", margin: 0 }}>Study Buddy</h1>
                        <p style={{ fontSize: 11, color: C.mint, margin: 0, fontWeight: 700 }}>● Online</p>
                    </div>
                </div>

                {/* Top Right: Hamburger Menu (Non-functional) */}
                <div style={{ padding: 8, display: "flex", flexDirection: "column", gap: 4 }}>
                    <div style={{ width: 22, height: 2, background: "white", borderRadius: 2 }} />
                    <div style={{ width: 22, height: 2, background: "white", borderRadius: 2 }} />
                    <div style={{ width: 22, height: 2, background: "white", borderRadius: 2 }} />
                </div>
            </div>

            {/* ─── CHAT HISTORY ─── */}
            <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 16 }}>
                {messages.map((msg) => {
                    const isUser = msg.role === "user";
                    return (
                        <div key={msg.id} style={{ display: "flex", justifyContent: isUser ? "flex-end" : "flex-start", alignItems: "flex-end", gap: 8, animation: "slideUp 0.3s ease" }}>
                            {!isUser && (
                                <div style={{ width: 28, height: 28, borderRadius: "50%", background: C.mint, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                    <span style={{ fontSize: 14 }}>🦉</span>
                                </div>
                            )}

                            <div style={{
                                maxWidth: "75%",
                                padding: "12px 16px",
                                borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                                background: isUser ? `linear-gradient(135deg, ${C.purple}, #A78BFA)` : C.bgCard,
                                color: "white",
                                fontSize: 14,
                                lineHeight: 1.5,
                                border: isUser ? "none" : `1px solid ${C.bgLight}`,
                                boxShadow: isUser ? `0 4px 12px ${C.purple}30` : "none",
                                whiteSpace: "pre-wrap"
                            }}>
                                {msg.text}
                            </div>
                        </div>
                    );
                })}

                {/* Typing Indicator */}
                {isTyping && (
                    <div style={{ display: "flex", justifyContent: "flex-start", alignItems: "center", gap: 8, animation: "slideUp 0.2s ease" }}>
                        <div style={{ width: 28, height: 28, borderRadius: "50%", background: C.mint, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            <span style={{ fontSize: 14 }}>🦉</span>
                        </div>
                        <div style={{ background: C.bgCard, borderRadius: 16, padding: "10px 16px", border: `1px solid ${C.bgLight}` }}>
                            <div style={{ display: "flex", gap: 4 }}>
                                {[0, 1, 2].map(i => (
                                    <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: C.textDim, animation: `pulse 1s ease ${i * 0.2}s infinite` }} />
                                ))}
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* ─── INPUT AREA ─── */}
            <div style={{ padding: "12px 16px 16px", background: C.bgCard, borderTop: `1px solid ${C.bgLight}` }}>
                {/* Main Input Box */}
                <div style={{ display: "flex", alignItems: "center", gap: 10, background: C.bgLight, borderRadius: 24, padding: "6px 6px 6px 16px" }}>
                    <input
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Type your message..."
                        style={{
                            flex: 1,
                            background: "transparent",
                            border: "none",
                            color: "white",
                            fontSize: 14,
                            outline: "none",
                            fontFamily: "'Nunito', sans-serif"
                        }}
                    />
                    <div onClick={handleSend} style={{
                        width: 38, height: 38, borderRadius: "50%",
                        background: input.trim() ? `linear-gradient(135deg, ${C.mint}, ${C.mintDk})` : C.bgCard,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        cursor: input.trim() ? "pointer" : "default",
                        transition: "all 0.2s",
                        boxShadow: input.trim() ? `0 2px 10px ${C.mint}40` : "none"
                    }}>
                        <span style={{ fontSize: 16, opacity: input.trim() ? 1 : 0.5, marginLeft: 2 }}>➤</span>
                    </div>
                </div>
            </div>

        </div>
    );
}
