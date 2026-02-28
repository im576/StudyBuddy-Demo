import { useState, useEffect, useRef, useCallback } from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line, Tooltip } from "recharts";
import * as Tone from "tone";

/* ═══════════════════════════════════════════════════
   CONSTANTS & DATA
   ═══════════════════════════════════════════════════ */

const C = {
  mint: "#00C9A7", mintDk: "#00A88A", coral: "#FF6B6B", purple: "#845EF7",
  yellow: "#FFD93D", orange: "#FF922B", blue: "#4DABF7", pink: "#F06595",
  bg: "#0F1129", bgCard: "#1A1D3A", bgLight: "#252850", text: "#FFFFFF",
  textDim: "#8B8FAE", success: "#22C55E", danger: "#EF4444",
  gold: "#FFD700", silver: "#C0C0C0", bronze: "#CD7F32",
};

const SUBJECTS = [
  { id: "math", icon: "🧮", name: "Math", color: C.mint, gradient: `linear-gradient(135deg, #00C9A7, #00E5C4)` },
  { id: "science", icon: "🔬", name: "Science", color: C.blue, gradient: `linear-gradient(135deg, #4DABF7, #74C0FC)` },
  { id: "english", icon: "📝", name: "English", color: C.purple, gradient: `linear-gradient(135deg, #845EF7, #B197FC)` },
  { id: "history", icon: "🏛️", name: "History", color: C.orange, gradient: `linear-gradient(135deg, #FF922B, #FFB366)` },
];

const SAMPLE_QUESTIONS = {
  math: [
    { question: "Solve: 3x + 7 = 22", options: ["x = 3", "x = 5", "x = 7", "x = 4"], correct: 1, explanation: "Subtract 7 from both sides: 3x = 15. Divide by 3: x = 5.", steps: ["Start: 3x + 7 = 22", "Subtract 7: 3x = 15", "Divide by 3: x = 5"], difficulty: "easy" },
    { question: "What is the area of a triangle with base 10 and height 6?", options: ["60", "30", "16", "36"], correct: 1, explanation: "Area = ½ × base × height = ½ × 10 × 6 = 30.", steps: ["Formula: A = ½ × b × h", "Plug in: A = ½ × 10 × 6", "Calculate: A = 30"], difficulty: "easy" },
    { question: "Simplify: 2(4x - 3) + 5x", options: ["13x - 6", "8x - 6", "13x - 3", "8x - 1"], correct: 0, explanation: "Distribute: 8x - 6 + 5x = 13x - 6.", steps: ["Distribute 2: 8x - 6 + 5x", "Combine like terms: 13x - 6"], difficulty: "medium" },
    { question: "What is 15% of 80?", options: ["10", "12", "15", "8"], correct: 1, explanation: "15% of 80 = 0.15 × 80 = 12.", steps: ["Convert: 15% = 0.15", "Multiply: 0.15 × 80 = 12"], difficulty: "easy" },
    { question: "Solve: x² - 9 = 0", options: ["x = 3", "x = ±3", "x = 9", "x = ±9"], correct: 1, explanation: "x² = 9, so x = ±3.", steps: ["Add 9: x² = 9", "Square root: x = ±√9", "Answer: x = ±3"], difficulty: "medium" },
    { question: "What is the slope of y = 4x - 7?", options: ["4", "-7", "7", "-4"], correct: 0, explanation: "In y = mx + b form, m is the slope. m = 4.", steps: ["Identify form: y = mx + b", "m = 4, b = -7", "Slope = 4"], difficulty: "easy" },
    { question: "Factor: x² + 5x + 6", options: ["(x+2)(x+3)", "(x+1)(x+6)", "(x+5)(x+1)", "(x-2)(x-3)"], correct: 0, explanation: "Find two numbers that multiply to 6 and add to 5: 2 and 3.", steps: ["Need: _ × _ = 6 and _ + _ = 5", "2 × 3 = 6, 2 + 3 = 5 ✓", "Factor: (x+2)(x+3)"], difficulty: "hard" },
  ],
  science: [
    { question: "What is the chemical formula for water?", options: ["H2O", "CO2", "NaCl", "O2"], correct: 0, explanation: "Water is composed of 2 hydrogen atoms and 1 oxygen atom.", steps: ["Water = hydrogen + oxygen", "2 H atoms + 1 O atom", "Formula: H₂O"], difficulty: "easy" },
    { question: "What force keeps planets in orbit?", options: ["Magnetic", "Gravity", "Friction", "Nuclear"], correct: 1, explanation: "Gravity is the force of attraction between masses.", steps: ["Planets orbit the sun", "A force must pull them inward", "That force is gravity"], difficulty: "easy" },
    { question: "What organelle is the 'powerhouse of the cell'?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"], correct: 2, explanation: "Mitochondria produce ATP, the cell's energy currency.", steps: ["Cells need energy (ATP)", "Mitochondria produce ATP", "Hence: 'powerhouse'"], difficulty: "easy" },
    { question: "What is Newton's Second Law?", options: ["F = ma", "E = mc²", "V = IR", "P = IV"], correct: 0, explanation: "Force equals mass times acceleration.", steps: ["Force relates to mass and acceleration", "More mass or acceleration = more force", "F = ma"], difficulty: "medium" },
    { question: "How many chromosomes do humans have?", options: ["23", "46", "48", "44"], correct: 1, explanation: "Humans have 23 pairs = 46 total chromosomes.", steps: ["Chromosomes come in pairs", "Humans have 23 pairs", "23 × 2 = 46 total"], difficulty: "medium" },
  ],
  english: [
    { question: "Which is a proper noun?", options: ["dog", "Paris", "beautiful", "run"], correct: 1, explanation: "Paris is a proper noun — it's a specific place name.", steps: ["Proper nouns name specific things", "They are capitalized", "Paris = specific city"], difficulty: "easy" },
    { question: "What is a synonym for 'happy'?", options: ["Sad", "Joyful", "Angry", "Tired"], correct: 1, explanation: "Joyful means the same as happy.", steps: ["Synonym = same meaning", "Happy = feeling good", "Joyful = also feeling good"], difficulty: "easy" },
    { question: "Identify the verb: 'The cat quickly jumped.'", options: ["cat", "quickly", "jumped", "the"], correct: 2, explanation: "Jumped is the action word (verb) in this sentence.", steps: ["Verbs are action words", "'jumped' = the action", "The cat did the jumping"], difficulty: "easy" },
    { question: "What literary device is: 'The wind whispered'?", options: ["Simile", "Metaphor", "Personification", "Alliteration"], correct: 2, explanation: "Giving human qualities to non-human things is personification.", steps: ["Wind can't actually whisper", "Whispering is a human action", "Human trait → non-human = personification"], difficulty: "medium" },
    { question: "'Their', 'there', or 'they're': ___ going to the park.", options: ["Their", "There", "They're", "Theyre"], correct: 2, explanation: "They're = they are. 'They are going to the park.'", steps: ["Test by expanding contractions", "'They are going to the park' ✓", "They're = they are"], difficulty: "easy" },
  ],
  history: [
    { question: "In what year did World War II end?", options: ["1943", "1944", "1945", "1946"], correct: 2, explanation: "WWII ended in 1945 with the surrender of Germany and Japan.", steps: ["Germany surrendered May 1945", "Japan surrendered August 1945", "War ended: 1945"], difficulty: "easy" },
    { question: "Who was the first President of the United States?", options: ["Thomas Jefferson", "John Adams", "George Washington", "Ben Franklin"], correct: 2, explanation: "George Washington served as the first U.S. President from 1789-1797.", steps: ["The U.S. needed a first leader", "Washington led the Revolution", "Became 1st President in 1789"], difficulty: "easy" },
    { question: "What ancient civilization built the pyramids?", options: ["Roman", "Greek", "Egyptian", "Mayan"], correct: 2, explanation: "The ancient Egyptians built the famous pyramids at Giza.", steps: ["Pyramids are in Egypt", "Built as tombs for pharaohs", "Ancient Egyptian civilization"], difficulty: "easy" },
    { question: "The Renaissance began in which country?", options: ["France", "England", "Italy", "Spain"], correct: 2, explanation: "The Renaissance began in Italy in the 14th century.", steps: ["Renaissance = 'rebirth' of art & learning", "Started in Italian city-states", "Florence was a key center"], difficulty: "medium" },
    { question: "What document starts with 'We the People'?", options: ["Declaration of Independence", "Bill of Rights", "U.S. Constitution", "Magna Carta"], correct: 2, explanation: "The U.S. Constitution's preamble begins with 'We the People.'", steps: ["'We the People' = famous opening", "It's the preamble", "Of the U.S. Constitution"], difficulty: "easy" },
  ],
};

const ROADMAP_LEVELS = [
  { id: 1, name: "Number Novice", icon: "🌱", type: "lesson", xpReward: 50 },
  { id: 2, name: "Equation Explorer", icon: "🗺️", type: "lesson", xpReward: 50 },
  { id: 3, name: "Quick Quiz", icon: "⚡", type: "challenge", xpReward: 75 },
  { id: 4, name: "Shape Shifter", icon: "📐", type: "lesson", xpReward: 50 },
  { id: 5, name: "Formula Fighter", icon: "⚔️", type: "lesson", xpReward: 50 },
  { id: 6, name: "BOSS BATTLE", icon: "🐉", type: "boss", xpReward: 150 },
  { id: 7, name: "Algebra Ace", icon: "🎯", type: "lesson", xpReward: 60 },
  { id: 8, name: "Speed Round", icon: "🏃", type: "challenge", xpReward: 80 },
  { id: 9, name: "Graph Guardian", icon: "📊", type: "lesson", xpReward: 60 },
  { id: 10, name: "FINAL BOSS", icon: "👑", type: "boss", xpReward: 200 },
];

const ACHIEVEMENTS = [
  { id: "first_win", icon: "🏆", name: "First Victory", desc: "Complete your first question", unlocked: true },
  { id: "streak_3", icon: "🔥", name: "On Fire", desc: "3-day streak", unlocked: true },
  { id: "streak_7", icon: "💎", name: "Diamond Streak", desc: "7-day streak", unlocked: false },
  { id: "perfect", icon: "💯", name: "Perfectionist", desc: "100% on any quiz", unlocked: false },
  { id: "speed", icon: "⚡", name: "Speed Demon", desc: "Complete test under 60s", unlocked: false },
  { id: "lvl5", icon: "⭐", name: "Rising Star", desc: "Reach Level 5", unlocked: false },
  { id: "lvl10", icon: "🌟", name: "Superstar", desc: "Reach Level 10", unlocked: false },
  { id: "combo5", icon: "🎯", name: "Combo Master", desc: "5x combo streak", unlocked: false },
  { id: "allsub", icon: "🎓", name: "Scholar", desc: "Study all 4 subjects", unlocked: false },
  { id: "shop", icon: "🛒", name: "Shopper", desc: "Buy your first item", unlocked: false },
  { id: "chat", icon: "💬", name: "Best Friends", desc: "Chat with Buddy 5 times", unlocked: false },
  { id: "daily", icon: "📅", name: "Dedicated", desc: "Complete a daily challenge", unlocked: false },
];

const SHOP_ITEMS = [
  { id: "5050", icon: "✂️", name: "50/50", desc: "Remove 2 wrong answers", price: 100, type: "powerup" },
  { id: "freeze", icon: "❄️", name: "Time Freeze", desc: "Pause timer for 15s", price: 150, type: "powerup" },
  { id: "hint", icon: "💡", name: "Hint", desc: "Get a hint for any question", price: 80, type: "powerup" },
  { id: "xp2x", icon: "✨", name: "2x XP Boost", desc: "Double XP for 1 game", price: 200, type: "powerup" },
  { id: "shield", icon: "🛡️", name: "Shield", desc: "Protect one heart", price: 120, type: "powerup" },
  { id: "hat_wizard", icon: "🧙", name: "Wizard Hat", desc: "Mystical headwear", price: 300, type: "cosmetic" },
  { id: "hat_crown", icon: "👑", name: "Royal Crown", desc: "Fit for a king", price: 500, type: "cosmetic" },
  { id: "hat_astro", icon: "🚀", name: "Space Helmet", desc: "To infinity!", price: 400, type: "cosmetic" },
  { id: "trail_stars", icon: "⭐", name: "Star Trail", desc: "Sparkle effect", price: 350, type: "cosmetic" },
  { id: "trail_fire", icon: "🔥", name: "Fire Trail", desc: "Blazing effect", price: 350, type: "cosmetic" },
];

const LEADERBOARD = [
  { name: "MathWiz99", xp: 4820, level: 12, avatar: "🦊" },
  { name: "ScienceGirl", xp: 4350, level: 11, avatar: "🐱" },
  { name: "StudyKing", xp: 3900, level: 10, avatar: "🐶" },
  { name: "BrainPower", xp: 3200, level: 9, avatar: "🦉" },
  { name: "QuizMaster", xp: 2800, level: 8, avatar: "🐸" },
  { name: "SmartCookie", xp: 2400, level: 7, avatar: "🐼" },
  { name: "AcePilot", xp: 2100, level: 6, avatar: "🦅" },
];

const AVATARS = [
  { id: 0, emoji: "🦉", name: "Owlbert", color: "#845EF7" },
  { id: 1, emoji: "🦊", name: "Foxley", color: "#FF922B" },
  { id: 2, emoji: "🐱", name: "Whiskers", color: "#F06595" },
  { id: 3, emoji: "🐶", name: "Barkley", color: "#4DABF7" },
  { id: 4, emoji: "🐼", name: "Bamboo", color: "#00C9A7" },
  { id: 5, emoji: "🦅", name: "Skyler", color: "#FFD93D" },
  { id: 6, emoji: "🐸", name: "Ribbit", color: "#51CF66" },
  { id: 7, emoji: "🦋", name: "Flutter", color: "#CC5DE8" },
];

const WEEKLY_STATS = [
  { day: "Mon", xp: 120 }, { day: "Tue", xp: 85 }, { day: "Wed", xp: 200 },
  { day: "Thu", xp: 150 }, { day: "Fri", xp: 0 }, { day: "Sat", xp: 180 }, { day: "Sun", xp: 95 },
];
const MONTHLY_PROGRESS = [
  { week: "W1", score: 65 }, { week: "W2", score: 72 }, { week: "W3", score: 78 }, { week: "W4", score: 85 },
];

/* ═══════════════════════════════════════════════════
   SOUND ENGINE
   ═══════════════════════════════════════════════════ */
const Sounds = {
  _ready: false,
  async init() { if (this._ready) return; try { await Tone.start(); this._ready = true; } catch(e) {} },
  correct() { if (!this._ready) return; const s = new Tone.Synth({ oscillator:{type:"sine"}, envelope:{attack:0.01,decay:0.2,sustain:0,release:0.1} }).toDestination(); s.triggerAttackRelease("C5","8n",Tone.now()); s.triggerAttackRelease("E5","8n",Tone.now()+0.1); s.triggerAttackRelease("G5","8n",Tone.now()+0.2); setTimeout(()=>s.dispose(),1000); },
  wrong() { if (!this._ready) return; const s = new Tone.Synth({ oscillator:{type:"triangle"}, envelope:{attack:0.01,decay:0.3,sustain:0,release:0.1} }).toDestination(); s.triggerAttackRelease("E3","8n",Tone.now()); s.triggerAttackRelease("Eb3","8n",Tone.now()+0.15); setTimeout(()=>s.dispose(),1000); },
  levelUp() { if (!this._ready) return; const s = new Tone.Synth({ oscillator:{type:"sine"}, envelope:{attack:0.01,decay:0.3,sustain:0.1,release:0.3} }).toDestination(); ["C5","E5","G5","C6"].forEach((n,i)=>s.triggerAttackRelease(n,"16n",Tone.now()+i*0.12)); setTimeout(()=>s.dispose(),1500); },
  click() { if (!this._ready) return; const s = new Tone.Synth({ oscillator:{type:"sine"}, envelope:{attack:0.001,decay:0.05,sustain:0,release:0.05} }).toDestination(); s.triggerAttackRelease("A5","32n"); setTimeout(()=>s.dispose(),500); },
  combo() { if (!this._ready) return; const s = new Tone.Synth({ oscillator:{type:"square"}, envelope:{attack:0.01,decay:0.15,sustain:0,release:0.1}, volume:-10 }).toDestination(); ["E5","G5","B5","E6"].forEach((n,i)=>s.triggerAttackRelease(n,"32n",Tone.now()+i*0.06)); setTimeout(()=>s.dispose(),1000); },
  purchase() { if (!this._ready) return; const s = new Tone.Synth({ oscillator:{type:"sine"}, envelope:{attack:0.01,decay:0.4,sustain:0,release:0.2} }).toDestination(); s.triggerAttackRelease("G5","16n",Tone.now()); s.triggerAttackRelease("C6","16n",Tone.now()+0.15); setTimeout(()=>s.dispose(),1000); },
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
      <circle cx={expression==="happy"?40:expression==="excited"?41:38} cy="30" r="5" fill="#1A1A2E" />
      <circle cx={expression==="happy"?64:expression==="excited"?65:62} cy="30" r="5" fill="#1A1A2E" />
      <circle cx="41" cy="28" r="2" fill="white" /><circle cx="65" cy="28" r="2" fill="white" />
      {expression==="happy"&&<path d="M 40 42 Q 50 52 60 42" stroke="#1A1A2E" strokeWidth="2.5" fill="none" strokeLinecap="round"/>}
      {expression==="excited"&&<ellipse cx="50" cy="44" rx="7" ry="5" fill="#1A1A2E"/>}
      {expression==="thinking"&&<path d="M 43 44 Q 50 40 57 44" stroke="#1A1A2E" strokeWidth="2" fill="none" strokeLinecap="round"/>}
      {expression==="sad"&&<path d="M 42 46 Q 50 40 58 46" stroke="#1A1A2E" strokeWidth="2" fill="none" strokeLinecap="round"/>}
      <polygon points="50,10 22,22 50,16 78,22" fill="#1A1A2E" />
      <rect x="32" y="16" width="36" height="5" rx="2" fill="#1A1A2E" />
      <line x1="73" y1="22" x2="78" y2="32" stroke="#1A1A2E" strokeWidth="2" /><circle cx="79" cy="33" r="3" fill={C.yellow} />
      <ellipse cx="38" cy="90" rx="11" ry="5" fill={C.orange} /><ellipse cx="62" cy="90" rx="11" ry="5" fill={C.orange} />
      <ellipse cx="18" cy="58" rx="8" ry="16" fill="#00B89A" transform="rotate(-15 18 58)" />
      <ellipse cx="82" cy="58" rx="8" ry="16" fill="#00B89A" transform="rotate(15 82 58)" />
      {expression==="excited"&&<><circle cx="28" cy="40" r="5" fill="#FF6B6B" opacity="0.3"/><circle cx="72" cy="40" r="5" fill="#FF6B6B" opacity="0.3"/></>}
    </svg>
  );
}

/* ═══════════════════════════════════════════════════
   EFFECTS
   ═══════════════════════════════════════════════════ */
function Confetti({ active }) {
  if (!active) return null;
  const p = Array.from({length:40},(_,i)=>({ id:i, left:Math.random()*100, delay:Math.random()*0.6, color:[C.mint,C.coral,C.purple,C.yellow,C.orange,C.blue,C.pink][i%7], size:5+Math.random()*10, dur:1+Math.random()*2 }));
  return <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:9999}}>{p.map(x=><div key={x.id} style={{position:"absolute",left:`${x.left}%`,top:"-15px",width:x.size,height:x.size,borderRadius:x.id%3===0?"50%":"2px",backgroundColor:x.color,animation:`confettiFall ${x.dur}s ease-in ${x.delay}s forwards`}}/>)}</div>;
}

/* ═══════════════════════════════════════════════════
   UI COMPONENTS
   ═══════════════════════════════════════════════════ */
function XPBar({ current, max, level }) {
  const pct = Math.min((current/max)*100,100);
  return (
    <div style={{display:"flex",alignItems:"center",gap:8,width:"100%"}}>
      <div style={{width:34,height:34,borderRadius:"50%",background:`linear-gradient(135deg, ${C.purple}, ${C.mint})`,display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontWeight:800,fontSize:14,fontFamily:"'Fredoka', sans-serif",flexShrink:0,boxShadow:`0 2px 10px ${C.purple}40`}}>{level}</div>
      <div style={{flex:1}}><div style={{height:12,borderRadius:10,background:"rgba(255,255,255,0.1)",overflow:"hidden"}}><div style={{height:"100%",width:`${pct}%`,borderRadius:10,background:`linear-gradient(90deg, ${C.mint}, ${C.yellow})`,transition:"width 0.8s cubic-bezier(0.4, 0, 0.2, 1)",boxShadow:`0 0 12px ${C.mint}40`}}/></div></div>
      <span style={{fontSize:11,color:C.textDim,fontWeight:700,flexShrink:0}}>{current}/{max}</span>
    </div>
  );
}

function BottomNav({ active, onNavigate }) {
  const tabs = [{id:"home",icon:"🏠",label:"Home"},{id:"roadmap",icon:"🗺️",label:"Journey"},{id:"leaderboard",icon:"🏆",label:"Ranks"},{id:"stats",icon:"📊",label:"Stats"},{id:"character",icon:"👤",label:"Profile"}];
  return (
    <div style={{display:"flex",justifyContent:"space-around",padding:"8px 0 12px",background:C.bgCard,borderTop:`1px solid ${C.bgLight}`}}>
      {tabs.map(t=>(
        <div key={t.id} onClick={()=>{Sounds.click();onNavigate(t.id);}} style={{textAlign:"center",cursor:"pointer",transition:"transform 0.15s"}} onMouseEnter={e=>e.currentTarget.style.transform="scale(1.1)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
          <div style={{fontSize:20,opacity:active===t.id?1:0.4,transition:"opacity 0.2s"}}>{t.icon}</div>
          <div style={{fontSize:9,fontWeight:700,marginTop:2,color:active===t.id?C.mint:C.textDim}}>{t.label}</div>
          {active===t.id&&<div style={{width:4,height:4,borderRadius:"50%",background:C.mint,margin:"3px auto 0",boxShadow:`0 0 6px ${C.mint}`}}/>}
        </div>
      ))}
    </div>
  );
}

function Btn({ children, color=C.mint, onClick, small=false }) {
  return <div onClick={()=>{Sounds.click();onClick?.();}} style={{background:`linear-gradient(135deg, ${color}, ${color}CC)`,color:"white",textAlign:"center",padding:small?"10px 20px":"14px 0",borderRadius:50,fontFamily:"'Fredoka', sans-serif",fontWeight:700,fontSize:small?13:16,cursor:"pointer",boxShadow:`0 4px 16px ${color}40`,transition:"transform 0.15s",display:small?"inline-block":"block"}} onMouseEnter={e=>e.currentTarget.style.transform="scale(1.03)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>{children}</div>;
}

/* ═══════════════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════════════ */
export default function StudyBuddy() {
  const [screen, setScreen] = useState("splash");
  const [questions, setQuestions] = useState(SAMPLE_QUESTIONS.math);
  const [selectedMode, setSelectedMode] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [xp, setXP] = useState(120);
  const [totalXP, setTotalXP] = useState(1250);
  const [level, setLevel] = useState(4);
  const [streak] = useState(3);
  const [coins, setCoins] = useState(580);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [studyStep, setStudyStep] = useState(0);
  const [timeLeft, setTimeLeft] = useState(null);
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [xpGain, setXpGain] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("");
  const [fileName, setFileName] = useState("");
  const [hearts, setHearts] = useState(5);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [inventory, setInventory] = useState({"5050":1,freeze:0,hint:1,xp2x:0,shield:0});
  const [ownedCosmetics, setOwnedCosmetics] = useState([]);
  const [equippedHat, setEquippedHat] = useState(null);
  const [equippedTrail, setEquippedTrail] = useState(null);
  const [roadmapProgress] = useState(3);
  const [shopTab, setShopTab] = useState("powerup");
  const [chatMessages, setChatMessages] = useState([{role:"buddy",text:"Hey there! 👋 I'm Buddy, your study companion! Ask me anything about your homework or just say hi!"}]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [usedPowerups, setUsedPowerups] = useState({});
  const [xpBoost, setXpBoost] = useState(false);
  const [dailyComplete, setDailyComplete] = useState(false);
  const [showAchievement, setShowAchievement] = useState(null);
  const [hiddenOptions, setHiddenOptions] = useState([]);
  const [showHint, setShowHint] = useState(false);
  const [frozen, setFrozen] = useState(false);
  const timerRef = useRef(null);
  const fileInputRef = useRef(null);
  const chatEndRef = useRef(null);

  const xpForLevel = level * 200;

  useEffect(() => { if (screen==="splash") { const t=setTimeout(()=>nav("home"),2800); return ()=>clearTimeout(t); } }, [screen]);
  useEffect(() => { if (selectedMode==="test"&&screen==="play"&&timeLeft>0&&!frozen) { timerRef.current=setTimeout(()=>setTimeLeft(t=>t-1),1000); return ()=>clearTimeout(timerRef.current); } if (timeLeft===0&&selectedMode==="test") nav("results"); }, [timeLeft,selectedMode,screen,frozen]);
  useEffect(() => { chatEndRef.current?.scrollIntoView({behavior:"smooth"}); }, [chatMessages]);

  const nav = (to) => {
    setScreen(to);
    if (["home","roadmap","leaderboard","stats","character"].includes(to)) setActiveTab(to);
  };

  const addXP = useCallback((amount) => {
    const amt = xpBoost ? amount*2 : amount;
    setXpGain(`+${amt} XP`);
    setTimeout(()=>setXpGain(null),1200);
    const newXP = xp + amt;
    if (newXP >= xpForLevel) { setXP(newXP-xpForLevel); setLevel(l=>l+1); setShowConfetti(true); Sounds.levelUp(); setTimeout(()=>setShowConfetti(false),3000); }
    else setXP(newXP);
    setTotalXP(t=>t+amt);
  }, [xp, xpForLevel, xpBoost]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    setFileName(file.name); setLoading(true);
    const msgs=["📄 Reading your homework...","🧠 Buddy is understanding the problems...","✨ Creating your study experience...","🎮 Gamifying your questions..."];
    let i=0; setLoadingMsg(msgs[0]);
    const iv=setInterval(()=>{i++;if(i<msgs.length)setLoadingMsg(msgs[i]);},1400);
    try {
      const base64=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result.split(",")[1]);r.onerror=rej;r.readAsDataURL(file);});
      const isPDF=file.type==="application/pdf"; const isImage=file.type.startsWith("image/");
      const cb=isPDF?{type:"document",source:{type:"base64",media_type:"application/pdf",data:base64}}:isImage?{type:"image",source:{type:"base64",media_type:file.type,data:base64}}:{type:"text",text:atob(base64)};
      const resp=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:4000,messages:[{role:"user",content:[cb,{type:"text",text:`Extract all questions from this homework. Return ONLY valid JSON array (no markdown):
[{"question":"text","options":["A","B","C","D"],"correct":0,"explanation":"why","steps":["step1","step2","step3"],"difficulty":"easy|medium|hard"}]
Generate 4 plausible options, clear explanations, and 3-5 step solutions. Return 3+ questions. ONLY JSON.`}]}]})});
      const data=await resp.json();const text=data.content.map(c=>c.text||"").join("").replace(/```json|```/g,"").trim();
      const parsed=JSON.parse(text);if(Array.isArray(parsed)&&parsed.length>0&&parsed[0].question)setQuestions(parsed);
    } catch(err){ console.log("Using sample questions:",err); }
    clearInterval(iv); setLoading(false); nav("modeSelect");
  };

  const usePowerup = (id) => {
    if(inventory[id]<=0||usedPowerups[id])return;
    setInventory(inv=>({...inv,[id]:inv[id]-1})); setUsedPowerups(u=>({...u,[id]:true})); Sounds.purchase();
    if(id==="5050"){const q=questions[currentQ];const wrong=q.options.map((_,i)=>i).filter(i=>i!==q.correct);setHiddenOptions(wrong.sort(()=>Math.random()-0.5).slice(0,2));}
    if(id==="freeze"){setFrozen(true);setTimeout(()=>setFrozen(false),15000);}
    if(id==="hint")setShowHint(true);
    if(id==="xp2x")setXpBoost(true);
  };

  const handleAnswer = (idx) => {
    if(answered!==null)return; Sounds.init(); setAnswered(idx);
    const correct=idx===questions[currentQ].correct;
    if(correct){Sounds.correct();setScore(s=>s+1);const nc=combo+1;setCombo(nc);if(nc>maxCombo)setMaxCombo(nc);if(nc>=2)Sounds.combo();addXP(25+Math.min(nc-1,4)*5);setCoins(c=>c+10+(nc>=3?5:0));if(selectedMode==="adventure"){setShowConfetti(true);setTimeout(()=>setShowConfetti(false),2000);}}
    else{Sounds.wrong();setCombo(0);if(selectedMode==="adventure")setHearts(h=>Math.max(0,h-1));}
  };

  const nextQuestion = () => {
    if(currentQ+1>=questions.length){nav("results");}
    else{setCurrentQ(c=>c+1);setAnswered(null);setStudyStep(0);setHiddenOptions([]);setShowHint(false);setUsedPowerups(u=>({...u,"5050":false,hint:false}));}
  };

  const startMode = (mode) => {
    Sounds.init();setSelectedMode(mode);setCurrentQ(0);setScore(0);setAnswered(null);setStudyStep(0);setHearts(5);setCombo(0);setMaxCombo(0);setUsedPowerups({});setHiddenOptions([]);setShowHint(false);setXpBoost(false);setFrozen(false);
    if(mode==="test")setTimeLeft(questions.length*30);nav("play");
  };

  const goHome = () => {nav("home");setSelectedMode(null);setActiveTab("home");};
  const formatTime = (s) => `${Math.floor(s/60)}:${(s%60).toString().padStart(2,"0")}`;

  const sendChat = async () => {
    if(!chatInput.trim())return;const userMsg=chatInput.trim();setChatInput("");
    setChatMessages(msgs=>[...msgs,{role:"user",text:userMsg}]);setChatLoading(true);
    try{
      const resp=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,system:"You are Buddy, a friendly AI study tutor mascot for kids (ages 8-17). You're enthusiastic, encouraging, and explain things simply. Use emojis. Keep responses short (2-3 sentences). Always be positive!",messages:chatMessages.filter(m=>m.role!=="buddy").map(m=>({role:m.role==="buddy"?"assistant":m.role,content:m.text})).concat([{role:"user",content:userMsg}])})});
      const data=await resp.json();const reply=data.content.map(c=>c.text||"").join("");
      setChatMessages(msgs=>[...msgs,{role:"buddy",text:reply}]);
    }catch{setChatMessages(msgs=>[...msgs,{role:"buddy",text:"Oops! Try again in a sec! 🤔"}]);}
    setChatLoading(false);
  };

  /* ═════════ SCREENS ═════════ */

  const renderSplash = () => (
    <div style={{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:`linear-gradient(180deg, ${C.bg} 0%, #1A0F3C 100%)`,position:"relative",overflow:"hidden"}}>
      {Array.from({length:20},(_,i)=><div key={i} style={{position:"absolute",width:3,height:3,borderRadius:"50%",background:"white",left:`${Math.random()*100}%`,top:`${Math.random()*100}%`,opacity:0.3+Math.random()*0.5,animation:`pulse ${1+Math.random()*2}s ease-in-out ${Math.random()}s infinite`}}/>)}
      <div style={{animation:"popIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",position:"relative"}}>
        <BuddyMascot size={130} expression="excited" animate />
        <div style={{position:"absolute",top:-5,right:-5,fontSize:24,animation:"pulse 1s infinite"}}>✨</div>
      </div>
      <h1 style={{fontFamily:"'Fredoka', sans-serif",fontSize:40,fontWeight:700,color:"white",marginTop:16,animation:"slideUp 0.8s ease 0.3s both",letterSpacing:-1}}>StudyBuddy</h1>
      <p style={{color:C.textDim,fontSize:15,fontWeight:600,animation:"slideUp 0.8s ease 0.5s both"}}>Learning made fun! 🎮✨</p>
      <div style={{marginTop:40,width:44,height:44,border:`3px solid ${C.bgLight}`,borderTopColor:C.mint,borderRadius:"50%",animation:"spin 0.8s linear infinite"}}/>
    </div>
  );

  const renderHome = () => (
    <div style={{height:"100%",display:"flex",flexDirection:"column",background:C.bg}}>
      <div style={{background:`linear-gradient(135deg, ${C.bgCard}, ${C.bgLight})`,padding:"18px 20px 26px",borderRadius:"0 0 28px 28px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-40,right:-40,width:140,height:140,borderRadius:"50%",background:`${C.mint}08`}}/>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div><p style={{fontSize:12,color:C.textDim,fontWeight:600}}>Welcome back!</p><h2 style={{fontFamily:"'Fredoka', sans-serif",fontSize:22,fontWeight:700,color:"white"}}>Student 🎓</h2></div>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{background:C.bgLight,borderRadius:50,padding:"5px 12px",display:"flex",alignItems:"center",gap:4}}><span style={{fontSize:14}}>🪙</span><span style={{fontFamily:"'Fredoka', sans-serif",fontWeight:700,fontSize:14,color:C.yellow}}>{coins}</span></div>
            <div onClick={()=>nav("character")} style={{cursor:"pointer",width:46,height:46,borderRadius:"50%",background:avatar.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,boxShadow:`0 2px 12px ${avatar.color}40`,border:"2px solid rgba(255,255,255,0.2)"}}>{avatar.emoji}</div>
          </div>
        </div>
        <div style={{marginTop:14}}><XPBar current={xp} max={xpForLevel} level={level}/></div>
      </div>

      <div style={{flex:1,overflow:"auto",padding:"14px 16px 0"}}>
        <div style={{display:"flex",gap:8,marginBottom:14,animation:"slideUp 0.4s ease 0.1s both"}}>
          {[{icon:"🔥",val:`${streak} days`,label:"Streak"},{icon:"⭐",val:totalXP,label:"Total XP"},{icon:"🎯",val:`${maxCombo}x`,label:"Best Combo"}].map((s,i)=>(
            <div key={i} style={{flex:1,background:C.bgCard,borderRadius:16,padding:"10px 6px",textAlign:"center",border:`1px solid ${C.bgLight}`}}>
              <div style={{fontSize:18}}>{s.icon}</div><div style={{fontSize:15,fontWeight:800,color:"white",fontFamily:"'Fredoka', sans-serif"}}>{s.val}</div><div style={{fontSize:9,color:C.textDim,fontWeight:600}}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Daily Challenge */}
        <div onClick={()=>{if(!dailyComplete){setDailyComplete(true);addXP(50);setCoins(c=>c+50);setShowAchievement({icon:"📅",name:"Daily Done!"});setTimeout(()=>setShowAchievement(null),2000);}}}
          style={{background:dailyComplete?C.bgCard:`linear-gradient(135deg, ${C.yellow}22, ${C.orange}22)`,borderRadius:16,padding:"14px 18px",marginBottom:14,cursor:dailyComplete?"default":"pointer",border:dailyComplete?`1px solid ${C.bgLight}`:`1px solid ${C.yellow}44`,animation:"slideUp 0.4s ease 0.15s both",display:"flex",alignItems:"center",gap:14}}>
          <div style={{fontSize:28}}>{dailyComplete?"✅":"🎯"}</div>
          <div style={{flex:1}}><h4 style={{fontFamily:"'Fredoka', sans-serif",fontSize:14,color:dailyComplete?C.textDim:C.yellow,fontWeight:700}}>{dailyComplete?"Daily Challenge Complete!":"Daily Challenge"}</h4><p style={{fontSize:11,color:C.textDim}}>{dailyComplete?"+50 XP, +50 coins earned!":"Tap to claim +50 XP & 50 coins!"}</p></div>
          {!dailyComplete&&<div style={{background:C.yellow,borderRadius:8,padding:"4px 10px",fontSize:11,fontWeight:800,color:C.bg}}>CLAIM</div>}
        </div>

        {/* Quick Actions */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14,animation:"slideUp 0.4s ease 0.2s both"}}>
          {[{icon:"🛒",label:"Shop",screen:"shop",color:C.pink},{icon:"💬",label:"Chat with Buddy",screen:"chat",color:C.blue},{icon:"🏅",label:"Achievements",screen:"achievements",color:C.yellow},{icon:"🗺️",label:"Journey Map",screen:"roadmap",color:C.purple}].map((a,i)=>(
            <div key={i} onClick={()=>nav(a.screen)} style={{background:C.bgCard,borderRadius:16,padding:"14px",cursor:"pointer",border:`1px solid ${C.bgLight}`,transition:"transform 0.15s, border-color 0.2s",display:"flex",alignItems:"center",gap:10}}
              onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.03)";e.currentTarget.style.borderColor=a.color+"60";}}
              onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";e.currentTarget.style.borderColor=C.bgLight;}}>
              <div style={{fontSize:24}}>{a.icon}</div><span style={{fontFamily:"'Fredoka', sans-serif",fontSize:13,fontWeight:700,color:"white"}}>{a.label}</span>
            </div>
          ))}
        </div>

        {/* Upload */}
        <div onClick={()=>fileInputRef.current?.click()} style={{background:C.bgCard,borderRadius:20,padding:22,textAlign:"center",cursor:"pointer",border:`2px dashed ${C.mint}44`,transition:"border-color 0.3s",marginBottom:14,animation:"slideUp 0.4s ease 0.25s both"}}
          onMouseEnter={e=>e.currentTarget.style.borderColor=C.mint} onMouseLeave={e=>e.currentTarget.style.borderColor=C.mint+"44"}>
          <div style={{fontSize:40,marginBottom:6}}>📚</div>
          <h3 style={{fontFamily:"'Fredoka', sans-serif",fontSize:16,color:"white",marginBottom:4}}>Upload Homework</h3>
          <p style={{fontSize:12,color:C.textDim}}>PDF, photo, or document</p>
          <div style={{marginTop:12,display:"inline-block",background:`linear-gradient(135deg, ${C.mint}, ${C.mintDk})`,color:"white",padding:"9px 26px",borderRadius:50,fontWeight:700,fontSize:13}}>Choose File</div>
          <input ref={fileInputRef} type="file" accept=".pdf,.png,.jpg,.jpeg,.doc,.docx,.txt" style={{display:"none"}} onChange={handleFileUpload}/>
        </div>

        {/* Subjects */}
        <h4 style={{fontFamily:"'Fredoka', sans-serif",fontSize:14,color:"white",marginBottom:10,animation:"slideUp 0.4s ease 0.3s both"}}>Quick Play by Subject</h4>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:20,animation:"slideUp 0.4s ease 0.3s both"}}>
          {SUBJECTS.map(s=>(
            <div key={s.id} onClick={()=>{setQuestions(SAMPLE_QUESTIONS[s.id]);setFileName(`${s.name} Practice`);nav("modeSelect");}}
              style={{background:s.gradient,borderRadius:16,padding:"16px",cursor:"pointer",transition:"transform 0.15s",boxShadow:`0 4px 16px ${s.color}30`}}
              onMouseEnter={e=>e.currentTarget.style.transform="scale(1.04)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
              <div style={{fontSize:28,marginBottom:4}}>{s.icon}</div>
              <h4 style={{fontFamily:"'Fredoka', sans-serif",fontSize:15,color:"white",fontWeight:700}}>{s.name}</h4>
              <p style={{fontSize:10,color:"rgba(255,255,255,0.7)"}}>{SAMPLE_QUESTIONS[s.id].length} questions</p>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="home" onNavigate={nav}/>
    </div>
  );

  const renderLoading = () => (
    <div style={{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:C.bg,padding:40}}>
      <BuddyMascot size={100} expression="thinking" animate/>
      <div style={{marginTop:20,width:50,height:50,borderRadius:"50%",border:`3px solid ${C.bgLight}`,borderTopColor:C.mint,animation:"spin 0.8s linear infinite"}}/>
      <p style={{marginTop:16,fontFamily:"'Fredoka', sans-serif",fontSize:18,color:"white",textAlign:"center"}}>{loadingMsg}</p>
      <p style={{fontSize:12,color:C.textDim,marginTop:6}}>{fileName}</p>
    </div>
  );

  const renderModeSelect = () => (
    <div style={{height:"100%",display:"flex",flexDirection:"column",background:C.bg,padding:20}}>
      <div onClick={goHome} style={{cursor:"pointer",fontSize:13,color:C.textDim,fontWeight:700,marginBottom:8}}>← Back</div>
      <div style={{textAlign:"center",marginBottom:8}}><BuddyMascot size={65} expression="excited"/></div>
      <h2 style={{fontFamily:"'Fredoka', sans-serif",fontSize:22,textAlign:"center",color:"white",marginBottom:4}}>Choose Your Path!</h2>
      <p style={{textAlign:"center",fontSize:12,color:C.textDim,marginBottom:20}}>{questions.length} questions from <strong style={{color:C.mint}}>{fileName}</strong></p>
      <div style={{display:"flex",flexDirection:"column",gap:14,flex:1,justifyContent:"center"}}>
        {[
          {mode:"adventure",icon:"⚔️",title:"Adventure Mode",desc:"Hearts, combos, and XP!",color:C.mint,gradient:`linear-gradient(135deg, ${C.mint}, #00E5C4)`},
          {mode:"study",icon:"📖",title:"Study Mode",desc:"Step-by-step breakdowns.",color:C.purple,gradient:`linear-gradient(135deg, ${C.purple}, #A78BFA)`},
          {mode:"test",icon:"⏱️",title:"Test Mode",desc:"Timed challenge — use power-ups!",color:C.coral,gradient:`linear-gradient(135deg, ${C.coral}, #FF8A8A)`},
        ].map((m,i)=>(
          <div key={m.mode} onClick={()=>startMode(m.mode)} style={{background:m.gradient,borderRadius:20,padding:"20px",cursor:"pointer",display:"flex",alignItems:"center",gap:16,color:"white",transition:"transform 0.2s",animation:`slideIn 0.4s ease ${i*0.1}s both`,boxShadow:`0 4px 24px ${m.color}35`}}
            onMouseEnter={e=>e.currentTarget.style.transform="scale(1.03)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
            <div style={{width:50,height:50,borderRadius:16,background:"rgba(255,255,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>{m.icon}</div>
            <div><h3 style={{fontFamily:"'Fredoka', sans-serif",fontSize:17,fontWeight:700,marginBottom:2}}>{m.title}</h3><p style={{fontSize:12,opacity:0.85}}>{m.desc}</p></div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPowerupBar = () => {
    const avail=Object.entries(inventory).filter(([k,c])=>c>0&&!usedPowerups[k]);
    if(!avail.length)return null;
    const icons={"5050":"✂️",freeze:"❄️",hint:"💡",xp2x:"✨",shield:"🛡️"};
    return <div style={{display:"flex",gap:6,padding:"6px 18px",overflowX:"auto"}}>{avail.map(([id,count])=>(
      <div key={id} onClick={()=>usePowerup(id)} style={{background:C.bgLight,borderRadius:10,padding:"6px 12px",cursor:"pointer",display:"flex",alignItems:"center",gap:4,border:`1px solid ${C.bgLight}`,transition:"border-color 0.2s",flexShrink:0}}
        onMouseEnter={e=>e.currentTarget.style.borderColor=C.yellow} onMouseLeave={e=>e.currentTarget.style.borderColor=C.bgLight}>
        <span style={{fontSize:16}}>{icons[id]}</span><span style={{fontSize:10,fontWeight:700,color:C.textDim}}>×{count}</span>
      </div>
    ))}</div>;
  };

  const renderPlay = () => {
    const q=questions[currentQ]; if(!q) return null;
    const isStudy=selectedMode==="study";
    const isAdv=selectedMode==="adventure";
    const isTest=selectedMode==="test";

    if(isStudy) return (
      <div style={{height:"100%",display:"flex",flexDirection:"column",background:C.bg}}>
        <div style={{display:"flex",alignItems:"center",gap:12,padding:"12px 18px",background:C.bgCard,borderBottom:`1px solid ${C.bgLight}`}}>
          <div onClick={goHome} style={{cursor:"pointer",fontSize:18,color:C.textDim}}>✕</div>
          <div style={{flex:1,textAlign:"center"}}><span style={{fontFamily:"'Fredoka', sans-serif",fontWeight:700,color:"white",fontSize:14}}>📖 Study — {currentQ+1}/{questions.length}</span></div>
        </div>
        <div style={{flex:1,padding:18,overflow:"auto"}}>
          <div style={{background:`linear-gradient(135deg, ${C.purple}, #A78BFA)`,borderRadius:18,padding:20,color:"white",marginBottom:16,animation:"slideUp 0.3s ease"}}>
            <p style={{fontSize:10,fontWeight:700,opacity:0.7,marginBottom:4}}>QUESTION {currentQ+1}</p>
            <h3 style={{fontFamily:"'Fredoka', sans-serif",fontSize:17,lineHeight:1.4}}>{q.question}</h3>
          </div>
          <h4 style={{fontFamily:"'Fredoka', sans-serif",fontSize:13,color:"white",marginBottom:10}}>Step-by-Step Solution</h4>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {q.steps.map((step,i)=>{const rev=i<=studyStep;return(
              <div key={i} onClick={()=>{if(i===studyStep+1)setStudyStep(i);}} style={{background:rev?C.bgCard:C.bgLight,borderRadius:14,padding:rev?14:10,display:"flex",gap:10,alignItems:"flex-start",cursor:i===studyStep+1?"pointer":"default",opacity:rev?1:0.4,transition:"all 0.3s",border:`1px solid ${rev?C.bgLight:"transparent"}`,animation:rev?"slideIn 0.3s ease":"none"}}>
                <div style={{width:26,height:26,borderRadius:"50%",background:rev?`linear-gradient(135deg, ${C.mint}, ${C.purple})`:C.bgLight,color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:12,flexShrink:0}}>{rev?"✓":i+1}</div>
                <p style={{fontSize:13,color:rev?"white":C.textDim,lineHeight:1.4,fontWeight:rev?600:400}}>{rev?step:"Tap to reveal..."}</p>
              </div>
            );})}
          </div>
          {studyStep<q.steps.length-1&&<div onClick={()=>setStudyStep(s=>s+1)} style={{marginTop:14,textAlign:"center",color:C.purple,fontWeight:700,fontSize:13,cursor:"pointer"}}>Reveal Next Step →</div>}
          {studyStep>=q.steps.length-1&&(
            <div style={{marginTop:16,background:`${C.mint}15`,borderRadius:14,padding:16,animation:"popIn 0.4s ease",border:`1px solid ${C.mint}30`}}>
              <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:6}}><BuddyMascot size={32} expression="happy"/><h4 style={{fontFamily:"'Fredoka', sans-serif",fontSize:14,color:C.mint}}>Great work! 🎉</h4></div>
              <p style={{fontSize:12,color:C.textDim}}>Answer: <strong style={{color:"white"}}>{q.options[q.correct]}</strong></p>
            </div>
          )}
        </div>
        {studyStep>=q.steps.length-1&&<div style={{padding:"0 18px 18px"}}><Btn onClick={()=>{addXP(15);nextQuestion();}} color={C.purple}>{currentQ+1>=questions.length?"Finish! 🎉":"Next Question →"}</Btn></div>}
      </div>
    );

    // Adventure & Test
    return (
      <div style={{height:"100%",display:"flex",flexDirection:"column",background:C.bg,position:"relative"}}>
        {combo>=2&&<div style={{position:"absolute",top:10,left:"50%",transform:"translateX(-50%)",background:`linear-gradient(135deg, ${C.orange}, ${C.coral})`,borderRadius:50,padding:"4px 16px",animation:"popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",boxShadow:`0 4px 16px ${C.orange}60`,zIndex:10}}><span style={{fontFamily:"'Fredoka', sans-serif",fontWeight:800,fontSize:14,color:"white"}}>🔥 {combo}x COMBO!</span></div>}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 16px",background:C.bgCard,borderBottom:`1px solid ${C.bgLight}`}}>
          <div onClick={goHome} style={{cursor:"pointer",fontSize:18,color:C.textDim}}>✕</div>
          <div style={{flex:1,margin:"0 10px"}}><div style={{height:8,borderRadius:8,background:C.bgLight,overflow:"hidden"}}><div style={{height:"100%",width:`${((currentQ+(answered!==null?1:0))/questions.length)*100}%`,background:`linear-gradient(90deg, ${C.mint}, ${C.yellow})`,borderRadius:8,transition:"width 0.5s ease"}}/></div></div>
          {isAdv&&<div style={{display:"flex",gap:1}}>{Array.from({length:5},(_,i)=><span key={i} style={{fontSize:14,opacity:i<hearts?1:0.2}}>❤️</span>)}</div>}
          {isTest&&<div style={{fontFamily:"'Fredoka', sans-serif",fontSize:20,fontWeight:700,color:timeLeft<30?C.coral:"white",animation:timeLeft<30?"pulse 0.5s infinite":frozen?"glow 1s infinite":"none"}}>{frozen&&"❄️"}{formatTime(timeLeft)}</div>}
        </div>
        {answered===null&&renderPowerupBar()}
        {isAdv&&<div style={{textAlign:"center",padding:"10px 0 4px",animation:"popIn 0.4s ease"}}><div style={{display:"inline-block",background:`linear-gradient(135deg, ${C.yellow}, ${C.orange})`,borderRadius:50,padding:"4px 18px",fontFamily:"'Fredoka', sans-serif",fontWeight:700,fontSize:12,color:C.bg,boxShadow:`0 3px 12px ${C.yellow}40`}}>⭐ Level {currentQ+1} of {questions.length}</div></div>}
        {xpBoost&&<div style={{textAlign:"center",padding:"4px 0"}}><span style={{background:`${C.yellow}30`,borderRadius:50,padding:"3px 14px",fontSize:11,fontWeight:700,color:C.yellow}}>✨ 2x XP ACTIVE</span></div>}
        <div style={{flex:1,padding:"10px 18px",display:"flex",flexDirection:"column",overflow:"auto"}}>
          <div style={{background:C.bgCard,borderRadius:18,padding:20,marginBottom:14,boxShadow:"0 4px 20px rgba(0,0,0,0.2)",animation:"slideUp 0.3s ease",position:"relative",border:`1px solid ${C.bgLight}`}}>
            {xpGain&&<div style={{position:"absolute",top:-10,right:16,fontFamily:"'Fredoka', sans-serif",fontWeight:800,fontSize:20,color:C.mint,animation:"floatUp 1.2s ease forwards",textShadow:"0 2px 8px rgba(0,0,0,0.3)",zIndex:10}}>{xpGain}</div>}
            {q.difficulty&&<span style={{fontSize:10,fontWeight:700,color:q.difficulty==="easy"?C.success:q.difficulty==="medium"?C.yellow:C.coral,textTransform:"uppercase",letterSpacing:1}}>{q.difficulty}</span>}
            <h3 style={{fontFamily:"'Fredoka', sans-serif",fontSize:17,color:"white",lineHeight:1.5,marginTop:4}}>{q.question}</h3>
            {showHint&&q.steps&&<p style={{marginTop:10,fontSize:12,color:C.yellow,background:`${C.yellow}15`,borderRadius:8,padding:"6px 10px"}}>💡 Hint: {q.steps[0]}</p>}
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {q.options.map((opt,i)=>{
              if(hiddenOptions.includes(i))return<div key={i} style={{height:48,borderRadius:14,background:C.bgLight,opacity:0.2,border:`2px dashed ${C.bgLight}`}}/>;
              let bg=C.bgCard,border=`2px solid ${C.bgLight}`,color="white";
              if(answered!==null){if(i===q.correct){bg=`${C.success}20`;border=`2px solid ${C.success}`;color=C.success;}else if(i===answered&&i!==q.correct){bg=`${C.danger}20`;border=`2px solid ${C.danger}`;color=C.danger;}}
              return(
                <div key={i} onClick={()=>handleAnswer(i)} style={{background:bg,border,borderRadius:14,padding:"13px 16px",cursor:answered===null?"pointer":"default",fontWeight:700,fontSize:14,color,transition:"all 0.15s",animation:`slideIn 0.25s ease ${i*0.05}s both`}}
                  onMouseEnter={e=>{if(answered===null){e.currentTarget.style.transform="scale(1.02)";e.currentTarget.style.borderColor=C.mint;}}}
                  onMouseLeave={e=>{if(answered===null){e.currentTarget.style.transform="scale(1)";e.currentTarget.style.borderColor=C.bgLight;}}}>
                  <span style={{display:"inline-block",width:24,height:24,borderRadius:7,background:answered===null?C.bgLight:"transparent",textAlign:"center",lineHeight:"24px",fontSize:12,marginRight:10,fontWeight:800}}>
                    {answered!==null?(i===q.correct?"✓":i===answered?"✗":String.fromCharCode(65+i)):String.fromCharCode(65+i)}
                  </span>{opt}
                </div>
              );
            })}
          </div>
          {answered!==null&&(
            <div style={{marginTop:12,background:answered===q.correct?`${C.success}10`:`${C.orange}10`,borderRadius:14,padding:14,animation:"slideUp 0.3s ease",border:`1px solid ${answered===q.correct?C.success:C.orange}20`}}>
              <div style={{display:"flex",gap:8,alignItems:"flex-start"}}>
                <BuddyMascot size={34} expression={answered===q.correct?"happy":"sad"}/>
                <div>
                  <p style={{fontSize:12,fontWeight:700,color:answered===q.correct?C.success:C.orange,marginBottom:2}}>{answered===q.correct?(combo>=3?`🔥 ${combo}x COMBO! Amazing!`:"Correct! 🎉"):"Not quite! 💪"}</p>
                  <p style={{fontSize:12,lineHeight:1.4,color:C.textDim}}>{q.explanation}</p>
                </div>
              </div>
            </div>
          )}
        </div>
        {answered!==null&&<div style={{padding:"0 18px 18px"}}><Btn onClick={nextQuestion} color={isAdv?C.mint:C.coral}>{currentQ+1>=questions.length?"See Results! 🎉":"Continue →"}</Btn></div>}
      </div>
    );
  };

  const renderResults = () => {
    const pct=Math.round((score/questions.length)*100); const great=pct>=70;
    return (
      <div style={{height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:C.bg,padding:28,textAlign:"center"}}>
        <div style={{animation:"popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)"}}><BuddyMascot size={90} expression={great?"excited":"happy"} animate/></div>
        <h2 style={{fontFamily:"'Fredoka', sans-serif",fontSize:28,color:"white",marginTop:12,animation:"slideUp 0.5s ease 0.2s both"}}>{pct===100?"PERFECT! 💯":great?"Amazing! 🎉":"Good Try! 💪"}</h2>
        <div style={{marginTop:20,width:120,height:120,borderRadius:"50%",background:C.bgCard,boxShadow:`0 8px 32px rgba(0,0,0,0.3), 0 0 0 4px ${great?C.mint:C.orange}30`,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",animation:"popIn 0.5s ease 0.3s both"}}>
          <span style={{fontFamily:"'Fredoka', sans-serif",fontSize:40,fontWeight:700,color:great?C.mint:C.orange}}>{pct}%</span>
          <span style={{fontSize:11,color:C.textDim,fontWeight:600}}>{score}/{questions.length}</span>
        </div>
        <div style={{display:"flex",gap:16,marginTop:20,animation:"slideUp 0.5s ease 0.4s both"}}>
          {[{icon:"⭐",value:`+${score*(xpBoost?50:25)}`,label:"XP"},{icon:"🪙",value:`+${score*10}`,label:"Coins"},{icon:"🔥",value:`${maxCombo}x`,label:"Max Combo"}].map((r,i)=>(
            <div key={i} style={{textAlign:"center"}}><div style={{fontSize:24}}>{r.icon}</div><div style={{fontFamily:"'Fredoka', sans-serif",fontSize:16,fontWeight:700,color:"white"}}>{r.value}</div><div style={{fontSize:10,color:C.textDim}}>{r.label}</div></div>
          ))}
        </div>
        <div style={{width:"100%",marginTop:28,display:"flex",flexDirection:"column",gap:10}}>
          <Btn onClick={()=>startMode(selectedMode)} color={C.mint}>Play Again 🔄</Btn>
          <Btn onClick={goHome} color={C.bgLight}>Home 🏠</Btn>
        </div>
      </div>
    );
  };

  const renderRoadmap = () => (
    <div style={{height:"100%",display:"flex",flexDirection:"column",background:C.bg}}>
      <div style={{padding:"14px 18px",background:C.bgCard,borderBottom:`1px solid ${C.bgLight}`,textAlign:"center"}}><h3 style={{fontFamily:"'Fredoka', sans-serif",fontSize:17,color:"white"}}>🗺️ Learning Journey</h3></div>
      <div style={{flex:1,overflow:"auto",padding:"20px 30px",position:"relative"}}>
        <div style={{position:"absolute",left:"50%",top:20,bottom:20,width:4,background:C.bgLight,borderRadius:4,transform:"translateX(-50%)"}}/>
        {ROADMAP_LEVELS.map((lvl,i)=>{
          const completed=i<roadmapProgress;const current=i===roadmapProgress;const locked=i>roadmapProgress;const isLeft=i%2===0;
          return(
            <div key={lvl.id} style={{display:"flex",justifyContent:isLeft?"flex-start":"flex-end",marginBottom:16,position:"relative",animation:`slideUp 0.3s ease ${i*0.05}s both`}}>
              <div style={{position:"absolute",left:"50%",top:"50%",transform:"translate(-50%, -50%)",width:current?24:16,height:current?24:16,borderRadius:"50%",background:completed?C.mint:current?C.yellow:C.bgLight,border:current?`3px solid ${C.yellow}`:"none",boxShadow:current?`0 0 16px ${C.yellow}60`:completed?`0 0 8px ${C.mint}40`:"none",zIndex:2,animation:current?"pulse 1.5s infinite":"none"}}/>
              <div onClick={()=>{if(current||completed){setQuestions(SAMPLE_QUESTIONS.math.slice(0,3));setFileName(`Level ${lvl.id}: ${lvl.name}`);nav("modeSelect");}}}
                style={{width:"42%",background:completed?`${C.mint}15`:current?`${C.yellow}15`:C.bgCard,borderRadius:16,padding:"12px 14px",cursor:locked?"default":"pointer",border:`1px solid ${completed?C.mint+"30":current?C.yellow+"30":C.bgLight}`,opacity:locked?0.4:1,transition:"transform 0.15s"}}
                onMouseEnter={e=>{if(!locked)e.currentTarget.style.transform="scale(1.05)";}} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:22}}>{completed?"✅":locked?"🔒":lvl.icon}</span>
                  <div><h4 style={{fontFamily:"'Fredoka', sans-serif",fontSize:13,color:completed?C.mint:current?C.yellow:C.textDim,fontWeight:700}}>{lvl.name}</h4><p style={{fontSize:10,color:C.textDim}}>{completed?"Completed ✓":current?"Current Level":`+${lvl.xpReward} XP`}</p></div>
                </div>
                {lvl.type==="boss"&&<span style={{fontSize:9,fontWeight:800,color:C.coral,textTransform:"uppercase",letterSpacing:1}}>BOSS</span>}
              </div>
            </div>
          );
        })}
      </div>
      <BottomNav active="roadmap" onNavigate={nav}/>
    </div>
  );

  const renderLeaderboard = () => {
    const full=[...LEADERBOARD,{name:"You",xp:totalXP,level,avatar:avatar.emoji,isYou:true}].sort((a,b)=>b.xp-a.xp);
    return(
      <div style={{height:"100%",display:"flex",flexDirection:"column",background:C.bg}}>
        <div style={{padding:"14px 18px",background:C.bgCard,borderBottom:`1px solid ${C.bgLight}`,textAlign:"center"}}><h3 style={{fontFamily:"'Fredoka', sans-serif",fontSize:17,color:"white"}}>🏆 Leaderboard</h3></div>
        <div style={{display:"flex",justifyContent:"center",alignItems:"flex-end",gap:10,padding:"20px 20px 10px"}}>
          {[1,0,2].map((rank,vi)=>{const u=full[rank];if(!u)return null;const colors=[C.gold,C.silver,C.bronze];const heights=[100,80,65];
            return(<div key={rank} style={{textAlign:"center",animation:`slideUp 0.4s ease ${vi*0.1}s both`}}>
              <div style={{width:50,height:50,borderRadius:"50%",fontSize:28,display:"flex",alignItems:"center",justifyContent:"center",background:u.isYou?avatar.color:C.bgCard,border:`3px solid ${colors[rank]}`,boxShadow:`0 2px 12px ${colors[rank]}40`,margin:"0 auto 6px"}}>{u.avatar}</div>
              <p style={{fontSize:11,fontWeight:700,color:u.isYou?C.mint:"white",marginBottom:4}}>{u.name}</p>
              <div style={{width:70,height:heights[rank],borderRadius:"12px 12px 0 0",background:`linear-gradient(180deg, ${colors[rank]}40, ${colors[rank]}15)`,border:`1px solid ${colors[rank]}30`,borderBottom:"none",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
                <span style={{fontSize:22}}>{rank===0?"🥇":rank===1?"🥈":"🥉"}</span><span style={{fontSize:11,fontWeight:700,color:C.textDim}}>{u.xp} XP</span>
              </div>
            </div>);
          })}
        </div>
        <div style={{flex:1,overflow:"auto",padding:"0 18px 10px"}}>
          {full.slice(3).map((u,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 14px",marginBottom:6,background:u.isYou?`${C.mint}15`:C.bgCard,borderRadius:12,border:u.isYou?`1px solid ${C.mint}30`:`1px solid ${C.bgLight}`,animation:`slideIn 0.3s ease ${i*0.05}s both`}}>
              <span style={{fontFamily:"'Fredoka', sans-serif",fontSize:14,fontWeight:700,color:C.textDim,width:24}}>#{i+4}</span>
              <span style={{fontSize:22}}>{u.avatar}</span>
              <div style={{flex:1}}><p style={{fontSize:13,fontWeight:700,color:u.isYou?C.mint:"white"}}>{u.name}</p><p style={{fontSize:10,color:C.textDim}}>Lvl {u.level}</p></div>
              <span style={{fontFamily:"'Fredoka', sans-serif",fontSize:14,fontWeight:700,color:C.yellow}}>{u.xp}</span>
            </div>
          ))}
        </div>
        <BottomNav active="leaderboard" onNavigate={nav}/>
      </div>
    );
  };

  const renderStats = () => (
    <div style={{height:"100%",display:"flex",flexDirection:"column",background:C.bg}}>
      <div style={{padding:"14px 18px",background:C.bgCard,borderBottom:`1px solid ${C.bgLight}`,textAlign:"center"}}><h3 style={{fontFamily:"'Fredoka', sans-serif",fontSize:17,color:"white"}}>📊 My Stats</h3></div>
      <div style={{flex:1,overflow:"auto",padding:18}}>
        <div style={{background:C.bgCard,borderRadius:16,padding:16,marginBottom:14,border:`1px solid ${C.bgLight}`}}>
          <h4 style={{fontFamily:"'Fredoka', sans-serif",fontSize:14,color:"white",marginBottom:10}}>🔥 Streak Calendar</h4>
          <div style={{display:"grid",gridTemplateColumns:"repeat(7, 1fr)",gap:4}}>
            {["M","T","W","T","F","S","S"].map((d,i)=><div key={i} style={{textAlign:"center",fontSize:9,color:C.textDim,fontWeight:700}}>{d}</div>)}
            {Array.from({length:28},(_,i)=>{const active=i<20&&[0,1,2,3,5,6,8,9,10,12,13,14,16,17,18,19].includes(i);const today=i===19;
              return<div key={i} style={{aspectRatio:"1",borderRadius:6,background:today?C.mint:active?`${C.mint}40`:C.bgLight,border:today?`2px solid ${C.mint}`:"none",boxShadow:today?`0 0 8px ${C.mint}40`:"none"}}/>;
            })}
          </div>
        </div>
        <div style={{background:C.bgCard,borderRadius:16,padding:16,marginBottom:14,border:`1px solid ${C.bgLight}`}}>
          <h4 style={{fontFamily:"'Fredoka', sans-serif",fontSize:14,color:"white",marginBottom:10}}>📈 Weekly XP</h4>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={WEEKLY_STATS}><XAxis dataKey="day" tick={{fontSize:10,fill:C.textDim}} axisLine={false} tickLine={false}/><YAxis hide/><Tooltip contentStyle={{background:C.bgCard,border:`1px solid ${C.bgLight}`,borderRadius:8,color:"white",fontSize:12}}/><Bar dataKey="xp" fill={C.mint} radius={[6,6,0,0]}/></BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{background:C.bgCard,borderRadius:16,padding:16,marginBottom:14,border:`1px solid ${C.bgLight}`}}>
          <h4 style={{fontFamily:"'Fredoka', sans-serif",fontSize:14,color:"white",marginBottom:10}}>🎯 Score Improvement</h4>
          <ResponsiveContainer width="100%" height={120}>
            <LineChart data={MONTHLY_PROGRESS}><XAxis dataKey="week" tick={{fontSize:10,fill:C.textDim}} axisLine={false} tickLine={false}/><YAxis hide domain={[0,100]}/><Tooltip contentStyle={{background:C.bgCard,border:`1px solid ${C.bgLight}`,borderRadius:8,color:"white",fontSize:12}}/><Line type="monotone" dataKey="score" stroke={C.purple} strokeWidth={3} dot={{fill:C.purple,r:5}}/></LineChart>
          </ResponsiveContainer>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {[{label:"Total XP",value:totalXP,icon:"⭐"},{label:"Questions Done",value:147,icon:"✅"},{label:"Accuracy",value:"78%",icon:"🎯"},{label:"Study Time",value:"4.2 hrs",icon:"⏱️"}].map((s,i)=>(
            <div key={i} style={{background:C.bgCard,borderRadius:14,padding:"12px",textAlign:"center",border:`1px solid ${C.bgLight}`}}>
              <div style={{fontSize:22}}>{s.icon}</div><div style={{fontFamily:"'Fredoka', sans-serif",fontSize:18,fontWeight:700,color:"white"}}>{s.value}</div><div style={{fontSize:10,color:C.textDim}}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="stats" onNavigate={nav}/>
    </div>
  );

  const renderShop = () => (
    <div style={{height:"100%",display:"flex",flexDirection:"column",background:C.bg}}>
      <div style={{display:"flex",alignItems:"center",padding:"14px 18px",background:C.bgCard,borderBottom:`1px solid ${C.bgLight}`}}>
        <div onClick={goHome} style={{cursor:"pointer",fontSize:18,color:C.textDim}}>←</div>
        <h3 style={{flex:1,fontFamily:"'Fredoka', sans-serif",fontSize:17,color:"white",textAlign:"center"}}>🛒 Shop</h3>
        <div style={{background:C.bgLight,borderRadius:50,padding:"4px 12px",display:"flex",alignItems:"center",gap:4}}><span style={{fontSize:13}}>🪙</span><span style={{fontFamily:"'Fredoka', sans-serif",fontWeight:700,fontSize:13,color:C.yellow}}>{coins}</span></div>
      </div>
      <div style={{display:"flex",padding:"12px 18px 0",gap:8}}>
        {[{id:"powerup",label:"⚡ Power-ups"},{id:"cosmetic",label:"✨ Cosmetics"}].map(t=>(
          <div key={t.id} onClick={()=>setShopTab(t.id)} style={{flex:1,textAlign:"center",padding:"8px 0",borderRadius:10,cursor:"pointer",fontFamily:"'Fredoka', sans-serif",fontSize:13,fontWeight:700,background:shopTab===t.id?C.mint+"20":C.bgCard,color:shopTab===t.id?C.mint:C.textDim,border:`1px solid ${shopTab===t.id?C.mint+"40":C.bgLight}`}}>{t.label}</div>
        ))}
      </div>
      <div style={{flex:1,overflow:"auto",padding:18}}>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {SHOP_ITEMS.filter(item=>item.type===shopTab).map((item,i)=>{
            const owned=ownedCosmetics.includes(item.id);const canAfford=coins>=item.price;
            return(
              <div key={item.id} style={{background:C.bgCard,borderRadius:16,padding:"14px 16px",display:"flex",alignItems:"center",gap:14,border:`1px solid ${C.bgLight}`,animation:`slideIn 0.3s ease ${i*0.05}s both`}}>
                <div style={{fontSize:32,width:48,textAlign:"center"}}>{item.icon}</div>
                <div style={{flex:1}}><h4 style={{fontFamily:"'Fredoka', sans-serif",fontSize:14,color:"white",fontWeight:700}}>{item.name}</h4><p style={{fontSize:11,color:C.textDim}}>{item.desc}</p>{item.type==="powerup"&&<p style={{fontSize:10,color:C.mint}}>Owned: {inventory[item.id]||0}</p>}</div>
                <div onClick={()=>{if(canAfford&&!(item.type==="cosmetic"&&owned)){Sounds.purchase();setCoins(c=>c-item.price);if(item.type==="powerup")setInventory(inv=>({...inv,[item.id]:(inv[item.id]||0)+1}));else setOwnedCosmetics(o=>[...o,item.id]);}}}
                  style={{background:owned&&item.type==="cosmetic"?C.bgLight:canAfford?`linear-gradient(135deg, ${C.yellow}, ${C.orange})`:C.bgLight,borderRadius:10,padding:"8px 14px",cursor:canAfford&&!(item.type==="cosmetic"&&owned)?"pointer":"default",opacity:owned&&item.type==="cosmetic"?0.5:canAfford?1:0.4}}>
                  <span style={{fontFamily:"'Fredoka', sans-serif",fontWeight:700,fontSize:12,color:owned&&item.type==="cosmetic"?C.textDim:canAfford?C.bg:C.textDim}}>{owned&&item.type==="cosmetic"?"Owned":`🪙 ${item.price}`}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderAchievements = () => (
    <div style={{height:"100%",display:"flex",flexDirection:"column",background:C.bg}}>
      <div style={{display:"flex",alignItems:"center",padding:"14px 18px",background:C.bgCard,borderBottom:`1px solid ${C.bgLight}`}}>
        <div onClick={goHome} style={{cursor:"pointer",fontSize:18,color:C.textDim}}>←</div>
        <h3 style={{flex:1,fontFamily:"'Fredoka', sans-serif",fontSize:17,color:"white",textAlign:"center"}}>🏅 Achievements</h3><div style={{width:20}}/>
      </div>
      <div style={{flex:1,overflow:"auto",padding:18}}>
        <p style={{fontSize:12,color:C.textDim,marginBottom:14,textAlign:"center"}}>{ACHIEVEMENTS.filter(a=>a.unlocked).length}/{ACHIEVEMENTS.length} unlocked</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          {ACHIEVEMENTS.map((a,i)=>(
            <div key={a.id} style={{background:a.unlocked?`${C.yellow}10`:C.bgCard,borderRadius:16,padding:16,textAlign:"center",border:`1px solid ${a.unlocked?C.yellow+"30":C.bgLight}`,opacity:a.unlocked?1:0.4,animation:`popIn 0.3s ease ${i*0.04}s both`}}>
              <div style={{fontSize:32,marginBottom:4}}>{a.unlocked?a.icon:"🔒"}</div>
              <h4 style={{fontFamily:"'Fredoka', sans-serif",fontSize:12,color:a.unlocked?"white":C.textDim,fontWeight:700}}>{a.name}</h4>
              <p style={{fontSize:10,color:C.textDim,marginTop:2}}>{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderChat = () => (
    <div style={{height:"100%",display:"flex",flexDirection:"column",background:C.bg}}>
      <div style={{display:"flex",alignItems:"center",gap:10,padding:"12px 18px",background:C.bgCard,borderBottom:`1px solid ${C.bgLight}`}}>
        <div onClick={goHome} style={{cursor:"pointer",fontSize:18,color:C.textDim}}>←</div>
        <BuddyMascot size={34} expression="happy"/>
        <div><h4 style={{fontFamily:"'Fredoka', sans-serif",fontSize:14,color:"white"}}>Buddy</h4><p style={{fontSize:10,color:C.mint}}>● Online</p></div>
      </div>
      <div style={{flex:1,overflow:"auto",padding:14,display:"flex",flexDirection:"column",gap:10}}>
        {chatMessages.map((msg,i)=>(
          <div key={i} style={{display:"flex",justifyContent:msg.role==="user"?"flex-end":"flex-start",animation:"slideUp 0.2s ease"}}>
            {msg.role==="buddy"&&<div style={{width:28,height:28,borderRadius:"50%",background:C.mint,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,marginRight:8,flexShrink:0,marginTop:4}}>🦉</div>}
            <div style={{maxWidth:"75%",padding:"10px 14px",borderRadius:msg.role==="user"?"16px 16px 4px 16px":"16px 16px 16px 4px",background:msg.role==="user"?`linear-gradient(135deg, ${C.mint}, ${C.mintDk})`:C.bgCard,color:"white",fontSize:13,lineHeight:1.5,border:msg.role==="buddy"?`1px solid ${C.bgLight}`:"none"}}>{msg.text}</div>
          </div>
        ))}
        {chatLoading&&<div style={{display:"flex",gap:8,alignItems:"center"}}><div style={{width:28,height:28,borderRadius:"50%",background:C.mint,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>🦉</div><div style={{background:C.bgCard,borderRadius:16,padding:"10px 16px",border:`1px solid ${C.bgLight}`}}><div style={{display:"flex",gap:4}}>{[0,1,2].map(i=><div key={i} style={{width:6,height:6,borderRadius:"50%",background:C.textDim,animation:`pulse 1s ease ${i*0.2}s infinite`}}/>)}</div></div></div>}
        <div ref={chatEndRef}/>
      </div>
      <div style={{display:"flex",gap:8,padding:"10px 14px",background:C.bgCard,borderTop:`1px solid ${C.bgLight}`}}>
        <input value={chatInput} onChange={e=>setChatInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")sendChat();}} placeholder="Ask Buddy anything..." style={{flex:1,background:C.bgLight,border:"none",borderRadius:50,padding:"10px 16px",color:"white",fontSize:13,outline:"none",fontFamily:"'Nunito', sans-serif"}}/>
        <div onClick={sendChat} style={{width:40,height:40,borderRadius:"50%",background:`linear-gradient(135deg, ${C.mint}, ${C.mintDk})`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:16,flexShrink:0}}>➤</div>
      </div>
    </div>
  );

  const renderCharacter = () => (
    <div style={{height:"100%",display:"flex",flexDirection:"column",background:C.bg}}>
      <div style={{display:"flex",alignItems:"center",padding:"14px 18px",background:C.bgCard,borderBottom:`1px solid ${C.bgLight}`}}>
        <div onClick={goHome} style={{cursor:"pointer",fontSize:18,color:C.textDim}}>←</div>
        <h3 style={{flex:1,fontFamily:"'Fredoka', sans-serif",fontSize:17,color:"white",textAlign:"center"}}>My Profile</h3><div style={{width:20}}/>
      </div>
      <div style={{flex:1,overflow:"auto",padding:18}}>
        <div style={{textAlign:"center",marginBottom:20}}>
          <div style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:100,height:100,borderRadius:"50%",fontSize:56,background:`linear-gradient(135deg, ${avatar.color}, ${avatar.color}AA)`,boxShadow:`0 4px 24px ${avatar.color}40`,border:"3px solid rgba(255,255,255,0.15)",animation:"glow 2.5s infinite",position:"relative"}}>
            {avatar.emoji}
            {equippedHat&&<span style={{position:"absolute",top:-10,fontSize:28}}>{equippedHat==="hat_wizard"?"🧙":equippedHat==="hat_crown"?"👑":"🚀"}</span>}
          </div>
          <h3 style={{fontFamily:"'Fredoka', sans-serif",fontSize:20,color:"white",marginTop:10}}>{avatar.name}</h3>
          <p style={{fontSize:12,color:C.textDim}}>Level {level} • {totalXP} XP • 🪙 {coins}</p>
        </div>
        <h4 style={{fontFamily:"'Fredoka', sans-serif",fontSize:14,color:"white",marginBottom:10}}>Choose Avatar</h4>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:8,marginBottom:20}}>
          {AVATARS.map(av=>(
            <div key={av.id} onClick={()=>setAvatar(av)} style={{background:avatar.id===av.id?`${av.color}30`:C.bgCard,borderRadius:14,padding:10,textAlign:"center",cursor:"pointer",border:avatar.id===av.id?`2px solid ${av.color}`:"2px solid transparent",transition:"all 0.2s"}}>
              <div style={{fontSize:28}}>{av.emoji}</div><p style={{fontSize:10,fontWeight:700,color:"white",marginTop:2}}>{av.name}</p>
            </div>
          ))}
        </div>
        {ownedCosmetics.length>0&&<>
          <h4 style={{fontFamily:"'Fredoka', sans-serif",fontSize:14,color:"white",marginBottom:10}}>My Cosmetics</h4>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:16}}>
            {ownedCosmetics.map(id=>{const item=SHOP_ITEMS.find(i=>i.id===id);const equipped=equippedHat===id||equippedTrail===id;
              return<div key={id} onClick={()=>{if(id.startsWith("hat_"))setEquippedHat(equipped?null:id);if(id.startsWith("trail_"))setEquippedTrail(equipped?null:id);}}
                style={{background:equipped?`${C.mint}20`:C.bgCard,borderRadius:12,padding:"8px 14px",cursor:"pointer",border:`1px solid ${equipped?C.mint:C.bgLight}`,fontSize:13,fontWeight:700,color:"white"}}>{item?.icon} {item?.name} {equipped&&"✓"}</div>;
            })}
          </div>
        </>}
        <div style={{background:C.bgCard,borderRadius:16,padding:16,border:`1px solid ${C.bgLight}`}}>
          <h4 style={{fontFamily:"'Fredoka', sans-serif",fontSize:14,color:"white",marginBottom:10}}>Level Progress</h4>
          <XPBar current={xp} max={xpForLevel} level={level}/>
          <p style={{fontSize:11,color:C.textDim,marginTop:8,textAlign:"center"}}>{xpForLevel-xp} XP until Level {level+1}</p>
        </div>
      </div>
      <BottomNav active="character" onNavigate={nav}/>
    </div>
  );

  const renderScreen = () => {
    if(loading) return renderLoading();
    switch(screen){
      case "splash": return renderSplash();
      case "home": return renderHome();
      case "modeSelect": return renderModeSelect();
      case "play": return renderPlay();
      case "results": return renderResults();
      case "roadmap": return renderRoadmap();
      case "leaderboard": return renderLeaderboard();
      case "stats": return renderStats();
      case "character": return renderCharacter();
      case "shop": return renderShop();
      case "achievements": return renderAchievements();
      case "chat": return renderChat();
      default: return renderHome();
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { width: 0; }
        @keyframes confettiFall { 0% { transform: translateY(0) rotate(0deg); opacity: 1; } 100% { transform: translateY(100vh) rotate(720deg); opacity: 0; } }
        @keyframes mascotBounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideIn { from { opacity: 0; transform: translateX(30px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes pulse { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.08); opacity: 0.7; } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes glow { 0%, 100% { box-shadow: 0 0 8px rgba(0,201,167,0.2); } 50% { box-shadow: 0 0 24px rgba(0,201,167,0.5); } }
        @keyframes popIn { 0% { transform: scale(0); opacity: 0; } 70% { transform: scale(1.12); } 100% { transform: scale(1); opacity: 1; } }
        @keyframes floatUp { 0% { opacity: 1; transform: translateY(0) scale(1); } 100% { opacity: 0; transform: translateY(-50px) scale(1.4); } }
        body { background: #0A0C1A; display: flex; justify-content: center; align-items: flex-start; min-height: 100vh; font-family: 'Nunito', sans-serif; }
      `}</style>
      <Confetti active={showConfetti}/>
      {showAchievement&&<div style={{position:"fixed",top:20,left:"50%",transform:"translateX(-50%)",zIndex:9999,background:`linear-gradient(135deg, ${C.yellow}, ${C.orange})`,borderRadius:50,padding:"10px 24px",animation:"popIn 0.3s ease",boxShadow:`0 4px 24px ${C.yellow}50`,display:"flex",alignItems:"center",gap:8}}><span style={{fontSize:20}}>{showAchievement.icon}</span><span style={{fontFamily:"'Fredoka', sans-serif",fontWeight:700,fontSize:14,color:C.bg}}>{showAchievement.name}</span></div>}
      <div style={{width:"100%",maxWidth:430,minHeight:"100dvh",height:"100dvh",margin:"0 auto",background:C.bg,position:"relative",overflow:"hidden",boxShadow:"0 0 80px rgba(0,201,167,0.08), 0 0 0 1px rgba(255,255,255,0.05)",display:"flex",flexDirection:"column"}}>
        {renderScreen()}
      </div>
    </>
  );
}
