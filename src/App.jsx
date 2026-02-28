import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const C = {
  mint: "#00C9A7",
  mintDk: "#00A88A",
  coral: "#FF6B6B",
  purple: "#845EF7",
  yellow: "#FFD93D",
  orange: "#FF922B",
  blue: "#4DABF7",
  pink: "#F06595",
  bg: "#0F1129",
  bgCard: "#1A1D3A",
  bgLight: "#252850",
  text: "#FFFFFF",
  textDim: "#8B8FAE",
  success: "#22C55E",
  danger: "#EF4444",
};

const ACT_SECTIONS = [
  {
    id: "english",
    icon: "EN",
    name: "English",
    color: C.mint,
    gradient: "linear-gradient(135deg, #00C9A7, #00E5C4)",
    pace: "36 sec/question",
    predicted: 28,
  },
  {
    id: "math",
    icon: "MA",
    name: "Math",
    color: C.purple,
    gradient: "linear-gradient(135deg, #845EF7, #B197FC)",
    pace: "60 sec/question",
    predicted: 26,
  },
  {
    id: "reading",
    icon: "RD",
    name: "Reading",
    color: C.coral,
    gradient: "linear-gradient(135deg, #FF6B6B, #FF8E8E)",
    pace: "52.5 sec/question",
    predicted: 27,
  },
  {
    id: "science",
    icon: "SC",
    name: "Science",
    color: C.orange,
    gradient: "linear-gradient(135deg, #FF922B, #FFB366)",
    pace: "52.5 sec/question",
    predicted: 25,
  },
];

const ACT_QUESTIONS = {
  english: [
    {
      question: "The committee, who meets every Thursday, [has decided] to postpone the vote.",
      options: ["NO CHANGE", "have decided", "deciding", "had decide"],
      correct: 0,
      explanation: "The true subject is 'committee,' which is singular here, so 'has decided' is correct.",
      steps: [
        "Cross out the phrase between commas.",
        "Read the core sentence: 'The committee has decided to postpone the vote.'",
        "Match the verb to 'committee,' which is singular.",
      ],
      difficulty: "usage",
      gameType: "Passage Fix",
      strategyTip: "On ACT English, isolate the core sentence before fixing grammar. Nearby nouns often try to trick you.",
      timeLimit: 40,
    },
    {
      question: "Which choice best links two contrasting ideas in a passage?",
      options: ["However,", "For example,", "Similarly,", "As a result,"],
      correct: 0,
      explanation: "'However' signals contrast, which matches the shift from improvement to continuing struggle.",
      steps: [
        "Check the relationship between the two ideas.",
        "A contrast needs a contrast transition.",
        "Choose the option that matches the logic, not just the smartest-sounding word.",
      ],
      difficulty: "rhetoric",
      gameType: "Rhetoric Rush",
      strategyTip: "On ACT English rhetorical questions, match the transition to the logic between ideas, not to which word sounds smartest.",
      timeLimit: 35,
    },
    {
      question: "If a sentence is already clear and correct, which option is often best on ACT English?",
      options: ["NO CHANGE", "The longest available rewrite", "The answer with the most punctuation", "The answer that sounds most formal"],
      correct: 0,
      explanation: "NO CHANGE is often correct when the original sentence already works.",
      steps: [
        "Test the original sentence first.",
        "Check grammar, clarity, and concision.",
        "If it already works, keep it.",
      ],
      difficulty: "usage",
      gameType: "Flash Grammar",
      strategyTip: "Students under-pick NO CHANGE. Treat it like a normal answer choice because it is correct surprisingly often.",
      timeLimit: 30,
    },
  ],
  math: [
    {
      question: "A circular garden has radius 8 feet. Which formula should you use first to find how much sod covers it?",
      options: ["A = pi r^2", "C = 2 pi r", "V = pi r^2 h", "A = 1/2bh"],
      correct: 0,
      explanation: "The problem asks for area, so use the area of a circle.",
      steps: [
        "Identify what the question is asking for.",
        "The inside of a circle is area, not perimeter.",
        "Use the circle area formula because the ACT gives no formula sheet.",
      ],
      difficulty: "formula",
      gameType: "Formula Recall",
      strategyTip: "On ACT Math, memorize formulas well enough that you can name the right one before doing any arithmetic.",
      timeLimit: 15,
    },
    {
      question: "Solve: x^2 - 9 = 0",
      options: ["x = 3 or x = -3", "x = 9", "x = 0", "x = 3 only"],
      correct: 0,
      explanation: "Set x^2 equal to 9, then take both square roots. That gives x = 3 and x = -3.",
      steps: [
        "Add 9 to both sides so x^2 = 9.",
        "Take the square root of both sides.",
        "Remember both positive and negative square roots.",
      ],
      difficulty: "middle",
      gameType: "Speed Solve",
      strategyTip: "ACT Math has no guessing penalty. If algebra starts taking too long, make your best move and keep the section moving.",
      timeLimit: 35,
    },
    {
      question: "A line passes through (2, 5) and (6, 13). What is the slope?",
      options: ["2", "3", "4", "8"],
      correct: 0,
      explanation: "Slope = (13 - 5) / (6 - 2) = 8 / 4 = 2.",
      steps: [
        "Use the slope formula.",
        "Subtract y-values and x-values carefully.",
        "Simplify the fraction.",
      ],
      difficulty: "early",
      gameType: "Speed Solve",
      strategyTip: "Early ACT Math questions should be fast. Banking time here protects you later when the section gets harder.",
      timeLimit: 35,
    },
  ],
  reading: [
    {
      question: "Which choice best states the main idea of the passage?",
      options: [
        "Cramming is the fastest strategy.",
        "Daily review improved memory more than one long session.",
        "Students should never study in groups.",
        "The passage is mainly about sleep schedules.",
      ],
      correct: 1,
      explanation: "The passage contrasts short daily review with cramming and says daily review worked better.",
      steps: [
        "Find the main contrast in the sentence.",
        "Ignore answer choices that add new ideas.",
        "Pick the choice that restates the central point.",
      ],
      difficulty: "main idea",
      gameType: "Passage Snap",
      strategyTip: "ACT Reading rewards clean paraphrases of the main idea. Wrong answers often recycle passage words but twist the meaning.",
      timeLimit: 55,
    },
    {
      question: "Which choice best describes Mara at this moment?",
      options: ["She is eager to perform.", "She feels confident and relaxed.", "She is nervous about what she is about to do.", "She is angry that practice was delayed."],
      correct: 2,
      explanation: "Mara pauses and feels uncertain, which strongly suggests nervousness.",
      steps: [
        "Look for emotion words and actions in the passage.",
        "Mara pauses and her speech feels 'small and uncertain.'",
        "That evidence supports nervousness, not confidence or anger.",
      ],
      difficulty: "inference",
      gameType: "Passage Snap",
      strategyTip: "On ACT Reading inference questions, use the strongest feeling the text actually supports. Do not invent extra drama.",
      timeLimit: 40,
    },
    {
      question: "According to the passage, why do mosses survive dry periods?",
      options: [
        "They store large amounts of water.",
        "They reduce biological activity until moisture returns.",
        "They grow deeper roots during dry months.",
        "They absorb water only at night.",
      ],
      correct: 1,
      explanation: "The passage directly states that mosses survive dry periods by slowing biological activity until moisture returns.",
      steps: [
        "Find the exact sentence that answers the question.",
        "Read what the passage says literally before inferring.",
        "Pick the answer that restates the text with the least distortion.",
      ],
      difficulty: "detail",
      gameType: "Passage Snap",
      strategyTip: "ACT detail questions are usually direct. Go back to the text and avoid answers that merely sound scientific.",
      timeLimit: 45,
    },
  ],
  science: [
    {
      question: "Based on the data, which statement is best supported?",
      options: [
        "Light had no effect on growth.",
        "Plants in full shade grew the most.",
        "Greater light exposure led to greater growth in this experiment.",
        "The plants stopped growing after week 2.",
      ],
      correct: 2,
      explanation: "The heights increase as light increases, so more light meant more growth here.",
      steps: [
        "Read the values directly from the table.",
        "Compare the three conditions.",
        "Choose the answer that matches the pattern without extra assumptions.",
      ],
      difficulty: "data",
      gameType: "Data Crunch",
      strategyTip: "ACT Science is mostly graph and table reading. The safest answers are usually the ones you can point to directly in the data.",
      timeLimit: 50,
    },
    {
      question: "Which new finding most strongly supports Scientist 2?",
      options: [
        "The climate changed gradually over time.",
        "Large mammal populations dropped quickly after humans arrived.",
        "Some areas stayed cold for longer.",
        "Several mammals lived near rivers.",
      ],
      correct: 1,
      explanation: "A sharp decline after human arrival directly supports the hunting explanation.",
      steps: [
        "Identify what Scientist 2 claims.",
        "Look for evidence tied to human arrival.",
        "Choose the answer that directly backs that claim.",
      ],
      difficulty: "viewpoints",
      gameType: "Viewpoint Clash",
      strategyTip: "On conflicting viewpoints, the best evidence usually targets the exact point of disagreement between the scientists.",
      timeLimit: 55,
    },
    {
      question: "In this experiment, which is the independent variable?",
      options: [
        "Plant height after 2 weeks",
        "Whether the plants received fertilizer",
        "The type of ruler used to measure height",
        "The final conclusion written by the researcher",
      ],
      correct: 1,
      explanation: "The independent variable is what the researcher changes, which here is whether the plants receive fertilizer.",
      steps: [
        "Ask what the experimenter intentionally changed between groups.",
        "Here, fertilizer is the manipulated condition.",
        "The measured outcome, plant height, is the dependent variable.",
      ],
      difficulty: "research",
      gameType: "Data Crunch",
      strategyTip: "For ACT Science research summaries, label the independent variable, dependent variable, and controls immediately.",
      timeLimit: 35,
    },
  ],
};

const ROADMAP_LEVELS = [
  { id: 1, name: "English Warm-Up", icon: "EN", type: "lesson", xpReward: 50 },
  { id: 2, name: "NO CHANGE Drill", icon: "OK", type: "lesson", xpReward: 50 },
  { id: 3, name: "Math Formula Forge", icon: "FX", type: "challenge", xpReward: 75 },
  { id: 4, name: "Reading Snap", icon: "RD", type: "lesson", xpReward: 60 },
  { id: 5, name: "Science Data Room", icon: "SC", type: "lesson", xpReward: 60 },
  { id: 6, name: "Grammar Dragon", icon: "B1", type: "boss", xpReward: 140 },
  { id: 7, name: "Late Math Push", icon: "M2", type: "lesson", xpReward: 70 },
  { id: 8, name: "Pacing Gauntlet", icon: "TM", type: "challenge", xpReward: 90 },
  { id: 9, name: "ACT Composite Climb", icon: "36", type: "lesson", xpReward: 80 },
  { id: 10, name: "Flash Boss Run", icon: "FB", type: "boss", xpReward: 180 },
];

const ACHIEVEMENTS = [
  { id: "first_flash", icon: "FL", name: "Flash Student", desc: "Answer your first flash question", unlocked: true },
  { id: "streak_3", icon: "ST", name: "On Pace", desc: "3-day streak", unlocked: true },
  { id: "streak_7", icon: "WK", name: "Week Warrior", desc: "7-day streak", unlocked: false },
  { id: "no_change", icon: "NC", name: "If It Ain't Broke", desc: "Pick NO CHANGE correctly 10 times", unlocked: false },
  { id: "formula", icon: "FM", name: "Formula Machine", desc: "Master 10 formulas", unlocked: false },
  { id: "combo5", icon: "CB", name: "Combo Master", desc: "5x combo streak", unlocked: false },
  { id: "score30", icon: "30", name: "Scholar Track", desc: "Predicted composite reaches 30", unlocked: false },
  { id: "boss", icon: "BS", name: "Boss Slayer", desc: "Beat the Grammar Dragon", unlocked: false },
];

const SHOP_ITEMS = [
  { id: "5050", icon: "50", name: "50/50", desc: "Remove 2 wrong answers", price: 70, type: "powerup" },
  { id: "freeze", icon: "FR", name: "Time Freeze", desc: "Pause timer for 15 seconds", price: 90, type: "powerup" },
  { id: "hint", icon: "HP", name: "ACT Hint", desc: "Show a strategy tip", price: 60, type: "powerup" },
  { id: "xp2x", icon: "2X", name: "2x XP Boost", desc: "Double XP for one run", price: 120, type: "powerup" },
  { id: "shield", icon: "SH", name: "Pace Shield", desc: "Block one heart loss", price: 100, type: "powerup" },
  { id: "hat_scholar", icon: "SC", name: "Scholar Cap", desc: "Academic flex", price: 220, type: "cosmetic" },
  { id: "hat_crown", icon: "CR", name: "36 Crown", desc: "Built for high scorers", price: 320, type: "cosmetic" },
  { id: "trail_flash", icon: "FL", name: "Flash Trail", desc: "Notification spark trail", price: 260, type: "cosmetic" },
  { id: "trail_fire", icon: "FR", name: "Fire Trail", desc: "Combo effect trail", price: 280, type: "cosmetic" },
];

const LEADERBOARD = [
  { name: "ACTAce34", xp: 4820, level: 12, avatar: "AX" },
  { name: "NoChangeNinja", xp: 4350, level: 11, avatar: "NC" },
  { name: "FormulaMachine", xp: 3900, level: 10, avatar: "FM" },
  { name: "PassagePilot", xp: 3200, level: 9, avatar: "PP" },
  { name: "DataCruncher", xp: 2800, level: 8, avatar: "DC" },
  { name: "PacingPro", xp: 2400, level: 7, avatar: "PR" },
];

const AVATARS = [
  { id: 0, emoji: "A+", name: "Buddy", color: "#845EF7" },
  { id: 1, emoji: "36", name: "Perfect", color: "#FF922B" },
  { id: 2, emoji: "EN", name: "Editor", color: "#00C9A7" },
  { id: 3, emoji: "MA", name: "Solver", color: "#4DABF7" },
  { id: 4, emoji: "RD", name: "Reader", color: "#F06595" },
  { id: 5, emoji: "SC", name: "Analyst", color: "#FFD93D" },
];

const WEEKLY_STATS = [
  { day: "Mon", xp: 24 },
  { day: "Tue", xp: 26 },
  { day: "Wed", xp: 25 },
  { day: "Thu", xp: 27 },
  { day: "Fri", xp: 24 },
  { day: "Sat", xp: 28 },
  { day: "Sun", xp: 27 },
];

const MONTHLY_PROGRESS = [
  { week: "W1", score: 23 },
  { week: "W2", score: 24 },
  { week: "W3", score: 25 },
  { week: "W4", score: 27 },
];

function BuddyMascot({ size = 80, expression = "happy", animate = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={animate ? { animation: "mascotBounce 2s ease-in-out infinite" } : {}}
    >
      <defs>
        <radialGradient id="bodyG" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#00E5C4" />
          <stop offset="100%" stopColor="#00A88A" />
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="62" rx="30" ry="28" fill="url(#bodyG)" />
      <ellipse cx="50" cy="68" rx="20" ry="18" fill="#B2F5EA" opacity="0.6" />
      <circle cx="50" cy="35" r="24" fill="url(#bodyG)" />
      <circle cx="38" cy="30" r="10" fill="white" />
      <circle cx="62" cy="30" r="10" fill="white" />
      <circle cx={expression === "happy" ? 40 : expression === "excited" ? 41 : 38} cy="30" r="5" fill="#1A1A2E" />
      <circle cx={expression === "happy" ? 64 : expression === "excited" ? 65 : 62} cy="30" r="5" fill="#1A1A2E" />
      <circle cx="41" cy="28" r="2" fill="white" />
      <circle cx="65" cy="28" r="2" fill="white" />
      {expression === "happy" && (
        <path d="M 40 42 Q 50 52 60 42" stroke="#1A1A2E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      )}
      {expression === "excited" && <ellipse cx="50" cy="44" rx="7" ry="5" fill="#1A1A2E" />}
      {expression === "thinking" && (
        <path d="M 43 44 Q 50 40 57 44" stroke="#1A1A2E" strokeWidth="2" fill="none" strokeLinecap="round" />
      )}
      {expression === "sad" && (
        <path d="M 42 46 Q 50 40 58 46" stroke="#1A1A2E" strokeWidth="2" fill="none" strokeLinecap="round" />
      )}
      <polygon points="50,10 22,22 50,16 78,22" fill="#1A1A2E" />
      <rect x="32" y="16" width="36" height="5" rx="2" fill="#1A1A2E" />
      <line x1="73" y1="22" x2="78" y2="32" stroke="#1A1A2E" strokeWidth="2" />
      <circle cx="79" cy="33" r="3" fill={C.yellow} />
      <ellipse cx="38" cy="90" rx="11" ry="5" fill={C.orange} />
      <ellipse cx="62" cy="90" rx="11" ry="5" fill={C.orange} />
      <ellipse cx="18" cy="58" rx="8" ry="16" fill="#00B89A" transform="rotate(-15 18 58)" />
      <ellipse cx="82" cy="58" rx="8" ry="16" fill="#00B89A" transform="rotate(15 82 58)" />
    </svg>
  );
}

function Confetti({ active }) {
  if (!active) return null;

  const particles = Array.from({ length: 32 }, (_, index) => ({
    id: index,
    left: `${5 + (index * 3) % 90}%`,
    delay: `${(index % 6) * 0.08}s`,
    color: [C.mint, C.coral, C.purple, C.yellow, C.orange, C.blue][index % 6],
  }));

  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9999 }}>
      {particles.map((particle) => (
        <div
          key={particle.id}
          style={{
            position: "absolute",
            left: particle.left,
            top: "-16px",
            width: 8,
            height: 12,
            borderRadius: 4,
            background: particle.color,
            animation: `confettiFall 1.8s ease-in ${particle.delay} forwards`,
          }}
        />
      ))}
    </div>
  );
}

function XPBar({ current, max, level }) {
  const pct = Math.min((current / max) * 100, 100);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, width: "100%" }}>
      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${C.purple}, ${C.mint})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontWeight: 800,
          fontSize: 14,
          fontFamily: "'Fredoka', sans-serif",
          flexShrink: 0,
          boxShadow: `0 2px 10px ${C.purple}40`,
        }}
      >
        {level}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ height: 12, borderRadius: 10, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
          <div
            style={{
              height: "100%",
              width: `${pct}%`,
              borderRadius: 10,
              background: `linear-gradient(90deg, ${C.mint}, ${C.yellow})`,
              transition: "width 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          />
        </div>
      </div>
      <span style={{ fontSize: 11, color: C.textDim, fontWeight: 700, flexShrink: 0 }}>
        {current}/{max}
      </span>
    </div>
  );
}

function BottomNav({ active, onNavigate }) {
  const tabs = [
    { id: "home", icon: "HM", label: "Home" },
    { id: "roadmap", icon: "MP", label: "Journey" },
    { id: "leaderboard", icon: "RK", label: "Ranks" },
    { id: "stats", icon: "ST", label: "Stats" },
    { id: "character", icon: "ME", label: "Profile" },
  ];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-around",
        padding: "8px 0 12px",
        background: C.bgCard,
        borderTop: `1px solid ${C.bgLight}`,
      }}
    >
      {tabs.map((tab) => (
        <div
          key={tab.id}
          onClick={() => onNavigate(tab.id)}
          style={{
            textAlign: "center",
            cursor: "pointer",
            transition: "transform 0.15s",
          }}
          onMouseEnter={(event) => {
            event.currentTarget.style.transform = "scale(1.08)";
          }}
          onMouseLeave={(event) => {
            event.currentTarget.style.transform = "scale(1)";
          }}
        >
          <div style={{ fontSize: 16, opacity: active === tab.id ? 1 : 0.45, color: active === tab.id ? C.mint : C.textDim }}>
            {tab.icon}
          </div>
          <div style={{ fontSize: 9, fontWeight: 700, marginTop: 3, color: active === tab.id ? C.mint : C.textDim }}>
            {tab.label}
          </div>
          {active === tab.id && (
            <div
              style={{
                width: 4,
                height: 4,
                borderRadius: "50%",
                background: C.mint,
                margin: "3px auto 0",
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function Btn({ children, color = C.mint, onClick, small = false }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: `linear-gradient(135deg, ${color}, ${color}CC)`,
        color: "white",
        textAlign: "center",
        padding: small ? "10px 20px" : "14px 0",
        borderRadius: 50,
        fontFamily: "'Fredoka', sans-serif",
        fontWeight: 700,
        fontSize: small ? 13 : 16,
        cursor: "pointer",
        boxShadow: `0 4px 16px ${color}40`,
        transition: "transform 0.15s",
        display: small ? "inline-block" : "block",
      }}
      onMouseEnter={(event) => {
        event.currentTarget.style.transform = "scale(1.03)";
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.transform = "scale(1)";
      }}
    >
      {children}
    </div>
  );
}

function miniLineChart(data) {
  const max = Math.max(...data.map((item) => item.score), 1);
  return data.map((item, index) => (
    <div key={item.week} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ width: "100%", height: 80, display: "flex", alignItems: "flex-end" }}>
        <div
          style={{
            width: "100%",
            height: `${(item.score / max) * 100}%`,
            borderRadius: "10px 10px 4px 4px",
            background: index === data.length - 1 ? C.mint : C.purple,
            opacity: index === data.length - 1 ? 1 : 0.75,
          }}
        />
      </div>
      <span style={{ fontSize: 10, color: C.textDim, fontWeight: 700 }}>{item.week}</span>
    </div>
  ));
}

function getFallbackReply(text) {
  const lower = text.toLowerCase();
  if (lower.includes("no change")) {
    return "Treat NO CHANGE like a real answer. If the sentence is already correct and clear, leaving it alone is often the best move.";
  }
  if (lower.includes("formula")) {
    return "ACT Math gives no formula sheet, so train recall first. The fastest point gains come from recognizing the formula before solving.";
  }
  if (lower.includes("science")) {
    return "ACT Science is mostly data reading. Focus on axes, table values, variables, and what the experiment actually measured.";
  }
  if (lower.includes("reading")) {
    return "Use passage type strategy. For detail questions, go back to the exact line area instead of rereading the entire passage.";
  }
  if (lower.includes("pace") || lower.includes("time")) {
    return "Pacing is the hidden skill on the ACT. Fast early questions create the time you need for late hard ones.";
  }
  return "I can help with English, Math, Reading, or Science. Ask me for a quick ACT strategy, not just the answer.";
}

export default function StudyBuddy() {
  const [screen, setScreen] = useState("splash");
  const [selectedSection, setSelectedSection] = useState("english");
  const [questions, setQuestions] = useState(ACT_QUESTIONS.english);
  const [selectedMode, setSelectedMode] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [xp, setXP] = useState(120);
  const [totalXP, setTotalXP] = useState(1540);
  const [level, setLevel] = useState(5);
  const [streak] = useState(4);
  const [coins, setCoins] = useState(520);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [studyStep, setStudyStep] = useState(0);
  const [timeLeft, setTimeLeft] = useState(null);
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [xpGain, setXpGain] = useState(null);
  const [hearts, setHearts] = useState(5);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [inventory, setInventory] = useState({ "5050": 1, freeze: 0, hint: 1, xp2x: 0, shield: 1 });
  const [ownedCosmetics, setOwnedCosmetics] = useState(["hat_scholar"]);
  const [equippedHat, setEquippedHat] = useState("hat_scholar");
  const [equippedTrail, setEquippedTrail] = useState(null);
  const [roadmapProgress] = useState(3);
  const [shopTab, setShopTab] = useState("powerup");
  const [chatMessages, setChatMessages] = useState([
    {
      role: "buddy",
      text: "Hey! I'm Buddy, your ACT prep sidekick. Ask me for a quick strategy for any section.",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [usedPowerups, setUsedPowerups] = useState({});
  const [xpBoost, setXpBoost] = useState(false);
  const [dailyClaimed, setDailyClaimed] = useState(false);
  const [showAchievement, setShowAchievement] = useState(null);
  const [hiddenOptions, setHiddenOptions] = useState([]);
  const [showHint, setShowHint] = useState(false);
  const [frozen, setFrozen] = useState(false);
  const [flashCount, setFlashCount] = useState(8);
  const chatEndRef = useRef(null);
  const timerRef = useRef(null);

  const xpForLevel = level * 220;

  const predictedComposite = useMemo(() => {
    const values = ACT_SECTIONS.map((section) => section.predicted);
    return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
  }, []);

  useEffect(() => {
    if (screen === "splash") {
      const timer = setTimeout(() => nav("home"), 2600);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [screen]);

  useEffect(() => {
    const isTimedMode = selectedMode === "test" || selectedMode === "flash";
    if (screen === "play" && isTimedMode && timeLeft > 0 && !frozen) {
      timerRef.current = setTimeout(() => setTimeLeft((current) => current - 1), 1000);
      return () => clearTimeout(timerRef.current);
    }
    if (timeLeft === 0 && isTimedMode) {
      nav("results");
    }
    return undefined;
  }, [timeLeft, selectedMode, screen, frozen]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const nav = (to) => {
    setScreen(to);
    if (["home", "roadmap", "leaderboard", "stats", "character"].includes(to)) {
      setActiveTab(to);
    }
  };

  const selectSection = (sectionId) => {
    setSelectedSection(sectionId);
    setQuestions(ACT_QUESTIONS[sectionId]);
  };

  const addXP = useCallback(
    (amount) => {
      const applied = xpBoost ? amount * 2 : amount;
      setXpGain(`+${applied} XP`);
      setTimeout(() => setXpGain(null), 1200);
      const newXP = xp + applied;
      if (newXP >= xpForLevel) {
        setXP(newXP - xpForLevel);
        setLevel((value) => value + 1);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2200);
      } else {
        setXP(newXP);
      }
      setTotalXP((value) => value + applied);
    },
    [xp, xpBoost, xpForLevel],
  );

  const usePowerup = (id) => {
    if (!inventory[id] || usedPowerups[id]) return;
    setInventory((value) => ({ ...value, [id]: value[id] - 1 }));
    setUsedPowerups((value) => ({ ...value, [id]: true }));
    if (id === "5050") {
      const q = questions[currentQ];
      const wrong = q.options.map((_, index) => index).filter((index) => index !== q.correct);
      setHiddenOptions(wrong.sort(() => Math.random() - 0.5).slice(0, 2));
    }
    if (id === "freeze") {
      setFrozen(true);
      setTimeout(() => setFrozen(false), 15000);
    }
    if (id === "hint") setShowHint(true);
    if (id === "xp2x") setXpBoost(true);
    if (id === "shield") setHearts((value) => Math.min(value + 1, 5));
  };

  const handleAnswer = (index) => {
    if (answered !== null) return;
    setAnswered(index);
    const currentQuestion = questions[currentQ];
    const correct = index === currentQuestion.correct;

    if (correct) {
      const newCombo = combo + 1;
      setScore((value) => value + 1);
      setCombo(newCombo);
      if (newCombo > maxCombo) setMaxCombo(newCombo);
      addXP(25 + Math.min(newCombo - 1, 4) * 5);
      setCoins((value) => value + 10 + (newCombo >= 3 ? 5 : 0));
      if (selectedMode === "adventure" || selectedMode === "flash") {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 1200);
      }
    } else {
      setCombo(0);
      if (selectedMode === "adventure") {
        setHearts((value) => Math.max(value - 1, 0));
      }
    }
  };

  const nextQuestion = () => {
    if (currentQ + 1 >= questions.length || (selectedMode === "adventure" && hearts === 0)) {
      nav("results");
    } else {
      setCurrentQ((value) => value + 1);
      setAnswered(null);
      setStudyStep(0);
      setHiddenOptions([]);
      setShowHint(false);
      setUsedPowerups((value) => ({ ...value, "5050": false, hint: false }));
    }
  };

  const startMode = (mode) => {
    const sourceQuestions = [...ACT_QUESTIONS[selectedSection]];
    setSelectedMode(mode);
    setCurrentQ(0);
    setScore(0);
    setAnswered(null);
    setStudyStep(0);
    setHearts(5);
    setCombo(0);
    setMaxCombo(0);
    setUsedPowerups({});
    setHiddenOptions([]);
    setShowHint(false);
    setXpBoost(false);
    setFrozen(false);
    if (mode === "flash") {
      const picked = sourceQuestions[Math.floor(Math.random() * sourceQuestions.length)];
      setQuestions([picked]);
      setTimeLeft(picked.timeLimit || 40);
    } else {
      setQuestions(sourceQuestions);
      setTimeLeft(mode === "test" ? Math.max(sourceQuestions.length * 42, 60) : null);
    }
    nav("play");
  };

  const goHome = () => {
    setQuestions(ACT_QUESTIONS[selectedSection]);
    nav("home");
    setSelectedMode(null);
    setActiveTab("home");
  };

  const formatTime = (seconds) => `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, "0")}`;

  const sendChat = async () => {
    if (!chatInput.trim()) return;
    const message = chatInput.trim();
    setChatInput("");
    setChatMessages((value) => [...value, { role: "user", text: message }]);
    setChatLoading(true);

    setTimeout(() => {
      setChatMessages((value) => [...value, { role: "buddy", text: getFallbackReply(message) }]);
      setChatLoading(false);
    }, 500);
  };

  const buyItem = (item) => {
    const owned = ownedCosmetics.includes(item.id);
    if (item.type === "cosmetic" && owned) {
      if (item.id.startsWith("hat_")) setEquippedHat(item.id);
      if (item.id.startsWith("trail_")) setEquippedTrail(item.id);
      return;
    }

    if (coins < item.price) return;
    setCoins((value) => value - item.price);

    if (item.type === "powerup") {
      setInventory((value) => ({ ...value, [item.id]: (value[item.id] || 0) + 1 }));
    } else {
      setOwnedCosmetics((value) => [...value, item.id]);
      if (item.id.startsWith("hat_")) setEquippedHat(item.id);
      if (item.id.startsWith("trail_")) setEquippedTrail(item.id);
    }
  };

  const renderSplash = () => (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: `linear-gradient(180deg, ${C.bg} 0%, #1A0F3C 100%)`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {Array.from({ length: 18 }, (_, index) => (
        <div
          key={index}
          style={{
            position: "absolute",
            width: 3,
            height: 3,
            borderRadius: "50%",
            background: "white",
            left: `${(index * 13) % 100}%`,
            top: `${(index * 17) % 100}%`,
            opacity: 0.25 + (index % 4) * 0.12,
            animation: `pulse ${1 + (index % 3)}s ease-in-out ${(index % 5) * 0.1}s infinite`,
          }}
        />
      ))}
      <div style={{ animation: "popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards", position: "relative" }}>
        <BuddyMascot size={128} expression="excited" animate />
        <div style={{ position: "absolute", top: -8, right: -8, fontSize: 18, color: C.yellow }}>FX</div>
      </div>
      <h1
        style={{
          fontFamily: "'Fredoka', sans-serif",
          fontSize: 40,
          fontWeight: 700,
          color: "white",
          marginTop: 16,
          animation: "slideUp 0.8s ease 0.3s both",
          letterSpacing: -1,
        }}
      >
        ACT Buddy
      </h1>
      <p style={{ color: C.textDim, fontSize: 15, fontWeight: 600, animation: "slideUp 0.8s ease 0.5s both" }}>
        Flash questions + game loops for ACT prep
      </p>
      <div
        style={{
          marginTop: 40,
          width: 44,
          height: 44,
          border: `3px solid ${C.bgLight}`,
          borderTopColor: C.mint,
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
        }}
      />
    </div>
  );

  const renderHome = () => (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: C.bg }}>
      <div
        style={{
          background: `linear-gradient(135deg, ${C.bgCard}, ${C.bgLight})`,
          padding: "18px 20px 26px",
          borderRadius: "0 0 28px 28px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -40,
            right: -40,
            width: 140,
            height: 140,
            borderRadius: "50%",
            background: `${C.mint}08`,
          }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p style={{ fontSize: 12, color: C.textDim, fontWeight: 600 }}>Your ACT grind, gamified</p>
            <h2 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 22, fontWeight: 700, color: "white" }}>
              Student
            </h2>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                background: C.bgLight,
                borderRadius: 50,
                padding: "5px 12px",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span style={{ fontSize: 12, color: C.yellow, fontWeight: 800 }}>CO</span>
              <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 14, color: C.yellow }}>
                {coins}
              </span>
            </div>
            <div
              onClick={() => nav("character")}
              style={{
                cursor: "pointer",
                width: 46,
                height: 46,
                borderRadius: "50%",
                background: avatar.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                fontWeight: 800,
                boxShadow: `0 2px 12px ${avatar.color}40`,
                border: "2px solid rgba(255,255,255,0.2)",
              }}
            >
              {avatar.emoji}
            </div>
          </div>
        </div>
        <div style={{ marginTop: 14 }}>
          <XPBar current={xp} max={xpForLevel} level={level} />
        </div>
      </div>

      <div style={{ flex: 1, overflow: "auto", padding: "14px 16px 0" }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          {[
            { icon: "ST", val: `${streak} days`, label: "Streak" },
            { icon: "XP", val: totalXP, label: "Total XP" },
            { icon: "36", val: predictedComposite, label: "Predicted" },
          ].map((stat, index) => (
            <div
              key={index}
              style={{
                flex: 1,
                background: C.bgCard,
                borderRadius: 16,
                padding: "10px 6px",
                textAlign: "center",
                border: `1px solid ${C.bgLight}`,
              }}
            >
              <div style={{ fontSize: 14, color: C.mint, fontWeight: 800 }}>{stat.icon}</div>
              <div style={{ fontSize: 15, fontWeight: 800, color: "white", fontFamily: "'Fredoka', sans-serif" }}>{stat.val}</div>
              <div style={{ fontSize: 9, color: C.textDim, fontWeight: 600 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        <div
          style={{
            background: `linear-gradient(135deg, ${C.mint}26, ${C.blue}18)`,
            borderRadius: 20,
            padding: 18,
            marginBottom: 14,
            border: `1px solid ${C.mint}30`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <BuddyMascot size={48} expression="excited" />
            <div style={{ flex: 1 }}>
              <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 16, color: "white" }}>Flash Questions</h4>
              <p style={{ fontSize: 11, color: C.textDim }}>
                Random ACT reps built to feel like quick notification drops.
              </p>
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <input type="range" min="3" max="20" value={flashCount} onChange={(event) => setFlashCount(Number(event.target.value))} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4, fontSize: 11, color: C.textDim }}>
              <span>3</span>
              <strong style={{ color: C.mint }}>{flashCount} per day</strong>
              <span>20</span>
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <Btn onClick={() => startMode("flash")} color={C.mint}>
              Start Flash Question
            </Btn>
          </div>
        </div>

        <div
          onClick={() => {
            if (!dailyClaimed) {
              setDailyClaimed(true);
              addXP(50);
              setCoins((value) => value + 50);
              setShowAchievement({ icon: "DY", name: "Daily Challenge Done" });
              setTimeout(() => setShowAchievement(null), 1800);
            }
          }}
          style={{
            background: dailyClaimed ? C.bgCard : `linear-gradient(135deg, ${C.yellow}22, ${C.orange}22)`,
            borderRadius: 16,
            padding: "14px 18px",
            marginBottom: 14,
            cursor: dailyClaimed ? "default" : "pointer",
            border: dailyClaimed ? `1px solid ${C.bgLight}` : `1px solid ${C.yellow}44`,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div style={{ fontSize: 22, color: dailyClaimed ? C.success : C.yellow, fontWeight: 800 }}>{dailyClaimed ? "OK" : "DY"}</div>
          <div style={{ flex: 1 }}>
            <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 14, color: dailyClaimed ? C.textDim : C.yellow, fontWeight: 700 }}>
              {dailyClaimed ? "Daily Challenge Claimed" : "Daily Challenge"}
            </h4>
            <p style={{ fontSize: 11, color: C.textDim }}>
              {dailyClaimed ? "+50 XP and +50 coins earned" : "Answer one flash drop on pace and claim rewards"}
            </p>
          </div>
          {!dailyClaimed && <div style={{ background: C.yellow, borderRadius: 8, padding: "4px 10px", fontSize: 11, fontWeight: 800, color: C.bg }}>CLAIM</div>}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
          {[
            { icon: "SP", label: "Shop", screen: "shop", color: C.pink },
            { icon: "CH", label: "Chat Buddy", screen: "chat", color: C.blue },
            { icon: "AC", label: "Achievements", screen: "achievements", color: C.yellow },
            { icon: "MP", label: "Journey Map", screen: "roadmap", color: C.purple },
          ].map((action, index) => (
            <div
              key={index}
              onClick={() => nav(action.screen)}
              style={{
                background: C.bgCard,
                borderRadius: 16,
                padding: "14px",
                cursor: "pointer",
                border: `1px solid ${C.bgLight}`,
                display: "flex",
                alignItems: "center",
                gap: 10,
                transition: "transform 0.15s, border-color 0.2s",
              }}
              onMouseEnter={(event) => {
                event.currentTarget.style.transform = "scale(1.03)";
                event.currentTarget.style.borderColor = `${action.color}55`;
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.transform = "scale(1)";
                event.currentTarget.style.borderColor = C.bgLight;
              }}
            >
              <div style={{ fontSize: 16, color: action.color, fontWeight: 800 }}>{action.icon}</div>
              <span style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 13, fontWeight: 700, color: "white" }}>
                {action.label}
              </span>
            </div>
          ))}
        </div>

        <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 14, color: "white", marginBottom: 10 }}>ACT Section Practice</h4>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
          {ACT_SECTIONS.map((section) => (
            <div
              key={section.id}
              onClick={() => {
                selectSection(section.id);
                nav("modeSelect");
              }}
              style={{
                background: section.gradient,
                borderRadius: 16,
                padding: "16px",
                cursor: "pointer",
                transition: "transform 0.15s",
                boxShadow: `0 4px 16px ${section.color}30`,
              }}
              onMouseEnter={(event) => {
                event.currentTarget.style.transform = "scale(1.04)";
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.transform = "scale(1)";
              }}
            >
              <div style={{ fontSize: 18, marginBottom: 6, color: "white", fontWeight: 800 }}>{section.icon}</div>
              <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 15, color: "white", fontWeight: 700 }}>{section.name}</h4>
              <p style={{ fontSize: 10, color: "rgba(255,255,255,0.78)" }}>{section.pace}</p>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="home" onNavigate={nav} />
    </div>
  );

  const renderModeSelect = () => {
    const section = ACT_SECTIONS.find((item) => item.id === selectedSection) ?? ACT_SECTIONS[0];

    return (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", background: C.bg, padding: 20 }}>
        <div onClick={goHome} style={{ cursor: "pointer", fontSize: 13, color: C.textDim, fontWeight: 700, marginBottom: 8 }}>
          BACK
        </div>
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <BuddyMascot size={65} expression="excited" />
        </div>
        <h2 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 22, textAlign: "center", color: "white", marginBottom: 4 }}>
          Choose Your ACT Path
        </h2>
        <p style={{ textAlign: "center", fontSize: 12, color: C.textDim, marginBottom: 20 }}>
          {section.name} • {questions.length} questions • {section.pace}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: 1, justifyContent: "center" }}>
          {[
            {
              mode: "flash",
              icon: "FL",
              title: "Flash Question",
              desc: "Fast ACT mini-game with notification-style timing. This is the main feature.",
              color: C.yellow,
              gradient: `linear-gradient(135deg, ${C.yellow}, ${C.orange})`,
            },
            {
              mode: "adventure",
              icon: "AD",
              title: "Adventure Mode",
              desc: "Hearts, combos, boss vibes, and ACT skill reps.",
              color: C.mint,
              gradient: `linear-gradient(135deg, ${C.mint}, #00E5C4)`,
            },
            {
              mode: "study",
              icon: "SD",
              title: "Study Mode",
              desc: "Step-by-step breakdowns and strategy tips.",
              color: C.purple,
              gradient: `linear-gradient(135deg, ${C.purple}, #A78BFA)`,
            },
            {
              mode: "test",
              icon: "TM",
              title: "Test Mode",
              desc: "Timed practice tuned to ACT pacing pressure.",
              color: C.coral,
              gradient: `linear-gradient(135deg, ${C.coral}, #FF8A8A)`,
            },
          ].map((mode, index) => (
            <div
              key={mode.mode}
              onClick={() => startMode(mode.mode)}
              style={{
                background: mode.gradient,
                borderRadius: 20,
                padding: "20px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 16,
                color: "white",
                transition: "transform 0.2s",
                animation: `slideIn 0.4s ease ${index * 0.08}s both`,
                boxShadow: `0 4px 24px ${mode.color}35`,
              }}
              onMouseEnter={(event) => {
                event.currentTarget.style.transform = "scale(1.03)";
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.transform = "scale(1)";
              }}
            >
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 16,
                  background: "rgba(255,255,255,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 16,
                  fontWeight: 800,
                  flexShrink: 0,
                }}
              >
                {mode.icon}
              </div>
              <div>
                <h3 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 17, fontWeight: 700, marginBottom: 2 }}>{mode.title}</h3>
                <p style={{ fontSize: 12, opacity: 0.88 }}>{mode.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderPowerupBar = () => {
    const available = Object.entries(inventory).filter(([key, count]) => count > 0 && !usedPowerups[key]);
    if (!available.length) return null;

    const labels = {
      "5050": "50/50",
      freeze: "FR",
      hint: "HP",
      xp2x: "2X",
      shield: "SH",
    };

    return (
      <div style={{ display: "flex", gap: 6, padding: "6px 18px", overflowX: "auto" }}>
        {available.map(([id, count]) => (
          <div
            key={id}
            onClick={() => usePowerup(id)}
            style={{
              background: C.bgLight,
              borderRadius: 10,
              padding: "6px 12px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
              border: `1px solid ${C.bgLight}`,
              transition: "border-color 0.2s",
              flexShrink: 0,
              fontSize: 11,
              fontWeight: 800,
              color: "white",
            }}
            onMouseEnter={(event) => {
              event.currentTarget.style.borderColor = C.yellow;
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.borderColor = C.bgLight;
            }}
          >
            <span style={{ color: C.yellow }}>{labels[id]}</span>
            <span style={{ color: C.textDim }}>x{count}</span>
          </div>
        ))}
      </div>
    );
  };

  const renderPlay = () => {
    const q = questions[currentQ];
    if (!q) return null;

    const isStudy = selectedMode === "study";
    const isAdventure = selectedMode === "adventure";
    const isTest = selectedMode === "test";
    const isFlash = selectedMode === "flash";

    if (isStudy) {
      return (
        <div style={{ height: "100%", display: "flex", flexDirection: "column", background: C.bg }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 18px",
              background: C.bgCard,
              borderBottom: `1px solid ${C.bgLight}`,
            }}
          >
            <div onClick={goHome} style={{ cursor: "pointer", fontSize: 14, color: C.textDim, fontWeight: 800 }}>
              X
            </div>
            <div style={{ flex: 1, textAlign: "center" }}>
              <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, color: "white", fontSize: 14 }}>
                STUDY MODE • {currentQ + 1}/{questions.length}
              </span>
            </div>
          </div>
          <div style={{ flex: 1, padding: 18, overflow: "auto" }}>
            <div
              style={{
                background: `linear-gradient(135deg, ${C.purple}, #A78BFA)`,
                borderRadius: 18,
                padding: 20,
                color: "white",
                marginBottom: 16,
              }}
            >
              <p style={{ fontSize: 10, fontWeight: 700, opacity: 0.75, marginBottom: 4 }}>{q.gameType.toUpperCase()}</p>
              <h3 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 17, lineHeight: 1.4 }}>{q.question}</h3>
            </div>

            <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 13, color: "white", marginBottom: 10 }}>Step-by-Step Strategy</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {q.steps.map((step, index) => {
                const revealed = index <= studyStep;
                return (
                  <div
                    key={index}
                    onClick={() => {
                      if (index === studyStep + 1) setStudyStep(index);
                    }}
                    style={{
                      background: revealed ? C.bgCard : C.bgLight,
                      borderRadius: 14,
                      padding: revealed ? 14 : 10,
                      display: "flex",
                      gap: 10,
                      alignItems: "flex-start",
                      cursor: index === studyStep + 1 ? "pointer" : "default",
                      opacity: revealed ? 1 : 0.42,
                      transition: "all 0.3s",
                    }}
                  >
                    <div
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: "50%",
                        background: revealed ? `linear-gradient(135deg, ${C.mint}, ${C.purple})` : C.bgLight,
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 800,
                        fontSize: 11,
                        flexShrink: 0,
                      }}
                    >
                      {revealed ? "OK" : index + 1}
                    </div>
                    <p style={{ fontSize: 13, color: revealed ? "white" : C.textDim, lineHeight: 1.4 }}>{revealed ? step : "Tap to reveal..."}</p>
                  </div>
                );
              })}
            </div>

            {studyStep < q.steps.length - 1 && (
              <div
                onClick={() => setStudyStep((value) => value + 1)}
                style={{ marginTop: 14, textAlign: "center", color: C.purple, fontWeight: 700, fontSize: 13, cursor: "pointer" }}
              >
                Reveal Next Step
              </div>
            )}

            {studyStep >= q.steps.length - 1 && (
              <div
                style={{
                  marginTop: 16,
                  background: `${C.mint}15`,
                  borderRadius: 14,
                  padding: 16,
                  border: `1px solid ${C.mint}30`,
                }}
              >
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                  <BuddyMascot size={30} expression="happy" />
                  <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 14, color: C.mint }}>Nice work</h4>
                </div>
                <p style={{ fontSize: 12, color: C.textDim }}>
                  Answer: <strong style={{ color: "white" }}>{q.options[q.correct]}</strong>
                </p>
                <p style={{ fontSize: 12, color: C.yellow, marginTop: 6 }}>ACT Tip: {q.strategyTip}</p>
              </div>
            )}
          </div>
          {studyStep >= q.steps.length - 1 && (
            <div style={{ padding: "0 18px 18px" }}>
              <Btn
                onClick={() => {
                  addXP(15);
                  nextQuestion();
                }}
                color={C.purple}
              >
                {currentQ + 1 >= questions.length ? "Finish" : "Next Question"}
              </Btn>
            </div>
          )}
        </div>
      );
    }

    return (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", background: C.bg, position: "relative" }}>
        {combo >= 2 && (
          <div
            style={{
              position: "absolute",
              top: 10,
              left: "50%",
              transform: "translateX(-50%)",
              background: `linear-gradient(135deg, ${C.orange}, ${C.coral})`,
              borderRadius: 50,
              padding: "4px 16px",
              animation: "popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
              zIndex: 10,
            }}
          >
            <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 800, fontSize: 13, color: "white" }}>COMBO {combo}x</span>
          </div>
        )}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 16px",
            background: C.bgCard,
            borderBottom: `1px solid ${C.bgLight}`,
          }}
        >
          <div onClick={goHome} style={{ cursor: "pointer", fontSize: 14, color: C.textDim, fontWeight: 800 }}>
            X
          </div>
          <div style={{ flex: 1, margin: "0 10px" }}>
            <div style={{ height: 8, borderRadius: 8, background: C.bgLight, overflow: "hidden" }}>
              <div
                style={{
                  height: "100%",
                  width: `${((currentQ + (answered !== null ? 1 : 0)) / questions.length) * 100}%`,
                  background: `linear-gradient(90deg, ${C.mint}, ${C.yellow})`,
                  borderRadius: 8,
                  transition: "width 0.5s ease",
                }}
              />
            </div>
          </div>
          {isAdventure && (
            <div style={{ display: "flex", gap: 2 }}>
              {Array.from({ length: 5 }, (_, index) => (
                <span key={index} style={{ fontSize: 14, opacity: index < hearts ? 1 : 0.2, color: C.coral, fontWeight: 800 }}>
                  HP
                </span>
              ))}
            </div>
          )}
          {(isTest || isFlash) && (
            <div
              style={{
                fontFamily: "'Fredoka', sans-serif",
                fontSize: 18,
                fontWeight: 700,
                color: timeLeft < 20 ? C.coral : "white",
              }}
            >
              {frozen ? "FR " : ""}
              {formatTime(timeLeft)}
            </div>
          )}
        </div>

        {answered === null && renderPowerupBar()}

        {(isAdventure || isFlash) && (
          <div style={{ textAlign: "center", padding: "10px 0 4px" }}>
            <div
              style={{
                display: "inline-block",
                background: isFlash ? `linear-gradient(135deg, ${C.yellow}, ${C.orange})` : `linear-gradient(135deg, ${C.mint}, ${C.yellow})`,
                borderRadius: 50,
                padding: "4px 18px",
                fontFamily: "'Fredoka', sans-serif",
                fontWeight: 700,
                fontSize: 12,
                color: C.bg,
              }}
            >
              {isFlash ? "FLASH DROP" : `ROOM ${currentQ + 1} OF ${questions.length}`}
            </div>
          </div>
        )}

        {xpBoost && (
          <div style={{ textAlign: "center", padding: "4px 0" }}>
            <span
              style={{
                background: `${C.yellow}30`,
                borderRadius: 50,
                padding: "3px 14px",
                fontSize: 11,
                fontWeight: 700,
                color: C.yellow,
              }}
            >
              2X XP ACTIVE
            </span>
          </div>
        )}

        <div style={{ flex: 1, padding: "10px 18px", display: "flex", flexDirection: "column", overflow: "auto" }}>
          <div
            style={{
              background: C.bgCard,
              borderRadius: 18,
              padding: 20,
              marginBottom: 14,
              border: `1px solid ${C.bgLight}`,
              position: "relative",
            }}
          >
            {xpGain && (
              <div
                style={{
                  position: "absolute",
                  top: -10,
                  right: 16,
                  fontFamily: "'Fredoka', sans-serif",
                  fontWeight: 800,
                  fontSize: 18,
                  color: C.mint,
                  animation: "floatUp 1.2s ease forwards",
                }}
              >
                {xpGain}
              </div>
            )}
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color:
                    q.difficulty === "usage" || q.difficulty === "early" || q.difficulty === "data"
                      ? C.success
                      : q.difficulty === "rhetoric" ||
                          q.difficulty === "middle" ||
                          q.difficulty === "main idea" ||
                          q.difficulty === "formula" ||
                          q.difficulty === "detail" ||
                          q.difficulty === "research"
                        ? C.yellow
                        : C.coral,
                  textTransform: "uppercase",
                  letterSpacing: 1,
                }}
              >
                {String(q.difficulty).toUpperCase()}
              </span>
              <span style={{ fontSize: 10, color: C.textDim, fontWeight: 700 }}>{q.gameType}</span>
              <span style={{ fontSize: 10, color: C.textDim, fontWeight: 700 }}>{q.timeLimit || 40}s</span>
            </div>
            <h3 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 17, color: "white", lineHeight: 1.5, marginTop: 10 }}>
              {q.question}
            </h3>
            {showHint && <p style={{ marginTop: 10, fontSize: 12, color: C.yellow }}>Tip: {q.strategyTip}</p>}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {q.options.map((option, index) => {
              if (hiddenOptions.includes(index)) {
                return (
                  <div
                    key={index}
                    style={{
                      height: 48,
                      borderRadius: 14,
                      background: C.bgLight,
                      opacity: 0.22,
                      border: `2px dashed ${C.bgLight}`,
                    }}
                  />
                );
              }

              let bg = C.bgCard;
              let border = `2px solid ${C.bgLight}`;
              let color = "white";

              if (answered !== null) {
                if (index === q.correct) {
                  bg = `${C.success}20`;
                  border = `2px solid ${C.success}`;
                  color = C.success;
                } else if (index === answered && index !== q.correct) {
                  bg = `${C.danger}20`;
                  border = `2px solid ${C.danger}`;
                  color = C.danger;
                }
              }

              return (
                <div
                  key={index}
                  onClick={() => handleAnswer(index)}
                  style={{
                    background: bg,
                    border,
                    borderRadius: 14,
                    padding: "13px 16px",
                    cursor: answered === null ? "pointer" : "default",
                    fontWeight: 700,
                    fontSize: 14,
                    color,
                    transition: "all 0.15s",
                  }}
                  onMouseEnter={(event) => {
                    if (answered === null) {
                      event.currentTarget.style.transform = "scale(1.02)";
                      event.currentTarget.style.borderColor = C.mint;
                    }
                  }}
                  onMouseLeave={(event) => {
                    if (answered === null) {
                      event.currentTarget.style.transform = "scale(1)";
                      event.currentTarget.style.borderColor = C.bgLight;
                    }
                  }}
                >
                  <span
                    style={{
                      display: "inline-block",
                      width: 24,
                      height: 24,
                      borderRadius: 7,
                      background: answered === null ? C.bgLight : "transparent",
                      textAlign: "center",
                      lineHeight: "24px",
                      fontSize: 10,
                      marginRight: 10,
                      fontWeight: 800,
                    }}
                  >
                    {answered !== null
                      ? index === q.correct
                        ? "OK"
                        : index === answered
                          ? "NO"
                          : String.fromCharCode(65 + index)
                      : String.fromCharCode(65 + index)}
                  </span>
                  {option}
                </div>
              );
            })}
          </div>

          {answered !== null && (
            <div
              style={{
                marginTop: 12,
                background: answered === q.correct ? `${C.success}10` : `${C.orange}10`,
                borderRadius: 14,
                padding: 14,
                border: `1px solid ${answered === q.correct ? C.success : C.orange}20`,
              }}
            >
              <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                <BuddyMascot size={34} expression={answered === q.correct ? "happy" : "sad"} />
                <div>
                  <p style={{ fontSize: 12, fontWeight: 700, color: answered === q.correct ? C.success : C.orange, marginBottom: 3 }}>
                    {answered === q.correct ? (combo >= 3 ? `COMBO ${combo}x` : "Correct") : "Not quite"}
                  </p>
                  <p style={{ fontSize: 12, lineHeight: 1.4, color: C.textDim }}>{q.explanation}</p>
                  <p style={{ fontSize: 11, lineHeight: 1.4, color: C.yellow, marginTop: 6 }}>ACT Tip: {q.strategyTip}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {answered !== null && (
          <div style={{ padding: "0 18px 18px" }}>
            <Btn onClick={nextQuestion} color={isAdventure ? C.mint : isFlash ? C.yellow : C.coral}>
              {currentQ + 1 >= questions.length ? "See Results" : "Continue"}
            </Btn>
          </div>
        )}
      </div>
    );
  };

  const renderResults = () => {
    const pct = Math.round((score / questions.length) * 100);
    const goodRun = pct >= 70;

    return (
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: C.bg,
          padding: 28,
          textAlign: "center",
        }}
      >
        <div style={{ animation: "popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)" }}>
          <BuddyMascot size={90} expression={goodRun ? "excited" : "happy"} animate />
        </div>
        <h2 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 28, color: "white", marginTop: 12 }}>
          {pct === 100 ? "Perfect Run" : goodRun ? "Strong Session" : "Keep Climbing"}
        </h2>
        <div
          style={{
            marginTop: 20,
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: C.bgCard,
            boxShadow: `0 8px 32px rgba(0,0,0,0.3), 0 0 0 4px ${(goodRun ? C.mint : C.orange)}30`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 40, fontWeight: 700, color: goodRun ? C.mint : C.orange }}>
            {pct}%
          </span>
          <span style={{ fontSize: 11, color: C.textDim, fontWeight: 600 }}>
            {score}/{questions.length}
          </span>
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 20 }}>
          {[
            { icon: "XP", value: `+${score * (xpBoost ? 50 : 25)}`, label: "XP" },
            { icon: "CO", value: `+${score * 10}`, label: "Coins" },
            { icon: "CB", value: `${maxCombo}x`, label: "Max Combo" },
          ].map((item, index) => (
            <div key={index} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 16, color: C.mint, fontWeight: 800 }}>{item.icon}</div>
              <div style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 16, fontWeight: 700, color: "white" }}>{item.value}</div>
              <div style={{ fontSize: 10, color: C.textDim }}>{item.label}</div>
            </div>
          ))}
        </div>
        <div style={{ width: "100%", marginTop: 28, display: "flex", flexDirection: "column", gap: 10 }}>
          <Btn onClick={() => startMode(selectedMode)} color={C.mint}>
            Play Again
          </Btn>
          <Btn onClick={goHome} color={C.bgLight}>
            Home
          </Btn>
        </div>
      </div>
    );
  };

  const renderRoadmap = () => (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: C.bg }}>
      <div style={{ padding: "14px 18px", background: C.bgCard, borderBottom: `1px solid ${C.bgLight}`, textAlign: "center" }}>
        <h3 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 17, color: "white" }}>ACT Journey Map</h3>
      </div>
      <div style={{ flex: 1, overflow: "auto", padding: "20px 30px", position: "relative" }}>
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 20,
            bottom: 20,
            width: 4,
            background: C.bgLight,
            borderRadius: 4,
            transform: "translateX(-50%)",
          }}
        />
        {ROADMAP_LEVELS.map((levelItem, index) => {
          const completed = index < roadmapProgress;
          const current = index === roadmapProgress;
          const locked = index > roadmapProgress;
          const isLeft = index % 2 === 0;

          return (
            <div
              key={levelItem.id}
              style={{
                display: "flex",
                justifyContent: isLeft ? "flex-start" : "flex-end",
                marginBottom: 16,
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                  width: current ? 24 : 16,
                  height: current ? 24 : 16,
                  borderRadius: "50%",
                  background: completed ? C.mint : current ? C.yellow : C.bgLight,
                  zIndex: 2,
                  animation: current ? "pulse 1.5s infinite" : "none",
                }}
              />
              <div
                onClick={() => {
                  if (current || completed) {
                    setQuestions(ACT_QUESTIONS.math);
                    setSelectedSection("math");
                    nav("modeSelect");
                  }
                }}
                style={{
                  width: "42%",
                  background: completed ? `${C.mint}15` : current ? `${C.yellow}15` : C.bgCard,
                  borderRadius: 16,
                  padding: "12px 14px",
                  cursor: locked ? "default" : "pointer",
                  border: `1px solid ${completed ? `${C.mint}30` : current ? `${C.yellow}30` : C.bgLight}`,
                  opacity: locked ? 0.4 : 1,
                  transition: "transform 0.15s",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 14, color: completed ? C.mint : current ? C.yellow : C.textDim, fontWeight: 800 }}>
                    {completed ? "OK" : locked ? "LK" : levelItem.icon}
                  </span>
                  <div>
                    <h4
                      style={{
                        fontFamily: "'Fredoka', sans-serif",
                        fontSize: 12,
                        color: completed ? C.mint : current ? C.yellow : C.textDim,
                        fontWeight: 700,
                      }}
                    >
                      {levelItem.name}
                    </h4>
                    <p style={{ fontSize: 10, color: C.textDim }}>{completed ? "Completed" : current ? "Current" : `+${levelItem.xpReward} XP`}</p>
                  </div>
                </div>
                {levelItem.type === "boss" && (
                  <span style={{ fontSize: 9, fontWeight: 800, color: C.coral, textTransform: "uppercase" }}>Boss</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <BottomNav active="roadmap" onNavigate={nav} />
    </div>
  );

  const renderLeaderboard = () => {
    const fullBoard = [...LEADERBOARD, { name: "You", xp: totalXP, level, avatar: avatar.emoji, isYou: true }].sort((a, b) => b.xp - a.xp);

    return (
      <div style={{ height: "100%", display: "flex", flexDirection: "column", background: C.bg }}>
        <div style={{ padding: "14px 18px", background: C.bgCard, borderBottom: `1px solid ${C.bgLight}`, textAlign: "center" }}>
          <h3 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 17, color: "white" }}>ACT Leaderboard</h3>
        </div>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 10, padding: "20px 20px 10px" }}>
          {[1, 0, 2].map((rank, visualIndex) => {
            const user = fullBoard[rank];
            if (!user) return null;
            const colors = ["#FFD700", "#C0C0C0", "#CD7F32"];
            const heights = [100, 80, 65];

            return (
              <div key={rank} style={{ textAlign: "center" }}>
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: "50%",
                    fontSize: 18,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: user.isYou ? avatar.color : C.bgCard,
                    border: `3px solid ${colors[visualIndex]}`,
                    margin: "0 auto 6px",
                    color: "white",
                  }}
                >
                  {user.avatar}
                </div>
                <p style={{ fontSize: 11, fontWeight: 700, color: user.isYou ? C.mint : "white", marginBottom: 4 }}>{user.name}</p>
                <div
                  style={{
                    width: 70,
                    height: heights[visualIndex],
                    borderRadius: "12px 12px 0 0",
                    background: `${colors[visualIndex]}22`,
                    border: `1px solid ${colors[visualIndex]}44`,
                    borderBottom: "none",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ fontSize: 10, fontWeight: 800, color: colors[visualIndex] }}>TOP</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: C.textDim }}>{user.xp} XP</span>
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ flex: 1, overflow: "auto", padding: "0 18px 10px" }}>
          {fullBoard.slice(3).map((user, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 14px",
                marginBottom: 6,
                background: user.isYou ? `${C.mint}15` : C.bgCard,
                borderRadius: 12,
                border: user.isYou ? `1px solid ${C.mint}30` : `1px solid ${C.bgLight}`,
              }}
            >
              <span style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 14, fontWeight: 700, color: C.textDim, width: 24 }}>
                #{index + 4}
              </span>
              <span style={{ fontSize: 13, fontWeight: 800, color: user.isYou ? "white" : C.mint }}>{user.avatar}</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, fontWeight: 700, color: user.isYou ? C.mint : "white" }}>{user.name}</p>
                <p style={{ fontSize: 10, color: C.textDim }}>Lvl {user.level}</p>
              </div>
              <span style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 14, fontWeight: 700, color: C.yellow }}>{user.xp}</span>
            </div>
          ))}
        </div>
        <BottomNav active="leaderboard" onNavigate={nav} />
      </div>
    );
  };

  const renderStats = () => (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: C.bg }}>
      <div style={{ padding: "14px 18px", background: C.bgCard, borderBottom: `1px solid ${C.bgLight}`, textAlign: "center" }}>
        <h3 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 17, color: "white" }}>ACT Stats</h3>
      </div>
      <div style={{ flex: 1, overflow: "auto", padding: 18 }}>
        <div style={{ background: C.bgCard, borderRadius: 16, padding: 16, marginBottom: 14, border: `1px solid ${C.bgLight}` }}>
          <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 14, color: "white", marginBottom: 10 }}>Predicted Composite Trend</h4>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 120 }}>
            {miniLineChart(MONTHLY_PROGRESS)}
          </div>
        </div>

        <div style={{ background: C.bgCard, borderRadius: 16, padding: 16, marginBottom: 14, border: `1px solid ${C.bgLight}` }}>
          <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 14, color: "white", marginBottom: 10 }}>On-Pace Score by Day</h4>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 120 }}>
            {WEEKLY_STATS.map((item) => (
              <div key={item.day} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{ width: "100%", height: 80, display: "flex", alignItems: "flex-end" }}>
                  <div
                    style={{
                      width: "100%",
                      height: `${(item.xp / 30) * 100}%`,
                      borderRadius: "10px 10px 4px 4px",
                      background: C.mint,
                    }}
                  />
                </div>
                <span style={{ fontSize: 10, color: C.textDim, fontWeight: 700 }}>{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            { label: "Predicted", value: predictedComposite, icon: "36" },
            { label: "Flash Done", value: 147, icon: "FL" },
            { label: "Accuracy", value: "78%", icon: "OK" },
            { label: "Pacing", value: "On track", icon: "TM" },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                background: C.bgCard,
                borderRadius: 14,
                padding: "12px",
                textAlign: "center",
                border: `1px solid ${C.bgLight}`,
              }}
            >
              <div style={{ fontSize: 14, color: C.mint, fontWeight: 800 }}>{item.icon}</div>
              <div style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 18, fontWeight: 700, color: "white" }}>{item.value}</div>
              <div style={{ fontSize: 10, color: C.textDim }}>{item.label}</div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="stats" onNavigate={nav} />
    </div>
  );

  const renderShop = () => (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: C.bg }}>
      <div style={{ display: "flex", alignItems: "center", padding: "14px 18px", background: C.bgCard, borderBottom: `1px solid ${C.bgLight}` }}>
        <div onClick={goHome} style={{ cursor: "pointer", fontSize: 14, color: C.textDim, fontWeight: 800 }}>
          BACK
        </div>
        <h3 style={{ flex: 1, fontFamily: "'Fredoka', sans-serif", fontSize: 17, color: "white", textAlign: "center" }}>ACT Shop</h3>
        <div
          style={{
            background: C.bgLight,
            borderRadius: 50,
            padding: "4px 12px",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span style={{ fontSize: 11, color: C.yellow, fontWeight: 800 }}>CO</span>
          <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 13, color: C.yellow }}>{coins}</span>
        </div>
      </div>
      <div style={{ display: "flex", padding: "12px 18px 0", gap: 8 }}>
        {[
          { id: "powerup", label: "Power-ups" },
          { id: "cosmetic", label: "Cosmetics" },
        ].map((tab) => (
          <div
            key={tab.id}
            onClick={() => setShopTab(tab.id)}
            style={{
              flex: 1,
              textAlign: "center",
              padding: "8px 0",
              borderRadius: 10,
              cursor: "pointer",
              fontFamily: "'Fredoka', sans-serif",
              fontSize: 13,
              fontWeight: 700,
              background: shopTab === tab.id ? `${C.mint}20` : C.bgCard,
              color: shopTab === tab.id ? C.mint : C.textDim,
              border: `1px solid ${shopTab === tab.id ? `${C.mint}40` : C.bgLight}`,
            }}
          >
            {tab.label}
          </div>
        ))}
      </div>
      <div style={{ flex: 1, overflow: "auto", padding: 18 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {SHOP_ITEMS.filter((item) => item.type === shopTab).map((item) => {
            const owned = ownedCosmetics.includes(item.id);
            const canAfford = coins >= item.price;

            return (
              <div
                key={item.id}
                style={{
                  background: C.bgCard,
                  borderRadius: 16,
                  padding: "14px 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  border: `1px solid ${C.bgLight}`,
                }}
              >
                <div style={{ fontSize: 14, width: 42, textAlign: "center", color: C.yellow, fontWeight: 800 }}>{item.icon}</div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 14, color: "white", fontWeight: 700 }}>{item.name}</h4>
                  <p style={{ fontSize: 11, color: C.textDim }}>{item.desc}</p>
                  {item.type === "powerup" && <p style={{ fontSize: 10, color: C.mint }}>Owned: {inventory[item.id] || 0}</p>}
                </div>
                <div
                  onClick={() => {
                    if (canAfford || (item.type === "cosmetic" && owned)) {
                      buyItem(item);
                    }
                  }}
                  style={{
                    background: owned && item.type === "cosmetic" ? C.bgLight : canAfford ? `linear-gradient(135deg, ${C.yellow}, ${C.orange})` : C.bgLight,
                    borderRadius: 10,
                    padding: "8px 14px",
                    cursor: canAfford || (item.type === "cosmetic" && owned) ? "pointer" : "default",
                    opacity: owned && item.type === "cosmetic" ? 0.8 : canAfford ? 1 : 0.4,
                  }}
                >
                  <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 12, color: canAfford ? C.bg : C.textDim }}>
                    {owned && item.type === "cosmetic" ? "Equip" : `${item.price}`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderAchievements = () => (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: C.bg }}>
      <div style={{ display: "flex", alignItems: "center", padding: "14px 18px", background: C.bgCard, borderBottom: `1px solid ${C.bgLight}` }}>
        <div onClick={goHome} style={{ cursor: "pointer", fontSize: 14, color: C.textDim, fontWeight: 800 }}>
          BACK
        </div>
        <h3 style={{ flex: 1, fontFamily: "'Fredoka', sans-serif", fontSize: 17, color: "white", textAlign: "center" }}>Achievements</h3>
        <div style={{ width: 40 }} />
      </div>
      <div style={{ flex: 1, overflow: "auto", padding: 18 }}>
        <p style={{ fontSize: 12, color: C.textDim, marginBottom: 14, textAlign: "center" }}>
          {ACHIEVEMENTS.filter((achievement) => achievement.unlocked).length}/{ACHIEVEMENTS.length} unlocked
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {ACHIEVEMENTS.map((achievement) => (
            <div
              key={achievement.id}
              style={{
                background: achievement.unlocked ? `${C.yellow}10` : C.bgCard,
                borderRadius: 16,
                padding: 16,
                textAlign: "center",
                border: `1px solid ${achievement.unlocked ? `${C.yellow}30` : C.bgLight}`,
                opacity: achievement.unlocked ? 1 : 0.45,
              }}
            >
              <div style={{ fontSize: 16, color: achievement.unlocked ? C.yellow : C.textDim, fontWeight: 800, marginBottom: 4 }}>
                {achievement.unlocked ? achievement.icon : "LK"}
              </div>
              <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 12, color: achievement.unlocked ? "white" : C.textDim, fontWeight: 700 }}>
                {achievement.name}
              </h4>
              <p style={{ fontSize: 10, color: C.textDim, marginTop: 2 }}>{achievement.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderChat = () => (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: C.bg }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 18px", background: C.bgCard, borderBottom: `1px solid ${C.bgLight}` }}>
        <div onClick={goHome} style={{ cursor: "pointer", fontSize: 14, color: C.textDim, fontWeight: 800 }}>
          BACK
        </div>
        <BuddyMascot size={34} expression="happy" />
        <div>
          <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 14, color: "white" }}>Buddy</h4>
          <p style={{ fontSize: 10, color: C.mint }}>ACT strategy mode</p>
        </div>
      </div>
      <div style={{ flex: 1, overflow: "auto", padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>
        {chatMessages.map((message, index) => (
          <div key={index} style={{ display: "flex", justifyContent: message.role === "user" ? "flex-end" : "flex-start" }}>
            {message.role === "buddy" && (
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: C.mint,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 10,
                  fontWeight: 800,
                  marginRight: 8,
                  flexShrink: 0,
                  marginTop: 4,
                  color: C.bg,
                }}
              >
                AB
              </div>
            )}
            <div
              style={{
                maxWidth: "75%",
                padding: "10px 14px",
                borderRadius: message.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                background: message.role === "user" ? `linear-gradient(135deg, ${C.mint}, ${C.mintDk})` : C.bgCard,
                color: "white",
                fontSize: 13,
                lineHeight: 1.5,
                border: message.role === "buddy" ? `1px solid ${C.bgLight}` : "none",
              }}
            >
              {message.text}
            </div>
          </div>
        ))}
        {chatLoading && (
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: C.mint,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 10,
                fontWeight: 800,
                color: C.bg,
              }}
            >
              AB
            </div>
            <div style={{ background: C.bgCard, borderRadius: 16, padding: "10px 16px", border: `1px solid ${C.bgLight}` }}>
              <div style={{ display: "flex", gap: 4 }}>
                {[0, 1, 2].map((dot) => (
                  <div key={dot} style={{ width: 6, height: 6, borderRadius: "50%", background: C.textDim, animation: `pulse 1s ease ${dot * 0.2}s infinite` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>
      <div style={{ display: "flex", gap: 8, padding: "10px 14px", background: C.bgCard, borderTop: `1px solid ${C.bgLight}` }}>
        <input
          value={chatInput}
          onChange={(event) => setChatInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") sendChat();
          }}
          placeholder="Ask about ACT strategy..."
          style={{
            flex: 1,
            background: C.bgLight,
            border: "none",
            borderRadius: 50,
            padding: "10px 16px",
            color: "white",
            fontSize: 13,
            outline: "none",
            fontFamily: "'Nunito', sans-serif",
          }}
        />
        <div
          onClick={sendChat}
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${C.mint}, ${C.mintDk})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: 10,
            fontWeight: 800,
            flexShrink: 0,
            color: C.bg,
          }}
        >
          GO
        </div>
      </div>
    </div>
  );

  const renderCharacter = () => (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", background: C.bg }}>
      <div style={{ display: "flex", alignItems: "center", padding: "14px 18px", background: C.bgCard, borderBottom: `1px solid ${C.bgLight}` }}>
        <div onClick={goHome} style={{ cursor: "pointer", fontSize: 14, color: C.textDim, fontWeight: 800 }}>
          BACK
        </div>
        <h3 style={{ flex: 1, fontFamily: "'Fredoka', sans-serif", fontSize: 17, color: "white", textAlign: "center" }}>My Profile</h3>
        <div style={{ width: 40 }} />
      </div>
      <div style={{ flex: 1, overflow: "auto", padding: 18 }}>
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 100,
              height: 100,
              borderRadius: "50%",
              fontSize: 28,
              fontWeight: 800,
              background: `linear-gradient(135deg, ${avatar.color}, ${avatar.color}AA)`,
              boxShadow: `0 4px 24px ${avatar.color}40`,
              border: "3px solid rgba(255,255,255,0.15)",
              animation: "glow 2.5s infinite",
              position: "relative",
              color: "white",
            }}
          >
            {avatar.emoji}
            {equippedHat && (
              <span style={{ position: "absolute", top: -10, fontSize: 12, fontWeight: 800, color: C.yellow }}>
                {equippedHat === "hat_scholar" ? "SC" : "CR"}
              </span>
            )}
            {equippedTrail && (
              <span style={{ position: "absolute", bottom: -10, fontSize: 11, fontWeight: 800, color: C.mint }}>
                {equippedTrail === "trail_flash" ? "FL" : "FR"}
              </span>
            )}
          </div>
          <h3 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 20, color: "white", marginTop: 10 }}>{avatar.name}</h3>
          <p style={{ fontSize: 12, color: C.textDim }}>
            Level {level} • {totalXP} XP • {coins} coins
          </p>
        </div>

        <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 14, color: "white", marginBottom: 10 }}>Choose Avatar</h4>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 20 }}>
          {AVATARS.map((item) => (
            <div
              key={item.id}
              onClick={() => setAvatar(item)}
              style={{
                background: avatar.id === item.id ? `${item.color}30` : C.bgCard,
                borderRadius: 14,
                padding: 10,
                textAlign: "center",
                cursor: "pointer",
                border: avatar.id === item.id ? `2px solid ${item.color}` : "2px solid transparent",
                transition: "all 0.2s",
              }}
            >
              <div style={{ fontSize: 18, color: "white", fontWeight: 800 }}>{item.emoji}</div>
              <p style={{ fontSize: 10, fontWeight: 700, color: "white", marginTop: 2 }}>{item.name}</p>
            </div>
          ))}
        </div>

        {ownedCosmetics.length > 0 && (
          <>
            <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 14, color: "white", marginBottom: 10 }}>My Cosmetics</h4>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
              {ownedCosmetics.map((id) => {
                const item = SHOP_ITEMS.find((shopItem) => shopItem.id === id);
                const equipped = equippedHat === id || equippedTrail === id;
                return (
                  <div
                    key={id}
                    onClick={() => {
                      if (id.startsWith("hat_")) setEquippedHat(equipped ? null : id);
                      if (id.startsWith("trail_")) setEquippedTrail(equipped ? null : id);
                    }}
                    style={{
                      background: equipped ? `${C.mint}20` : C.bgCard,
                      borderRadius: 12,
                      padding: "8px 14px",
                      cursor: "pointer",
                      border: `1px solid ${equipped ? C.mint : C.bgLight}`,
                      fontSize: 12,
                      fontWeight: 700,
                      color: "white",
                    }}
                  >
                    {item?.name} {equipped ? "ON" : ""}
                  </div>
                );
              })}
            </div>
          </>
        )}

        <div style={{ background: C.bgCard, borderRadius: 16, padding: 16, border: `1px solid ${C.bgLight}` }}>
          <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 14, color: "white", marginBottom: 10 }}>Level Progress</h4>
          <XPBar current={xp} max={xpForLevel} level={level} />
          <p style={{ fontSize: 11, color: C.textDim, marginTop: 8, textAlign: "center" }}>
            {xpForLevel - xp} XP until Level {level + 1}
          </p>
        </div>
      </div>
      <BottomNav active="character" onNavigate={nav} />
    </div>
  );

  const renderScreen = () => {
    switch (screen) {
      case "splash":
        return renderSplash();
      case "home":
        return renderHome();
      case "modeSelect":
        return renderModeSelect();
      case "play":
        return renderPlay();
      case "results":
        return renderResults();
      case "roadmap":
        return renderRoadmap();
      case "leaderboard":
        return renderLeaderboard();
      case "stats":
        return renderStats();
      case "character":
        return renderCharacter();
      case "shop":
        return renderShop();
      case "achievements":
        return renderAchievements();
      case "chat":
        return renderChat();
      default:
        return renderHome();
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { width: 0; height: 0; }
        @keyframes confettiFall { 0% { transform: translateY(0) rotate(0deg); opacity: 1; } 100% { transform: translateY(100vh) rotate(520deg); opacity: 0; } }
        @keyframes mascotBounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideIn { from { opacity: 0; transform: translateX(24px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes pulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.08); opacity: 0.7; } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes glow { 0%, 100% { box-shadow: 0 0 8px rgba(0,201,167,0.25); } 50% { box-shadow: 0 0 24px rgba(0,201,167,0.55); } }
        @keyframes popIn { 0% { transform: scale(0); opacity: 0; } 70% { transform: scale(1.1); } 100% { transform: scale(1); opacity: 1; } }
        @keyframes floatUp { 0% { opacity: 1; transform: translateY(0) scale(1); } 100% { opacity: 0; transform: translateY(-44px) scale(1.28); } }
        body {
          background:
            radial-gradient(circle at top right, rgba(0,201,167,0.10), transparent 28%),
            radial-gradient(circle at 10% 15%, rgba(132,94,247,0.10), transparent 30%),
            #0A0C1A;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          min-height: 100vh;
          font-family: 'Nunito', sans-serif;
        }
      `}</style>
      <Confetti active={showConfetti} />
      {showAchievement && (
        <div
          style={{
            position: "fixed",
            top: 20,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 9999,
            background: `linear-gradient(135deg, ${C.yellow}, ${C.orange})`,
            borderRadius: 50,
            padding: "10px 24px",
            animation: "popIn 0.3s ease",
            boxShadow: `0 4px 24px ${C.yellow}50`,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 800, color: C.bg }}>{showAchievement.icon}</span>
          <span style={{ fontFamily: "'Fredoka', sans-serif", fontWeight: 700, fontSize: 14, color: C.bg }}>
            {showAchievement.name}
          </span>
        </div>
      )}
      <div
        style={{
          width: "100%",
          maxWidth: 430,
          minHeight: "100dvh",
          height: "100dvh",
          margin: "0 auto",
          background: C.bg,
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 0 80px rgba(0,201,167,0.08), 0 0 0 1px rgba(255,255,255,0.05)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {renderScreen()}
      </div>
    </>
  );
}
