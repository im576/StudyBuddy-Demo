import React, { useState, useEffect, useRef } from "react";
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

/* ═══════════════════════════════════════════════════
   SOUND ENGINE
   ═══════════════════════════════════════════════════ */
const Sounds = {
    _ready: false,
    async init() { if (this._ready) return; try { await Tone.start(); this._ready = true; } catch (e) { } },
    correct() { if (!this._ready) return; const s = new Tone.Synth({ oscillator: { type: "sine" }, envelope: { attack: 0.01, decay: 0.2, sustain: 0, release: 0.1 } }).toDestination(); s.triggerAttackRelease("C5", "8n", Tone.now()); s.triggerAttackRelease("E5", "8n", Tone.now() + 0.1); s.triggerAttackRelease("G5", "8n", Tone.now() + 0.2); setTimeout(() => s.dispose(), 1000); },
    wrong() { if (!this._ready) return; const s = new Tone.Synth({ oscillator: { type: "triangle" }, envelope: { attack: 0.01, decay: 0.3, sustain: 0, release: 0.1 } }).toDestination(); s.triggerAttackRelease("E3", "8n", Tone.now()); s.triggerAttackRelease("Eb3", "8n", Tone.now() + 0.15); setTimeout(() => s.dispose(), 1000); },
    click() { if (!this._ready) return; const s = new Tone.Synth({ oscillator: { type: "sine" }, envelope: { attack: 0.001, decay: 0.05, sustain: 0, release: 0.05 } }).toDestination(); s.triggerAttackRelease("A5", "32n"); setTimeout(() => s.dispose(), 500); },
};

/* ═══════════════════════════════════════════════════
   MASCOT
   ═══════════════════════════════════════════════════ */
function BuddyMascot({ size = 80, expression = "happy", animate = false }) {
    return (
        <svg width={size} height={size} viewBox="0 0 100 100" style={animate ? { animation: "mascotBounce 2s ease-in-out infinite" } : {}}>
            <defs><radialGradient id="bodyG" cx="50%" cy="40%" r="60%"><stop offset="0%" stopColor="#00E5C4" /><stop offset="100%" stopColor="#00A88A" /></radialGradient></defs>
            <ellipse cx="50" cy="62" rx="30" ry="28" fill="url(#bodyG)" />
            <ellipse cx="50" cy="68" rx="20" ry="18" fill="#B2F5EA" opacity="0.6" />
            <circle cx="50" cy="35" r="24" fill="url(#bodyG)" />
            <circle cx="38" cy="30" r="10" fill="white" /><circle cx="62" cy="30" r="10" fill="white" />
            <circle cx={expression === "happy" ? 40 : expression === "excited" ? 41 : 38} cy="30" r="5" fill="#1A1A2E" />
            <circle cx={expression === "happy" ? 64 : expression === "excited" ? 65 : 62} cy="30" r="5" fill="#1A1A2E" />
            <circle cx="41" cy="28" r="2" fill="white" /><circle cx="65" cy="28" r="2" fill="white" />
            {expression === "happy" && <path d="M 40 42 Q 50 52 60 42" stroke="#1A1A2E" strokeWidth="2.5" fill="none" strokeLinecap="round" />}
            {expression === "excited" && <ellipse cx="50" cy="44" rx="7" ry="5" fill="#1A1A2E" />}
            {expression === "thinking" && <path d="M 43 44 Q 50 40 57 44" stroke="#1A1A2E" strokeWidth="2" fill="none" strokeLinecap="round" />}
            {expression === "sad" && <path d="M 42 46 Q 50 40 58 46" stroke="#1A1A2E" strokeWidth="2" fill="none" strokeLinecap="round" />}
            {expression === "shocked" && <circle cx="50" cy="46" r="4" fill="#1A1A2E" />}
            <polygon points="50,10 22,22 50,16 78,22" fill="#1A1A2E" />
            <rect x="32" y="16" width="36" height="5" rx="2" fill="#1A1A2E" />
            <line x1="73" y1="22" x2="78" y2="32" stroke="#1A1A2E" strokeWidth="2" /><circle cx="79" cy="33" r="3" fill={C.yellow} />
            <ellipse cx="38" cy="90" rx="11" ry="5" fill={C.orange} /><ellipse cx="62" cy="90" rx="11" ry="5" fill={C.orange} />
            <ellipse cx="18" cy="58" rx="8" ry="16" fill="#00B89A" transform="rotate(-15 18 58)" />
            <ellipse cx="82" cy="58" rx="8" ry="16" fill="#00B89A" transform="rotate(15 82 58)" />
            {expression === "excited" && <><circle cx="28" cy="40" r="5" fill="#FF6B6B" opacity="0.3" /><circle cx="72" cy="40" r="5" fill="#FF6B6B" opacity="0.3" /></>}
        </svg>
    );
}

/* ═══════════════════════════════════════════════════
   EFFECTS & UI
   ═══════════════════════════════════════════════════ */
function Confetti({ active }) {
    if (!active) return null;
    const p = Array.from({ length: 60 }, (_, i) => ({ id: i, left: Math.random() * 100, delay: Math.random() * 0.6, color: [C.mint, C.coral, C.purple, C.yellow, C.orange, C.blue, C.pink][i % 7], size: 5 + Math.random() * 10, dur: 1 + Math.random() * 2 }));
    return <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9999 }}>{p.map(x => <div key={x.id} style={{ position: "absolute", left: `${x.left}%`, top: "-15px", width: x.size, height: x.size, borderRadius: x.id % 3 === 0 ? "50%" : "2px", backgroundColor: x.color, animation: `confettiFall ${x.dur}s ease-in ${x.delay}s forwards` }} />)}</div>;
}

function Btn({ children, color = C.mint, onClick, small = false }) {
    return <div onClick={() => { Sounds.click(); onClick?.(); }} style={{ background: `linear-gradient(135deg, ${color}, ${color}CC)`, color: "white", textAlign: "center", padding: small ? "10px 20px" : "14px 0", borderRadius: 50, fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: small ? 13 : 16, cursor: "pointer", boxShadow: `0 4px 16px ${color}40`, transition: "transform 0.15s", display: small ? "inline-block" : "block" }} onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"} onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>{children}</div>;
}

/* ═══════════════════════════════════════════════════
   FLASH MISSION COMPONENT
   ═══════════════════════════════════════════════════ */
export default function FlashMission() {
    const [screen, setScreen] = useState("start"); // start, play, result
    const [timeLeft, setTimeLeft] = useState(600); // 10 minutes = 600 seconds
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [score, setScore] = useState(0);
    const [showConfetti, setShowConfetti] = useState(false);
    const timerRef = useRef(null);

    const POINTS_REWARD = 152;
    const QUESTION = {
        difficulty: "SAT Math - Algebra",
        question: "If 3x - y = 12 and y = 3/2 x, what is the value of x?",
        options: ["8", "6", "4", "2"],
        correct: 0,
        explanation: "Substitute y = (3/2)x into 3x - y = 12 to get 3x - (3/2)x = 12. This simplifies to (3/2)x = 12. Multiply both sides by 2/3 to find x = 8.",
    };

    useEffect(() => {
        if (screen === "play" && timeLeft > 0 && selectedAnswer === null) {
            timerRef.current = setTimeout(() => setTimeLeft(t => t - 1), 1000);
            return () => clearTimeout(timerRef.current);
        }
        if (timeLeft === 0 && screen === "play" && selectedAnswer === null) {
            handleTimeout();
        }
    }, [timeLeft, screen, selectedAnswer]);

    const startMission = () => {
        Sounds.init();
        setScreen("play");
        setTimeLeft(600);
        setSelectedAnswer(null);
        setScore(0);
    };

    const handleTimeout = () => {
        Sounds.init();
        Sounds.wrong();
        setScreen("result");
        setSelectedAnswer("timeout");
        setScore(0);
    };

    const handeAnswerSubmit = (idx) => {
        if (selectedAnswer !== null) return;
        Sounds.init();
        setSelectedAnswer(idx);

        if (idx === QUESTION.correct) {
            Sounds.correct();
            setScore(POINTS_REWARD);
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 3000);
        } else {
            Sounds.wrong();
            setScore(0);
        }

        // Move to result screen after a short delay so they can see if it was right/wrong
        setTimeout(() => {
            setScreen("result");
        }, 2000);
    };

    const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

    /* ═════════ RENDER SCREENS ═════════ */

    if (screen === "start") {
        return (
            <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: C.bg, padding: 20, textAlign: "center" }}>
                <BuddyMascot size={120} expression="excited" animate />
                <h1 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 32, fontWeight: 700, color: C.yellow, marginTop: 20, animation: "popIn 0.5s ease" }}>⚡ Flash Mission!</h1>
                <p style={{ color: "white", fontSize: 16, marginTop: 12, lineHeight: 1.5 }}>
                    You have <strong style={{ color: C.coral }}>10 Minutes</strong> to solve one high-yield SAT question.
                </p>
                <div style={{ background: C.bgCard, border: `1px solid ${C.bgLight}`, borderRadius: 16, padding: "16px 24px", marginTop: 20, marginBottom: 30 }}>
                    <p style={{ color: C.textDim, fontSize: 13, fontWeight: 700 }}>REWARD</p>
                    <p style={{ fontFamily: "'Fredoka', sans-serif", color: C.mint, fontSize: 24, fontWeight: 700 }}>+{POINTS_REWARD} XP</p>
                </div>
                <div style={{ width: "100%" }}>
                    <Btn onClick={startMission} color={C.mint}>Accept Mission 🚀</Btn>
                </div>
            </div>
        );
    }

    if (screen === "play") {
        return (
            <div style={{ height: "100%", display: "flex", flexDirection: "column", background: C.bg, position: "relative" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px", background: C.bgCard, borderBottom: `1px solid ${C.bgLight}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 20 }}>⚡</span>
                        <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, color: C.yellow }}>Flash Mission</span>
                    </div>
                    <div style={{ background: timeLeft < 60 ? `${C.danger}20` : C.bgLight, padding: "6px 12px", borderRadius: 20, border: `1px solid ${timeLeft < 60 ? C.danger : C.bgLight}` }}>
                        <span style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 18, fontWeight: 700, color: timeLeft < 60 ? C.coral : "white", animation: timeLeft < 60 ? "pulse 0.5s infinite" : "none" }}>
                            ⏱️ {formatTime(timeLeft)}
                        </span>
                    </div>
                </div>

                <div style={{ flex: 1, padding: "20px", display: "flex", flexDirection: "column", overflow: "auto" }}>
                    <div style={{ background: C.bgCard, borderRadius: 18, padding: 24, marginBottom: 20, boxShadow: "0 4px 20px rgba(0,0,0,0.2)", border: `1px solid ${C.bgLight}` }}>
                        <span style={{ fontSize: 11, fontWeight: 700, color: C.purple, textTransform: "uppercase", letterSpacing: 1 }}>{QUESTION.difficulty}</span>
                        <h3 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 20, color: "white", lineHeight: 1.5, marginTop: 8 }}>{QUESTION.question}</h3>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        {QUESTION.options.map((opt, i) => {
                            let bg = C.bgCard, border = `2px solid ${C.bgLight}`, color = "white";
                            if (selectedAnswer !== null) {
                                if (i === QUESTION.correct) {
                                    bg = `${C.success}20`; border = `2px solid ${C.success}`; color = C.success;
                                } else if (i === selectedAnswer && i !== QUESTION.correct) {
                                    bg = `${C.danger}20`; border = `2px solid ${C.danger}`; color = C.danger;
                                }
                            }
                            return (
                                <div key={i} onClick={() => handeAnswerSubmit(i)} style={{ background: bg, border, borderRadius: 16, padding: "16px 20px", cursor: selectedAnswer === null ? "pointer" : "default", fontWeight: 700, fontSize: 16, color, transition: "all 0.15s" }}
                                    onMouseEnter={e => { if (selectedAnswer === null) { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.borderColor = C.mint; } }}
                                    onMouseLeave={e => { if (selectedAnswer === null) { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.borderColor = C.bgLight; } }}>
                                    <span style={{ display: "inline-block", width: 28, height: 28, borderRadius: 8, background: selectedAnswer === null ? C.bgLight : "transparent", textAlign: "center", lineHeight: "28px", fontSize: 14, marginRight: 12, fontWeight: 800 }}>
                                        {selectedAnswer !== null ? (i === QUESTION.correct ? "✓" : i === selectedAnswer ? "✗" : String.fromCharCode(65 + i)) : String.fromCharCode(65 + i)}
                                    </span>{opt}
                                </div>
                            );
                        })}
                    </div>

                    {selectedAnswer !== null && (
                        <div style={{ marginTop: 20, textAlign: "center", animation: "popIn 0.3s ease" }}>
                            <BuddyMascot size={60} expression={selectedAnswer === QUESTION.correct ? "excited" : "sad"} />
                            <h3 style={{ fontFamily: "'Fredoka', sans-serif", color: selectedAnswer === QUESTION.correct ? C.mint : C.coral, marginTop: 8 }}>
                                {selectedAnswer === QUESTION.correct ? "Awesome job!" : "Oh no, incorrect!"}
                            </h3>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // Result Screen
    const isWinner = score > 0;
    const isTimeout = selectedAnswer === "timeout";

    return (
        <div style={{ height: "100%", background: C.bg, padding: 28, textAlign: "center", overflow: "auto" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minHeight: "100%", justifyContent: "center" }}>
                <Confetti active={showConfetti} />
                <div style={{ animation: "popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)" }}>
                    <BuddyMascot size={110} expression={isWinner ? "excited" : isTimeout ? "shocked" : "sad"} animate={isWinner} />
                </div>

                <h2 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 28, color: "white", marginTop: 16, animation: "slideUp 0.5s ease 0.2s both" }}>
                    {isTimeout ? "Time's Up!" : isWinner ? "Mission Complete!" : "Mission Failed!"}
                </h2>

                <div style={{ marginTop: 24, background: C.bgCard, borderRadius: 20, padding: "20px", border: `1px solid ${isWinner ? C.mint : C.coral}40`, width: "100%", animation: "slideUp 0.5s ease 0.3s both" }}>
                    <p style={{ fontSize: 12, color: C.textDim, fontWeight: 700, marginBottom: 8 }}>REWARD EARNED</p>
                    <div style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 36, fontWeight: 800, color: isWinner ? C.mint : C.coral }}>
                        +{score} XP
                    </div>
                </div>

                <div style={{ marginTop: 20, background: `${C.blue}15`, borderRadius: 16, padding: "16px", border: `1px solid ${C.blue}30`, textAlign: "left", width: "100%", animation: "slideUp 0.5s ease 0.4s both" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                        <span style={{ fontSize: 18 }}>💡</span>
                        <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, color: C.blue }}>Explanation</span>
                    </div>
                    <p style={{ fontSize: 14, color: "white", lineHeight: 1.5 }}>
                        {QUESTION.explanation}
                    </p>
                </div>

                <div style={{ width: "100%", marginTop: 30, animation: "slideUp 0.5s ease 0.5s both" }}>
                    <Btn onClick={() => setScreen("start")} color={C.bgLight}>Back to Missions</Btn>
                </div>
            </div>
        </div>
    );
}
