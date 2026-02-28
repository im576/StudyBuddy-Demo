import { useState, useEffect, useRef, lazy, Suspense } from "react";

const ChatBot = lazy(() => import("./ChatBot.jsx"));
const FlashMission = lazy(() => import("./FlashMission.jsx"));
const Leaderboard = lazy(() => import("./Leaderboard.jsx"));

/* ═══════════════════════════════════════════════════
   DESIGN TOKENS
   ═══════════════════════════════════════════════════ */
const C = {
  mint: "#00C9A7", mintDk: "#00A88A",
  coral: "#FF6B6B", purple: "#845EF7", purpleDk: "#6741D9",
  yellow: "#FFD93D", orange: "#FF922B",
  blue: "#4DABF7", pink: "#F06595",
  bg: "#070918", bgCard: "#0F1230", bgLight: "#181C48",
  text: "#FFFFFF", textDim: "#5B609A", textMid: "#8E93C4",
  success: "#22C55E", danger: "#EF4444",
  gold: "#FFD700",
};

const ARENAS = [
  { id: 1, name: "Bronze Basics", range: "400–800", icon: "🏟️", color: "#CD7F32" },
  { id: 2, name: "Silver Scholar", range: "800–1000", icon: "⚔️", color: "#A0AEC0" },
  { id: 3, name: "Gold Grinder", range: "1000–1200", icon: "🏆", color: "#FFD700" },
  { id: 4, name: "Platinum Pro", range: "1200–1400", icon: "💎", color: "#63B3ED" },
  { id: 5, name: "Diamond Elite", range: "1400–1600", icon: "👑", color: "#B794F4" },
];

const ROADMAP = [
  { id: 1, name: "Foundations", icon: "📖", type: "lesson", done: true },
  { id: 2, name: "Word Power", icon: "💬", type: "lesson", done: true },
  { id: 3, name: "Quick Drill", icon: "⚡", type: "challenge", done: true },
  { id: 4, name: "Algebra I", icon: "🔢", type: "lesson", done: false, current: true },
  { id: 5, name: "Functions", icon: "📐", type: "lesson", done: false },
  { id: 6, name: "BOSS", icon: "🐉", type: "boss", done: false },
];

const FLASH_QUESTIONS = [
  { q: "If 3x − 7 = 14, what is 6x?", section: "Math", difficulty: "Easy" },
  { q: "Which transition best fits: 'however' or 'furthermore'?", section: "R&W", difficulty: "Medium" },
  { q: "Solve: x² − 9 = 0", section: "Math", difficulty: "Medium" },
];

/* ═══════════════════════════════════════════════════
   FLOATING PARTICLES
   ═══════════════════════════════════════════════════ */
function Particles() {
  const pts = useRef(
    Array.from({ length: 35 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1 + Math.random() * 2.5,
      duration: 4 + Math.random() * 8,
      delay: Math.random() * 5,
      opacity: 0.1 + Math.random() * 0.4,
    }))
  ).current;
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {pts.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: "white",
            opacity: p.opacity,
            animation: `particleFloat ${p.duration}s ease-in-out ${p.delay}s infinite alternate`,
          }}
        />
      ))}
    </div>
  );
}

function BuddyMascotIcon({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <defs>
        <radialGradient id="hudBuddyBody" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#00E5C4" />
          <stop offset="100%" stopColor="#00A88A" />
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="62" rx="30" ry="28" fill="url(#hudBuddyBody)" />
      <circle cx="50" cy="35" r="24" fill="url(#hudBuddyBody)" />
      <circle cx="38" cy="30" r="10" fill="white" />
      <circle cx="62" cy="30" r="10" fill="white" />
      <circle cx="40" cy="30" r="5" fill="#1A1A2E" />
      <circle cx="64" cy="30" r="5" fill="#1A1A2E" />
      <circle cx="41" cy="28" r="2" fill="white" />
      <circle cx="65" cy="28" r="2" fill="white" />
      <path d="M 40 42 Q 50 52 60 42" stroke="#1A1A2E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <polygon points="50,10 22,22 50,16 78,22" fill="#1A1A2E" />
      <rect x="32" y="16" width="36" height="5" rx="2" fill="#1A1A2E" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════
   XP BAR
   ═══════════════════════════════════════════════════ */
function XPBar({ current, max, level }) {
  const pct = Math.min((current / max) * 100, 100);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, width: "100%" }}>
      <div
        style={{
          width: 32, height: 32, borderRadius: 10,
          background: `linear-gradient(135deg, ${C.purple}, ${C.mint})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "white", fontWeight: 800, fontSize: 13,
          fontFamily: "'Fredoka', sans-serif", flexShrink: 0,
          boxShadow: `0 2px 10px ${C.purple}50, inset 0 1px 0 rgba(255,255,255,0.25)`,
          border: "1.5px solid rgba(255,255,255,0.15)",
        }}
      >
        {level}
      </div>
      <div style={{ flex: 1 }}>
        <div
          style={{
            height: 10, borderRadius: 8,
            background: "rgba(255,255,255,0.06)",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.04)",
          }}
        >
          <div
            style={{
              height: "100%", width: `${pct}%`, borderRadius: 8,
              background: `linear-gradient(90deg, ${C.purple}, ${C.mint}, ${C.yellow})`,
              transition: "width 1s cubic-bezier(0.4, 0, 0.2, 1)",
              boxShadow: `0 0 14px ${C.mint}40`,
              position: "relative",
            }}
          >
            <div style={{
              position: "absolute", inset: 0, borderRadius: 8,
              background: "linear-gradient(180deg, rgba(255,255,255,0.35) 0%, transparent 55%)",
            }} />
          </div>
        </div>
      </div>
      <span style={{ fontSize: 10, color: C.textMid, fontWeight: 700, flexShrink: 0, fontFamily: "'Fredoka', sans-serif" }}>
        {current}/{max}
      </span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   BOTTOM NAV
   ═══════════════════════════════════════════════════ */
function BottomNav({ active, onTap }) {
  const tabs = [
    { id: "buddy", icon: "💬", label: "Buddy" },
    { id: "home", icon: "🏠", label: "Home" },
    { id: "friends", icon: "👥", label: "Friends" },
  ];
  return (
    <div
      style={{
        display: "flex", justifyContent: "space-around",
        padding: "6px 0 18px",
        background: "rgba(7,9,24,0.96)",
        backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)",
        borderTop: "1px solid rgba(255,255,255,0.04)",
        position: "relative",
      }}
    >
      <div style={{
        position: "absolute", top: 0, left: "15%", right: "15%", height: 1,
        background: `linear-gradient(90deg, transparent, ${C.mint}25, transparent)`,
      }} />
      {tabs.map((t) => {
        const isActive = active === t.id;
        return (
          <div
            key={t.id}
            onClick={() => onTap(t.id)}
            style={{
              textAlign: "center", cursor: "pointer", padding: "6px 16px",
              transition: "transform 0.15s",
            }}
          >
            <div style={{
              fontSize: 22, transition: "all 0.25s",
              opacity: isActive ? 1 : 0.35,
              filter: isActive ? `drop-shadow(0 0 10px ${C.mint})` : "none",
              transform: isActive ? "scale(1.15)" : "scale(1)",
            }}>{t.icon}</div>
            <div style={{
              fontSize: 9, fontWeight: 800, marginTop: 3,
              color: isActive ? C.mint : C.textDim,
              letterSpacing: 0.8, textTransform: "uppercase",
            }}>{t.label}</div>
            {isActive && (
              <div style={{
                width: 18, height: 3, borderRadius: 3, background: C.mint,
                margin: "4px auto 0",
                boxShadow: `0 0 12px ${C.mint}, 0 0 4px ${C.mint}`,
              }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   FLASH NOTIFICATION (iOS-style)
   ═══════════════════════════════════════════════════ */
function FlashNotification({ visible, question, timeLeft, onTap, onDismiss }) {
  if (!visible) return null;
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const urgent = timeLeft < 120;

  return (
    <div
      style={{
        position: "absolute", top: 8, left: 16, right: 16, zIndex: 100,
        animation: "notifDrop 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)",
      }}
    >
      <div
        onClick={onTap}
        style={{
          background: "rgba(15,18,48,0.92)",
          backdropFilter: "blur(30px)", WebkitBackdropFilter: "blur(30px)",
          borderRadius: 18, padding: "10px 12px",
          border: `1px solid ${urgent ? C.coral + "50" : C.mint + "35"}`,
          boxShadow: `
            0 12px 48px rgba(0,0,0,0.6),
            0 0 40px ${urgent ? C.coral + "15" : C.mint + "12"},
            inset 0 1px 0 rgba(255,255,255,0.08)
          `,
          cursor: "pointer",
          display: "flex", alignItems: "center", gap: 10,
          position: "relative", overflow: "hidden",
        }}
      >
        {/* Shimmer */}
        <div style={{
          position: "absolute", top: 0, left: "-100%", width: "50%", height: "100%",
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.04), transparent)",
          animation: "shimmer 3s ease-in-out infinite",
        }} />

        {/* Icon */}
        <div style={{
          width: 38, height: 38, borderRadius: 12, flexShrink: 0,
          background: `linear-gradient(135deg, ${C.mint}, ${C.mintDk})`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18,
          boxShadow: `0 4px 14px rgba(0,201,167,0.3), inset 0 1px 0 rgba(255,255,255,0.2)`,
          border: "1px solid rgba(255,255,255,0.12)",
          position: "relative",
        }}>
          ⚡
          <div style={{
            position: "absolute", inset: -2, borderRadius: 14,
            border: `2px solid ${C.mint}40`,
            animation: "notifPulseRing 2s ease-out infinite",
          }} />
        </div>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{
              fontFamily: "'Fredoka', sans-serif", fontSize: 13, fontWeight: 700,
              color: "white",
            }}>Flash Mission</span>
            <div style={{
              width: 6, height: 6, borderRadius: "50%",
              background: urgent ? C.coral : C.mint,
              boxShadow: `0 0 8px ${urgent ? C.coral : C.mint}`,
              animation: "blink 1.2s ease-in-out infinite",
            }} />
          </div>
          <p style={{ fontSize: 10, color: C.textMid, marginTop: 2, lineHeight: 1.2 }}>
            {question?.section} · {question?.difficulty} — Tap to solve
          </p>
        </div>

        {/* Timer */}
        <div style={{ textAlign: "center", flexShrink: 0 }}>
          <div style={{
            fontFamily: "'Fredoka', sans-serif", fontSize: 16, fontWeight: 700,
            color: urgent ? C.coral : C.mint,
            textShadow: `0 0 12px ${urgent ? C.coral + "60" : C.mint + "40"}`,
            lineHeight: 1,
          }}>
            {mins}:{secs.toString().padStart(2, "0")}
          </div>
          <div style={{
            fontSize: 7, color: C.textDim, fontWeight: 800,
            letterSpacing: 0.8, marginTop: 2,
          }}>REMAINING</div>
        </div>

        {/* Dismiss */}
        <div
          onClick={(e) => { e.stopPropagation(); onDismiss(); }}
          style={{
            position: "absolute", top: 6, right: 8,
            width: 18, height: 18, borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 9, color: C.textDim, cursor: "pointer",
          }}
        >✕</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   GLASS CARD
   ═══════════════════════════════════════════════════ */
function Glass({ children, style = {}, glow, onClick, animate }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: "rgba(15,18,48,0.65)",
        backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)",
        borderRadius: 20,
        border: "1px solid rgba(255,255,255,0.06)",
        boxShadow: glow
          ? `0 8px 32px rgba(0,0,0,0.35), 0 0 24px ${glow}`
          : "0 8px 32px rgba(0,0,0,0.35)",
        position: "relative", overflow: "hidden",
        cursor: onClick ? "pointer" : "default",
        transition: "transform 0.2s, box-shadow 0.25s",
        animation: animate || "none",
        ...style,
      }}
    >
      {/* Top highlight */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "50%",
        background: "linear-gradient(180deg, rgba(255,255,255,0.03) 0%, transparent 100%)",
        pointerEvents: "none", borderRadius: "20px 20px 0 0",
      }} />
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}

function SplashScreen() {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: 430,
        minHeight: "100dvh",
        height: "100dvh",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: `linear-gradient(180deg, ${C.bg} 0%, #1A0F3C 100%)`,
        position: "relative",
        overflow: "hidden",
        padding: "24px",
      }}
    >
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{
          position: "absolute", top: "-10%", left: "-20%", width: "80%", height: "40%",
          background: `radial-gradient(ellipse, ${C.purple}16, transparent 60%)`,
          filter: "blur(48px)",
        }} />
        <div style={{
          position: "absolute", bottom: "6%", right: "-20%", width: "75%", height: "35%",
          background: `radial-gradient(ellipse, ${C.mint}14, transparent 60%)`,
          filter: "blur(48px)",
        }} />
        <Particles />
      </div>

      <div style={{ position: "relative", animation: "popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards" }}>
        <div
          style={{
            width: 132,
            height: 132,
            borderRadius: 36,
            background: `linear-gradient(135deg, ${C.mint}, ${C.mintDk})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 20px 60px ${C.mint}30, inset 0 1px 0 rgba(255,255,255,0.22)`,
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <BuddyMascotIcon size={98} />
        </div>
        <div style={{ position: "absolute", top: -8, right: -8, fontSize: 24, animation: "pulse 1s infinite" }}>✨</div>
      </div>

      <h1
        style={{
          fontFamily: "'Fredoka', sans-serif",
          fontSize: 40,
          fontWeight: 700,
          color: "white",
          marginTop: 18,
          letterSpacing: -1,
          animation: "fadeSlideUp 0.8s ease 0.2s both",
        }}
      >
        StudyBuddy
      </h1>
      <p
        style={{
          color: C.textMid,
          fontSize: 15,
          fontWeight: 700,
          marginTop: 8,
          textAlign: "center",
          animation: "fadeSlideUp 0.8s ease 0.35s both",
        }}
      >
        Loading your study hub...
      </p>

      <div
        style={{
          marginTop: 36,
          width: 46,
          height: 46,
          border: `3px solid ${C.bgLight}`,
          borderTopColor: C.mint,
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
        }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   MAIN HOME TAB
   ═══════════════════════════════════════════════════ */
export default function HomeTab() {
  const [view, setView] = useState("home");
  const [booting, setBooting] = useState(true);
  const [dailyDone, setDailyDone] = useState(false);
  const [flashVisible, setFlashVisible] = useState(false);
  const [flashTime, setFlashTime] = useState(300);
  const [flashQ, setFlashQ] = useState(FLASH_QUESTIONS[0]);
  const [toast, setToast] = useState(null);
  const flashTimer = useRef(null);
  const flashLaunchTimer = useRef(null);
  const toastTimer = useRef(null);

  const arena = ARENAS[2]; // Gold arena demo
  const level = 4;
  const xp = 120;
  const xpMax = 800;
  const coins = 580;
  const streak = 3;
  const satTargetAt = useRef(Date.now() + 65 * 24 * 60 * 60 * 1000);
  const [now, setNow] = useState(Date.now());
  const activeTab = view === "flash" ? "home" : view;
  const flashBannerInset = 0;
  const timeUntilSat = Math.max(0, satTargetAt.current - now);
  const satCountdown = {
    days: Math.floor(timeUntilSat / (24 * 60 * 60 * 1000)),
    hours: Math.floor((timeUntilSat / (60 * 60 * 1000)) % 24),
    minutes: Math.floor((timeUntilSat / (60 * 1000)) % 60),
    seconds: Math.floor((timeUntilSat / 1000) % 60),
  };

  // Flash timer
  useEffect(() => {
    if (flashVisible && flashTime > 0) {
      flashTimer.current = setTimeout(() => setFlashTime((t) => t - 1), 1000);
      return () => clearTimeout(flashTimer.current);
    }
    if (flashTime <= 0) { setFlashVisible(false); setFlashTime(300); }
  }, [flashVisible, flashTime]);

  useEffect(() => {
    const t = setTimeout(() => setBooting(false), 2400);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  // Auto-trigger flash notifications on a loop when not already active
  useEffect(() => {
    if (booting || flashVisible || view === "flash") return undefined;
    flashLaunchTimer.current = setTimeout(() => {
      setFlashQ(FLASH_QUESTIONS[Math.floor(Math.random() * FLASH_QUESTIONS.length)]);
      setFlashTime(300);
      setFlashVisible(true);
    }, 7000);
    return () => clearTimeout(flashLaunchTimer.current);
  }, [booting, flashVisible, view]);

  const showToast = (icon, text) => {
    clearTimeout(toastTimer.current);
    setToast({ icon, text });
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  };

  useEffect(() => () => {
    clearTimeout(flashTimer.current);
    clearTimeout(flashLaunchTimer.current);
    clearTimeout(toastTimer.current);
  }, []);

  // Path coordinates for the snaking roadmap
  const nodes = [
    { x: 50, y: 88, ...ROADMAP[0] },
    { x: 25, y: 72, ...ROADMAP[1] },
    { x: 70, y: 55, ...ROADMAP[2] },
    { x: 38, y: 38, ...ROADMAP[3] },
    { x: 65, y: 22, ...ROADMAP[4] },
    { x: 50, y: 5,  ...ROADMAP[5] },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { width: 0; }
        body {
          background: #040610;
          display: flex; justify-content: center; align-items: flex-start;
          min-height: 100vh; font-family: 'Nunito', sans-serif;
        }

        @keyframes particleFloat {
          0% { transform: translateY(0) translateX(0); opacity: var(--o, 0.3); }
          100% { transform: translateY(-30px) translateX(8px); opacity: 0; }
        }
        @keyframes notifDrop {
          0% { transform: translateY(-120%); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes notifPulseRing {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        @keyframes shimmer {
          0% { left: -100%; }
          50% { left: 200%; }
          100% { left: 200%; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 12px rgba(255,217,61,0.25); }
          50% { box-shadow: 0 0 28px rgba(255,217,61,0.55), 0 0 60px rgba(255,217,61,0.15); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes popIn {
          0% { transform: scale(0); opacity: 0; }
          70% { transform: scale(1.12); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes toastIn {
          0% { transform: translateX(-50%) translateY(-30px); opacity: 0; }
          100% { transform: translateX(-50%) translateY(0); opacity: 1; }
        }
        @keyframes arenaBreath {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes pathDash {
          to { stroke-dashoffset: -20; }
        }
        @keyframes nodeGlow {
          0%, 100% { filter: drop-shadow(0 0 6px rgba(255,217,61,0.4)); }
          50% { filter: drop-shadow(0 0 18px rgba(255,217,61,0.8)); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
      {booting ? (
        <SplashScreen />
      ) : (
        <>
          {/* Toast */}
          {toast && (
            <div style={{
              position: "fixed", top: flashVisible ? 112 : 24, left: "50%", transform: "translateX(-50%)",
              zIndex: 200, animation: "toastIn 0.35s cubic-bezier(0.34,1.56,0.64,1)",
              background: `linear-gradient(135deg, ${C.yellow}, ${C.orange})`,
              borderRadius: 50, padding: "10px 24px",
              boxShadow: `0 6px 28px ${C.yellow}60, inset 0 1px 0 rgba(255,255,255,0.25)`,
              display: "flex", alignItems: "center", gap: 8,
              border: "1px solid rgba(255,255,255,0.15)",
            }}>
              <span style={{ fontSize: 20 }}>{toast.icon}</span>
              <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 14, color: C.bg }}>{toast.text}</span>
            </div>
          )}

          <div style={{
            width: "100%", maxWidth: 430, minHeight: "100dvh", height: "100dvh",
            margin: "0 auto", background: C.bg, position: "relative", overflow: "hidden",
            boxShadow: `0 0 120px rgba(0,201,167,0.04)`,
            display: "flex", flexDirection: "column",
          }}>
        {/* ═══ ATMOSPHERIC BG ═══ */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
          {/* Nebula gradients */}
          <div style={{
            position: "absolute", top: "-15%", left: "-25%", width: "150%", height: "55%",
            background: `radial-gradient(ellipse at 60% 50%, ${C.purple}0D, transparent 65%)`,
            filter: "blur(80px)",
          }} />
          <div style={{
            position: "absolute", bottom: "5%", right: "-30%", width: "100%", height: "50%",
            background: `radial-gradient(ellipse at 40% 50%, ${C.mint}08, transparent 60%)`,
            filter: "blur(80px)",
          }} />
          <div style={{
            position: "absolute", top: "40%", left: "50%", width: "60%", height: "30%",
            background: `radial-gradient(ellipse, ${arena.color}06, transparent 60%)`,
            filter: "blur(60px)", transform: "translateX(-50%)",
          }} />
          <Particles />
          {/* Subtle grid overlay */}
          <div style={{
            position: "absolute", inset: 0,
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }} />
        </div>

        {/* ═══ FLASH NOTIFICATION ═══ */}
        <FlashNotification
          visible={flashVisible}
          question={flashQ}
          timeLeft={flashTime}
          onTap={() => {
            setFlashVisible(false);
            setView("flash");
            showToast("⚡", "Opening Flash Mission...");
          }}
          onDismiss={() => setFlashVisible(false)}
        />

        {/* ═══ TOP BAR ═══ */}
        <div style={{
          padding: "14px 14px 10px", position: "relative", zIndex: 10,
          flexShrink: 0,
          animation: "fadeSlideUp 0.4s ease 0.1s both",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* Avatar */}
            <div style={{
              width: 46, height: 46, borderRadius: 15,
              background: `linear-gradient(135deg, ${C.purple}35, ${C.purple}18)`,
              border: `2px solid ${C.purple}50`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 22, flexShrink: 0, cursor: "pointer",
              boxShadow: `0 4px 16px ${C.purple}25`,
            }}>🦉</div>

            {/* Name + XP */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                <span style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 16, fontWeight: 700, color: "white" }}>
                  Student
                </span>
                <div style={{
                  background: `${arena.color}18`, borderRadius: 6,
                  padding: "1px 7px", border: `1px solid ${arena.color}35`,
                }}>
                  <span style={{ fontSize: 9, fontWeight: 800, color: arena.color }}>{arena.icon} {arena.id}</span>
                </div>
              </div>
              <XPBar current={xp} max={xpMax} level={level} />
            </div>

            {/* Coins & Streak pills */}
            <div style={{ display: "flex", flexDirection: "column", gap: 4, flexShrink: 0 }}>
              <div style={{
                background: "rgba(255,255,255,0.04)", borderRadius: 10,
                padding: "4px 10px", display: "flex", alignItems: "center", gap: 4,
                border: "1px solid rgba(255,255,255,0.05)",
              }}>
                <span style={{ fontSize: 11 }}>🪙</span>
                <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 12, color: C.yellow }}>{coins}</span>
              </div>
              <div style={{
                background: "rgba(255,255,255,0.04)", borderRadius: 10,
                padding: "4px 10px", display: "flex", alignItems: "center", gap: 4,
                border: "1px solid rgba(255,255,255,0.05)",
              }}>
                <span style={{ fontSize: 11 }}>🔥</span>
                <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 12, color: C.orange }}>{streak}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ═══ SCROLLABLE BODY ═══ */}
        <div style={{
          flex: 1, minHeight: 0, overflow: view === "home" ? "auto" : "hidden",
          padding: `${flashBannerInset}px 12px 12px`, position: "relative", zIndex: 5,
          display: "flex", flexDirection: "column", gap: 12,
        }}>
          {view === "home" ? (
            <>
              {/* ── SAT Countdown ── */}
              <Glass
                glow={`${arena.color}0A`}
                animate="fadeSlideUp 0.4s ease 0.15s both"
                style={{ padding: "10px 14px", flexShrink: 0 }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, textAlign: "center", flexWrap: "wrap" }}>
                  <div style={{
                    fontSize: 10, fontWeight: 800, color: C.textDim,
                    letterSpacing: 1.2, textTransform: "uppercase",
                    lineHeight: 1,
                  }}>
                    📅 SAT
                  </div>
                  <div
                    style={{
                      fontFamily: "'Fredoka', sans-serif",
                      fontSize: 15,
                      fontWeight: 700,
                      color: "white",
                      letterSpacing: 0.2,
                      textShadow: `0 0 16px ${arena.color}22`,
                      lineHeight: 1,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {String(satCountdown.days).padStart(2, "0")}d {String(satCountdown.hours).padStart(2, "0")}h {String(satCountdown.minutes).padStart(2, "0")}m {String(satCountdown.seconds).padStart(2, "0")}s
                  </div>
                </div>
              </Glass>

              {/* ── ARENA CARD — Clash Royale center piece ── */}
              <Glass
                onClick={() => showToast("⚔️", "Entering Roadmap...")}
                glow={`${arena.color}08`}
                animate="fadeSlideUp 0.45s ease 0.25s both"
                style={{ padding: 0, minHeight: 286, overflow: "hidden", flexShrink: 0 }}
              >
                {/* Arena atmosphere */}
                <div style={{
                  position: "absolute", inset: 0,
                  background: `
                    radial-gradient(ellipse at 50% 15%, ${arena.color}12, transparent 55%),
                    radial-gradient(ellipse at 30% 80%, ${C.purple}08, transparent 50%),
                    radial-gradient(ellipse at 70% 60%, ${C.mint}06, transparent 50%)
                  `,
                }} />
                {/* Top edge glow */}
                <div style={{
                  position: "absolute", top: -1, left: "10%", right: "10%", height: 2,
                  background: `linear-gradient(90deg, transparent, ${arena.color}50, transparent)`,
                  borderRadius: 2,
                }} />

                {/* Arena Header */}
                <div style={{ padding: "16px 18px 0", position: "relative", zIndex: 2, textAlign: "center" }}>
                  <div style={{
                    display: "inline-flex", alignItems: "center", gap: 7,
                    background: `linear-gradient(135deg, ${arena.color}20, ${arena.color}08)`,
                    borderRadius: 50, padding: "5px 16px",
                    border: `1px solid ${arena.color}35`,
                    boxShadow: `0 4px 16px ${arena.color}15`,
                  }}>
                    <span style={{ fontSize: 16 }}>{arena.icon}</span>
                    <span style={{
                      fontFamily: "'Fredoka', sans-serif", fontSize: 13, fontWeight: 700,
                      color: arena.color,
                    }}>{arena.name}</span>
                  </div>
                  <div style={{
                    fontSize: 10, color: C.textDim, fontWeight: 700, marginTop: 6,
                    letterSpacing: 0.5,
                  }}>Score Range: {arena.range}</div>
                </div>

                {/* ROADMAP PATH (SVG snake) */}
                <div style={{ position: "relative", height: 182, margin: "8px 20px 0" }}>
                  {/* SVG Path */}
                  <svg
                    viewBox="0 0 100 100"
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="pg" x1="0%" y1="100%" x2="0%" y2="0%">
                        <stop offset="0%" stopColor={C.success} stopOpacity="0.5" />
                        <stop offset="45%" stopColor={C.yellow} stopOpacity="0.7" />
                        <stop offset="100%" stopColor={C.textDim} stopOpacity="0.15" />
                      </linearGradient>
                      <filter id="pglow">
                        <feGaussianBlur stdDeviation="1.5" result="b" />
                        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                      </filter>
                    </defs>
                    <path
                      d={`M ${nodes[0].x} ${nodes[0].y} C ${nodes[0].x} ${nodes[0].y - 8}, ${nodes[1].x} ${nodes[1].y + 8}, ${nodes[1].x} ${nodes[1].y} C ${nodes[1].x} ${nodes[1].y - 8}, ${nodes[2].x} ${nodes[2].y + 8}, ${nodes[2].x} ${nodes[2].y} C ${nodes[2].x} ${nodes[2].y - 8}, ${nodes[3].x} ${nodes[3].y + 8}, ${nodes[3].x} ${nodes[3].y} C ${nodes[3].x} ${nodes[3].y - 8}, ${nodes[4].x} ${nodes[4].y + 8}, ${nodes[4].x} ${nodes[4].y} C ${nodes[4].x} ${nodes[4].y - 8}, ${nodes[5].x} ${nodes[5].y + 8}, ${nodes[5].x} ${nodes[5].y}`}
                      fill="none"
                      stroke="url(#pg)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      filter="url(#pglow)"
                      strokeDasharray="4 3"
                      style={{ animation: "pathDash 2s linear infinite" }}
                    />
                  </svg>

                  {/* Nodes */}
                  {nodes.map((n) => {
                    const isBoss = n.type === "boss";
                    const sz = isBoss ? 42 : n.current ? 38 : n.done ? 30 : 28;
                    return (
                      <div
                        key={n.id}
                        style={{
                          position: "absolute",
                          left: `${n.x}%`, top: `${n.y}%`,
                          transform: "translate(-50%, -50%)",
                          textAlign: "center", zIndex: n.current ? 5 : 2,
                        }}
                      >
                        {/* Pulse ring for current */}
                        {n.current && (
                          <div style={{
                            position: "absolute",
                            left: "50%", top: "50%",
                            width: sz + 20, height: sz + 20,
                            transform: "translate(-50%, -50%)",
                            borderRadius: "50%",
                            border: `2px solid ${C.yellow}40`,
                            animation: "pulse 2s ease-in-out infinite",
                          }} />
                        )}
                        {n.current && (
                          <div style={{
                            position: "absolute",
                            left: "50%", top: "50%",
                            width: sz + 36, height: sz + 36,
                            transform: "translate(-50%, -50%)",
                            borderRadius: "50%",
                            background: `radial-gradient(circle, ${C.yellow}12, transparent 70%)`,
                          }} />
                        )}

                        <div style={{
                          width: sz, height: sz,
                          borderRadius: isBoss ? 14 : n.current ? 14 : 12,
                          background: n.done
                            ? `linear-gradient(135deg, ${C.success}50, ${C.success}25)`
                            : n.current
                            ? `linear-gradient(135deg, ${C.yellow}, ${C.orange})`
                            : "rgba(255,255,255,0.04)",
                          border: n.done
                            ? `2px solid ${C.success}60`
                            : n.current
                            ? `2px solid rgba(255,255,255,0.2)`
                            : `1.5px solid rgba(255,255,255,0.06)`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: isBoss ? 20 : n.current ? 18 : 14,
                          margin: "0 auto",
                          boxShadow: n.current
                            ? `0 4px 24px ${C.yellow}50, inset 0 1px 0 rgba(255,255,255,0.3)`
                            : n.done
                            ? `0 2px 12px ${C.success}25`
                            : "none",
                          opacity: !n.done && !n.current ? 0.3 : 1,
                          animation: n.current ? "glow 2.5s ease-in-out infinite, nodeGlow 2.5s ease-in-out infinite" : "none",
                          position: "relative", overflow: "hidden",
                        }}>
                          {/* Inner highlight for current */}
                          {n.current && <div style={{
                            position: "absolute", inset: 0, borderRadius: 14,
                            background: "linear-gradient(180deg, rgba(255,255,255,0.25) 0%, transparent 50%)",
                          }} />}
                          <span style={{ position: "relative", zIndex: 1 }}>
                            {n.done ? "✅" : !n.done && !n.current ? "🔒" : n.icon}
                          </span>
                        </div>
                        <div style={{
                          fontSize: 8, fontWeight: 800, marginTop: 3,
                          color: n.current ? C.yellow : n.done ? C.textMid : C.textDim,
                          letterSpacing: 0.3, whiteSpace: "nowrap",
                          textShadow: n.current ? `0 0 8px ${C.yellow}40` : "none",
                        }}>{n.name}</div>
                      </div>
                    );
                  })}
                </div>

                {/* ENTER ARENA BUTTON */}
                <div style={{ padding: "10px 18px 16px", position: "relative", zIndex: 2 }}>
                  <div style={{
                    background: `linear-gradient(135deg, ${C.purple}, ${C.blue})`,
                    borderRadius: 16, padding: "14px",
                    textAlign: "center",
                    fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 15, color: "white",
                    boxShadow: `0 6px 24px ${C.purple}40, inset 0 1px 0 rgba(255,255,255,0.2)`,
                    border: "1px solid rgba(255,255,255,0.1)",
                    cursor: "pointer",
                    position: "relative", overflow: "hidden",
                    letterSpacing: 0.5,
                  }}>
                    {/* Button shimmer */}
                    <div style={{
                      position: "absolute", top: 0, left: "-100%", width: "60%", height: "100%",
                      background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
                      animation: "shimmer 4s ease-in-out 1s infinite",
                    }} />
                    <span style={{ position: "relative", zIndex: 1 }}>Enter Arena ⚔️</span>
                  </div>
                </div>
              </Glass>

              {/* ── DAILY QUEST ── */}
              <Glass
                onClick={() => {
                  if (!dailyDone) {
                    setDailyDone(true);
                    showToast("📅", "+50 XP, +50 Coins!");
                  }
                }}
                glow={dailyDone ? null : `${C.yellow}08`}
                animate="fadeSlideUp 0.45s ease 0.35s both"
                style={{
                  padding: "14px 16px",
                  marginTop: 2,
                  marginBottom: 4,
                  border: dailyDone ? "1px solid rgba(255,255,255,0.04)" : `1px solid ${C.yellow}25`,
                  flexShrink: 0,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: 14,
                    background: dailyDone
                      ? "rgba(255,255,255,0.04)"
                      : `linear-gradient(135deg, ${C.yellow}20, ${C.orange}15)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 22, flexShrink: 0,
                    border: dailyDone ? "1px solid rgba(255,255,255,0.04)" : `1px solid ${C.yellow}25`,
                  }}>
                    {dailyDone ? "✅" : "🎯"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontFamily: "'Fredoka', sans-serif", fontSize: 14, fontWeight: 700,
                      color: dailyDone ? C.textDim : "white",
                    }}>
                      {dailyDone ? "Daily Quest Complete" : "Daily Quest"}
                    </div>
                    <div style={{ fontSize: 11, color: C.textDim, marginTop: 2 }}>
                      {dailyDone ? "+50 XP and +50 coins claimed" : "Answer 5 questions today → +50 XP +50 🪙"}
                    </div>
                  </div>
                  {!dailyDone && (
                    <div style={{
                      background: `linear-gradient(135deg, ${C.yellow}, ${C.orange})`,
                      borderRadius: 10, padding: "7px 14px",
                      fontSize: 10, fontWeight: 800, color: C.bg,
                      boxShadow: `0 3px 12px ${C.yellow}35`,
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}>CLAIM</div>
                  )}
                </div>
              </Glass>

              {/* ── QUICK PRACTICE SECTIONS ── */}
              <div style={{ animation: "fadeSlideUp 0.45s ease 0.45s both", marginTop: 2 }}>
                <div style={{
                  fontSize: 10, fontWeight: 800, color: C.textDim,
                  letterSpacing: 1.5, textTransform: "uppercase",
                  marginBottom: 8, paddingLeft: 4,
                }}>Quick Practice</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[
                    { icon: "📝", name: "Reading & Writing", count: 5, color: C.purple, grad: `linear-gradient(135deg, ${C.purple}, ${C.purpleDk})` },
                    { icon: "🧮", name: "Math (No Calc)", count: 5, color: C.mint, grad: `linear-gradient(135deg, ${C.mint}, ${C.mintDk})` },
                    { icon: "📊", name: "Math (Calculator)", count: 3, color: C.blue, grad: `linear-gradient(135deg, ${C.blue}, #339AF0)` },
                  ].map((s) => (
                    <Glass key={s.name} onClick={() => showToast(s.icon, `Starting ${s.name}...`)} style={{ padding: "12px 16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <div style={{
                          width: 42, height: 42, borderRadius: 14,
                          background: s.grad,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 18, flexShrink: 0,
                          boxShadow: `0 4px 16px ${s.color}30`,
                          border: "1px solid rgba(255,255,255,0.12)",
                        }}>{s.icon}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{
                            fontFamily: "'Fredoka', sans-serif", fontSize: 14, fontWeight: 700,
                            color: "white",
                          }}>{s.name}</div>
                          <div style={{ fontSize: 11, color: C.textDim, marginTop: 2 }}>{s.count} questions ready</div>
                        </div>
                        <div style={{
                          width: 28, height: 28, borderRadius: 8,
                          background: "rgba(255,255,255,0.04)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 14, color: C.textDim,
                        }}>›</div>
                      </div>
                    </Glass>
                  ))}
                </div>
              </div>

              {/* Bottom spacer */}
              <div style={{ height: 8 }} />
            </>
          ) : (
            <div style={{ flex: 1, minHeight: 0, display: "flex", paddingBottom: 8 }}>
              <Glass
                glow={view === "buddy" ? `${C.mint}08` : view === "friends" ? `${C.purple}08` : `${C.yellow}08`}
                animate="fadeSlideUp 0.35s ease both"
                style={{ flex: 1, minHeight: 0, padding: 0, overflow: "hidden", display: "flex", borderRadius: 24 }}
              >
                <div style={{ flex: 1, minHeight: 0 }}>
                  <Suspense
                    fallback={
                      <div
                        style={{
                          height: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexDirection: "column",
                          gap: 12,
                          background: C.bg,
                          color: "white",
                          padding: 20,
                        }}
                      >
                        <div
                          style={{
                            width: 36,
                            height: 36,
                            border: `3px solid ${C.bgLight}`,
                            borderTopColor: C.mint,
                            borderRadius: "50%",
                            animation: "spin 0.8s linear infinite",
                          }}
                        />
                        <div style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, color: C.textMid }}>
                          Loading...
                        </div>
                      </div>
                    }
                  >
                    {view === "buddy" && <ChatBot />}
                    {view === "friends" && <Leaderboard />}
                    {view === "flash" && <FlashMission />}
                  </Suspense>
                </div>
              </Glass>
            </div>
          )}
        </div>

        {/* ═══ BOTTOM NAV ═══ */}
        <BottomNav
          active={activeTab}
          onTap={(id) => {
            if (id === "home") {
              setView("home");
              return;
            }
            setView(id);
          }}
        />
      </div>
        </>
      )}
    </>
  );
}
