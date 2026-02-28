import React from "react";

/* ═══════════════════════════════════════════════════
   CONSTANTS & DATA
   ═══════════════════════════════════════════════════ */
const C = {
    mint: "#00C9A7", mintDk: "#00A88A", coral: "#FF6B6B", purple: "#845EF7",
    yellow: "#FFD93D", orange: "#FF922B", blue: "#4DABF7", pink: "#F06595",
    bg: "#0F1129", bgCard: "#1A1D3A", bgLight: "#252850", text: "#FFFFFF",
    textDim: "#8B8FAE", gold: "#FFD700", silver: "#C0C0C0", bronze: "#CD7F32"
};

const DUMMY_FRIENDS = [
    { id: "user", rank: 1, name: "You", score: 5420, avatar: "🦁", color: C.mint, isUser: true },
    { id: "f1", rank: 2, name: "AlexStudy", score: 5100, avatar: "🦊", color: C.orange, isUser: false },
    { id: "f2", rank: 3, name: "MathWiz99", score: 4820, avatar: "🦉", color: C.purple, isUser: false },
    { id: "f3", rank: 4, name: "ScienceGirl", score: 4350, avatar: "🐱", color: C.pink, isUser: false },
    { id: "f4", rank: 5, name: "StudyKing", score: 3900, avatar: "🐶", color: C.blue, isUser: false },
    { id: "f5", rank: 6, name: "BrainPower", score: 3200, avatar: "🐼", color: C.mintDk, isUser: false },
    { id: "f6", rank: 7, name: "QuizMaster", score: 2800, avatar: "🐸", color: "#51CF66", isUser: false },
    { id: "f7", rank: 8, name: "SmartCookie", score: 2400, avatar: "🦅", color: C.yellow, isUser: false },
];

/* ═══════════════════════════════════════════════════
   LEADERBOARD COMPONENT
   ═══════════════════════════════════════════════════ */
export default function Leaderboard() {
    const getRankColor = (rank) => {
        if (rank === 1) return C.gold;
        if (rank === 2) return C.silver;
        if (rank === 3) return C.bronze;
        return C.textDim;
    };

    return (
        <div style={{ height: "100%", display: "flex", flexDirection: "column", background: C.bg }}>
            {/* ─── BANNER / HEADER ─── */}
            <div style={{
                padding: "24px 20px 20px",
                background: `linear-gradient(135deg, ${C.purple}, #A78BFA)`,
                borderBottomLeftRadius: 24,
                borderBottomRightRadius: 24,
                textAlign: "center",
                boxShadow: `0 8px 24px ${C.purple}40`,
                position: "relative",
                overflow: "hidden"
            }}>
                {/* Decorative background elements */}
                <div style={{ position: "absolute", top: -20, left: -20, width: 100, height: 100, borderRadius: "50%", background: "rgba(255,255,255,0.1)" }} />
                <div style={{ position: "absolute", bottom: -30, right: -10, width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,0.1)" }} />

                <h2 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 26, fontWeight: 700, color: "white", margin: 0, position: "relative", zIndex: 1 }}>
                    🏆 Leaderboard
                </h2>
                <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 13, marginTop: 4, position: "relative", zIndex: 1 }}>
                    Top students this week
                </p>
            </div>

            {/* ─── FRIENDS LIST ─── */}
            <div style={{ flex: 1, overflow: "auto", padding: "20px 16px" }}>
                {DUMMY_FRIENDS.map((friend) => (
                    <div key={friend.id} style={{
                        display: "flex",
                        alignItems: "center",
                        padding: "12px 16px",
                        marginBottom: 12,
                        background: friend.isUser ? `${C.mint}15` : C.bgCard,
                        borderRadius: 16,
                        border: `1px solid ${friend.isUser ? C.mint : C.bgLight}`,
                        boxShadow: friend.isUser ? `0 4px 12px ${C.mint}20` : "none",
                        transition: "transform 0.2s",
                    }}>
                        {/* Rank */}
                        <div style={{ width: 30, fontFamily: "'Fredoka', sans-serif", fontSize: 16, fontWeight: 700, color: getRankColor(friend.rank) }}>
                            #{friend.rank}
                        </div>

                        {/* Avatar */}
                        <div style={{
                            width: 44,
                            height: 44,
                            borderRadius: "50%",
                            background: friend.color,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 24,
                            marginRight: 12,
                            border: `2px solid ${friend.isUser ? C.mint : "transparent"}`
                        }}>
                            {friend.avatar}
                        </div>

                        {/* Name */}
                        <div style={{ flex: 1 }}>
                            <h4 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 15, fontWeight: 700, color: friend.isUser ? C.mint : "white", margin: 0 }}>
                                {friend.name}
                            </h4>
                            {friend.isUser && <span style={{ fontSize: 10, color: C.mint, fontWeight: 700 }}>YOUR SCORE</span>}
                        </div>

                        {/* Score */}
                        <div style={{ textAlign: "right" }}>
                            <div style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 16, fontWeight: 700, color: C.yellow }}>
                                {friend.score}
                            </div>
                            <div style={{ fontSize: 10, color: C.textDim, fontWeight: 600 }}>XP</div>
                        </div>
                    </div>
                ))}

                {/* Spacer to ensure button at bottom doesn't obscure list */}
                <div style={{ height: 20 }} />
            </div>

            {/* ─── ADD FRIENDS BOTTOM "BUTTON" (DUMMY) ─── */}
            <div style={{ padding: "16px 20px 24px", background: C.bgCard, borderTop: `1px solid ${C.bgLight}` }}>
                <div style={{
                    background: `linear-gradient(135deg, ${C.blue}, #74C0FC)`,
                    borderRadius: 20,
                    padding: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    cursor: "pointer",
                    boxShadow: `0 4px 16px ${C.blue}40`,
                }}>
                    <span style={{ fontSize: 20 }}>🤝</span>
                    <span style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 16, fontWeight: 700, color: "white" }}>
                        Add Friends
                    </span>
                </div>
            </div>
        </div>
    );
}
