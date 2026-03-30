import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── Why these APIs? ────────────────────────────────────────────────────────
// LeetCode: leetcode-stats.tashif.codes/{user} — CORS-safe REST wrapper
//           Returns: totalSolved, easySolved, mediumSolved, hardSolved,
//                    totalEasy, totalMedium, totalHard, ranking, acceptanceRate
//
// CodeChef: No reliable public CORS-safe API exists.
//           codechef-api.vercel.app blocks browser origins.
//           → We use STATIC data here. Update CODECHEF_STATIC below manually
//             whenever your stats change, or replace with your own proxy.
// ────────────────────────────────────────────────────────────────────────────

const LC_USERNAME = "Saee_Tarde";
const CC_USERNAME = "yuki12";
const LC_PROFILE = `https://leetcode.com/u/${LC_USERNAME}/`;
const CC_PROFILE = `https://www.codechef.com/users/${CC_USERNAME}`;

// ↓ Update these whenever your CodeChef stats change
const CODECHEF_STATIC = {
  currentRating: 1345,
  highestRating: 1412,
  stars: "2★",
  globalRank: "~45000",
  countryRank: "~8000",
};

// ─── Animated SVG arc ────────────────────────────────────────────────────────
const RadialProgress = ({
  value,
  max,
  color,
  size = 96,
  stroke = 6,
  label,
  sub,
}) => {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(value / max, 1);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.35rem",
      }}
    >
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth={stroke}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            whileInView={{ strokeDashoffset: circ * (1 - pct) }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
            style={{ filter: `drop-shadow(0 0 5px ${color}90)` }}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "1.1rem",
              color: "#fff",
              lineHeight: 1,
            }}
          >
            {value ?? "—"}
          </span>
        </div>
      </div>
      <span
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.7rem",
          color: "#8892a4",
        }}
      >
        {label}
      </span>
      {sub && (
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.63rem",
            color,
            opacity: 0.7,
          }}
        >
          {sub}
        </span>
      )}
    </div>
  );
};

// ─── Animated thin bar ───────────────────────────────────────────────────────
const StatBar = ({ label, value, max, color, delay = 0 }) => {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  return (
    <div style={{ marginBottom: "0.85rem" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "0.3rem",
        }}
      >
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.78rem",
            color: "#8892a4",
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: "0.75rem",
            color: "#fff",
          }}
        >
          {value}
        </span>
      </div>
      <div
        style={{
          height: "4px",
          background: "rgba(255,255,255,0.05)",
          borderRadius: "9999px",
          overflow: "hidden",
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1], delay }}
          style={{
            height: "100%",
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
            borderRadius: "9999px",
            boxShadow: `0 0 8px ${color}60`,
          }}
        />
      </div>
    </div>
  );
};

// ─── Small stat tile ─────────────────────────────────────────────────────────
const Pill = ({ label, value, color }) => (
  <div
    style={{
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      background: `${color}08`,
      border: `1px solid ${color}20`,
      borderRadius: "0.75rem",
      padding: "0.7rem 0.5rem",
    }}
  >
    <span
      style={{
        fontFamily: "'Syne', sans-serif",
        fontWeight: 800,
        fontSize: "1.05rem",
        color: "#fff",
      }}
    >
      {value ?? "—"}
    </span>
    <span
      style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "0.65rem",
        color: "#8892a4",
        textTransform: "uppercase",
        letterSpacing: "0.04em",
        marginTop: "0.15rem",
      }}
    >
      {label}
    </span>
  </div>
);

// ─── Card shell ──────────────────────────────────────────────────────────────
const Card = ({ color, delay = 0, children, href }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -6, scale: 1.01 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        background:
          "linear-gradient(135deg, rgba(13,24,45,0.95), rgba(11,20,38,0.98))",
        border: `1px solid ${hovered ? color + "50" : "rgba(255,255,255,0.05)"}`,
        borderRadius: "1.25rem",
        padding: "2rem",
        position: "relative",
        overflow: "hidden",
        transition: "border-color 0.35s ease, box-shadow 0.35s ease",
        boxShadow: hovered
          ? `0 24px 60px rgba(0,0,0,0.35), 0 0 0 1px ${color}15`
          : "0 8px 32px rgba(0,0,0,0.2)",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "10%",
          right: "10%",
          height: "1px",
          background: `linear-gradient(90deg, transparent, ${color}60, transparent)`,
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.35s ease",
        }}
      />

      {children({ hovered })}

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: `linear-gradient(90deg, ${color}, transparent)`,
          opacity: hovered ? 0.8 : 0.25,
          transition: "opacity 0.35s ease",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 0,
          height: 0,
          borderStyle: "solid",
          borderWidth: "0 36px 36px 0",
          borderColor: `transparent ${hovered ? color + "50" : color + "18"} transparent transparent`,
          transition: "border-color 0.35s ease",
        }}
      />

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: "absolute",
          bottom: "1.25rem",
          right: "1.25rem",
          fontFamily: "'Syne', sans-serif",
          fontWeight: 600,
          fontSize: "0.68rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: hovered ? color : "rgba(136,146,164,0.4)",
          textDecoration: "none",
          transition: "color 0.3s ease",
          display: "flex",
          alignItems: "center",
          gap: "0.3rem",
        }}
      >
        View Profile →
      </a>
    </motion.div>
  );
};

// ─── Skeleton loader ─────────────────────────────────────────────────────────
const Skeleton = () => (
  <div
    style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}
    className="stats-grid"
  >
    {[0, 1].map((i) => (
      <div
        key={i}
        style={{
          background:
            "linear-gradient(135deg, rgba(13,24,45,0.92), rgba(11,20,38,0.96))",
          border: "1px solid rgba(255,255,255,0.05)",
          borderRadius: "1.25rem",
          padding: "2rem",
          height: "340px",
          display: "flex",
          flexDirection: "column",
          gap: "1.1rem",
        }}
      >
        {[70, 45, 100, 60, 80, 55].map((w, j) => (
          <div
            key={j}
            style={{
              height: j === 0 ? "18px" : "10px",
              width: `${w}%`,
              borderRadius: "6px",
              background:
                "linear-gradient(90deg, rgba(255,77,196,0.05) 25%, rgba(255,77,196,0.11) 50%, rgba(255,77,196,0.05) 75%)",
              backgroundSize: "200% 100%",
              animation: `shimmer 1.6s ease-in-out ${j * 0.12}s infinite`,
            }}
          />
        ))}
      </div>
    ))}
    <style>{`@keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }`}</style>
  </div>
);

// ─── Main component ───────────────────────────────────────────────────────────
const CodingStats = () => {
  const [lc, setLc] = useState(null);
  const [lcError, setLcError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showStats, setShowStats] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(
          `https://leetcode-stats.tashif.codes/${LC_USERNAME}`,
        );
        if (!res.ok) throw new Error("LC fetch failed");
        const data = await res.json();
        setLc(data);
      } catch {
        setLcError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <section id="stats" className="py-32 px-6 relative" style={{ zIndex: 1 }}>
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "300px",
          background:
            "radial-gradient(ellipse, rgba(255,77,196,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: "3.5rem" }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1rem",
            }}
          >
            <span
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#ff4dc4",
              }}
            >
              Coding Profiles
            </span>
            <div
              className="glow-line"
              style={{ margin: 0, width: "40px", height: "1px" }}
            />
          </div>
          <p
            style={{
              color: "#8892a4",
              maxWidth: "480px",
              lineHeight: 1.8,
              fontSize: "0.95rem",
              marginBottom: "1.5rem",
            }}
          >
            Live LeetCode data + CodeChef milestones — tracking consistency,
            growth, and depth.
          </p>

          <motion.button
            type="button"
            onClick={() => setShowStats((prev) => !prev)}
            whileTap={{ scale: 0.98 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.7rem",
              padding: "0.95rem 1.4rem",
              borderRadius: "9999px",
              border: "1px solid rgba(255,255,255,0.08)",
              background:
                "linear-gradient(135deg, rgba(13,24,45,0.95), rgba(11,20,38,0.98))",
              color: "#fff",
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: "0.82rem",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              cursor: "pointer",
              boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
              transition: "all 0.35s ease",
            }}
          >
            View Coding Stats
            <motion.span
              animate={{ rotate: showStats ? 180 : 0 }}
              transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ff4dc4",
                fontSize: "1rem",
                lineHeight: 1,
              }}
            >
              ▼
            </motion.span>
          </motion.button>
        </motion.div>

        <AnimatePresence initial={false}>
          {showStats && (
            <motion.div
              key="dropdown-stats"
              initial={{ opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -8 }}
              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
              style={{ overflow: "hidden" }}
            >
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <Skeleton />
                  </motion.div>
                ) : (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "1.5rem",
                    }}
                    className="stats-grid"
                  >
                    {/* ── LeetCode ── */}
                    <Card color="#ff4dc4" delay={0} href={LC_PROFILE}>
                      {({ hovered }) => (
                        <>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              marginBottom: "1.75rem",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.75rem",
                              }}
                            >
                              <div
                                style={{
                                  width: "42px",
                                  height: "42px",
                                  borderRadius: "0.75rem",
                                  background: "rgba(255,77,196,0.12)",
                                  border: "1px solid rgba(255,77,196,0.25)",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  fontSize: "1.15rem",
                                  boxShadow: hovered
                                    ? "0 0 16px rgba(255,77,196,0.3)"
                                    : "none",
                                  transition: "box-shadow 0.35s ease",
                                }}
                              >
                                🧩
                              </div>
                              <div>
                                <h3
                                  style={{
                                    fontFamily: "'Syne', sans-serif",
                                    fontWeight: 800,
                                    fontSize: "1.05rem",
                                    color: "#fff",
                                    margin: 0,
                                  }}
                                >
                                  LeetCode
                                </h3>
                                <p
                                  style={{
                                    fontFamily: "'DM Sans', sans-serif",
                                    fontSize: "0.7rem",
                                    color: "#8892a4",
                                    margin: 0,
                                  }}
                                >
                                  @{LC_USERNAME}
                                </p>
                              </div>
                            </div>
                            {lc?.ranking && (
                              <div
                                style={{
                                  padding: "0.28rem 0.8rem",
                                  borderRadius: "9999px",
                                  background: "rgba(255,77,196,0.08)",
                                  border: "1px solid rgba(255,77,196,0.22)",
                                  fontFamily: "'Syne', sans-serif",
                                  fontWeight: 700,
                                  fontSize: "0.7rem",
                                  color: "#ff4dc4",
                                }}
                              >
                                #{Number(lc.ranking).toLocaleString()}
                              </div>
                            )}
                          </div>

                          {lcError ? (
                            <div
                              style={{
                                color: "#8892a4",
                                fontSize: "0.85rem",
                                textAlign: "center",
                                padding: "2rem 0",
                              }}
                            >
                              ⚠ Could not load live data.{" "}
                              <a
                                href={LC_PROFILE}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  color: "#ff4dc4",
                                  textDecoration: "underline",
                                }}
                              >
                                View on LeetCode →
                              </a>
                            </div>
                          ) : (
                            <>
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "1.25rem",
                                  marginBottom: "1.75rem",
                                }}
                              >
                                <RadialProgress
                                  value={lc?.totalSolved ?? 0}
                                  max={lc?.totalQuestions ?? 3000}
                                  color="#ff4dc4"
                                  size={96}
                                  stroke={6}
                                  label="Solved"
                                  sub={`/ ${lc?.totalQuestions ?? "—"}`}
                                />
                                <div
                                  style={{
                                    flex: 1,
                                    display: "flex",
                                    gap: "0.55rem",
                                  }}
                                >
                                  <Pill
                                    label="Easy"
                                    value={lc?.easySolved}
                                    color="#4ade80"
                                  />
                                  <Pill
                                    label="Medium"
                                    value={lc?.mediumSolved}
                                    color="#fbbf24"
                                  />
                                  <Pill
                                    label="Hard"
                                    value={lc?.hardSolved}
                                    color="#f87171"
                                  />
                                </div>
                              </div>

                              <StatBar
                                label="Easy"
                                value={lc?.easySolved ?? 0}
                                max={lc?.totalEasy ?? 800}
                                color="#4ade80"
                                delay={0}
                              />
                              <StatBar
                                label="Medium"
                                value={lc?.mediumSolved ?? 0}
                                max={lc?.totalMedium ?? 1700}
                                color="#fbbf24"
                                delay={0.1}
                              />
                              <StatBar
                                label="Hard"
                                value={lc?.hardSolved ?? 0}
                                max={lc?.totalHard ?? 700}
                                color="#f87171"
                                delay={0.2}
                              />

                              {lc?.acceptanceRate && (
                                <div
                                  style={{
                                    marginTop: "1rem",
                                    paddingTop: "1rem",
                                    borderTop: "1px solid rgba(255,77,196,0.1)",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                  }}
                                >
                                  <span
                                    style={{
                                      fontFamily: "'DM Sans', sans-serif",
                                      fontSize: "0.75rem",
                                      color: "#8892a4",
                                    }}
                                  >
                                    Acceptance rate
                                  </span>
                                  <span
                                    style={{
                                      fontFamily: "'Syne', sans-serif",
                                      fontWeight: 700,
                                      fontSize: "0.85rem",
                                      color: "#ff4dc4",
                                    }}
                                  >
                                    {parseFloat(lc.acceptanceRate).toFixed(1)}%
                                  </span>
                                </div>
                              )}
                            </>
                          )}

                          <div style={{ height: "1.5rem" }} />
                        </>
                      )}
                    </Card>

                    {/* ── CodeChef ── */}
                    <Card color="#f6a740" delay={0.12} href={CC_PROFILE}>
                      {({ hovered }) => {
                        const cc = CODECHEF_STATIC;
                        const MAX = 3000;
                        return (
                          <>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                marginBottom: "1.75rem",
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "0.75rem",
                                }}
                              >
                                <div
                                  style={{
                                    width: "42px",
                                    height: "42px",
                                    borderRadius: "0.75rem",
                                    background: "rgba(246,167,64,0.12)",
                                    border: "1px solid rgba(246,167,64,0.25)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "1.15rem",
                                    boxShadow: hovered
                                      ? "0 0 16px rgba(246,167,64,0.3)"
                                      : "none",
                                    transition: "box-shadow 0.35s ease",
                                  }}
                                >
                                  ⭐
                                </div>
                                <div>
                                  <h3
                                    style={{
                                      fontFamily: "'Syne', sans-serif",
                                      fontWeight: 800,
                                      fontSize: "1.05rem",
                                      color: "#fff",
                                      margin: 0,
                                    }}
                                  >
                                    CodeChef
                                  </h3>
                                  <p
                                    style={{
                                      fontFamily: "'DM Sans', sans-serif",
                                      fontSize: "0.7rem",
                                      color: "#8892a4",
                                      margin: 0,
                                    }}
                                  >
                                    @{CC_USERNAME}
                                  </p>
                                </div>
                              </div>
                              <div
                                style={{
                                  padding: "0.28rem 0.8rem",
                                  borderRadius: "9999px",
                                  background: "rgba(246,167,64,0.1)",
                                  border: "1px solid rgba(246,167,64,0.28)",
                                  fontFamily: "'Syne', sans-serif",
                                  fontWeight: 800,
                                  fontSize: "0.85rem",
                                  color: "#f6a740",
                                }}
                              >
                                {cc.stars}
                              </div>
                            </div>

                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "1.25rem",
                                marginBottom: "1.75rem",
                              }}
                            >
                              <RadialProgress
                                value={cc.currentRating}
                                max={MAX}
                                color="#f6a740"
                                size={96}
                                stroke={6}
                                label="Rating"
                                sub={`Best: ${cc.highestRating}`}
                              />
                              <div
                                style={{
                                  flex: 1,
                                  display: "flex",
                                  gap: "0.55rem",
                                }}
                              >
                                <Pill
                                  label="Global"
                                  value={cc.globalRank}
                                  color="#f6a740"
                                />
                                <Pill
                                  label="Country"
                                  value={cc.countryRank}
                                  color="#f6a740"
                                />
                              </div>
                            </div>

                            <StatBar
                              label="Current Rating"
                              value={cc.currentRating}
                              max={MAX}
                              color="#f6a740"
                              delay={0}
                            />
                            <StatBar
                              label="Highest Rating"
                              value={cc.highestRating}
                              max={MAX}
                              color="#f6a740aa"
                              delay={0.1}
                            />
                            <StatBar
                              label="Progress to Peak"
                              value={cc.currentRating}
                              max={cc.highestRating}
                              color="#06d6a0"
                              delay={0.2}
                            />

                            <div
                              style={{
                                marginTop: "1rem",
                                paddingTop: "1rem",
                                borderTop: "1px solid rgba(246,167,64,0.1)",
                                display: "flex",
                                alignItems: "center",
                                gap: "0.5rem",
                              }}
                            >
                              <span
                                style={{
                                  fontFamily: "'DM Sans', sans-serif",
                                  fontSize: "0.68rem",
                                  color: "rgba(136,146,164,0.4)",
                                  fontStyle: "italic",
                                }}
                              >
                                ✦ Stats updated manually · live API unavailable
                                due to CORS
                              </span>
                            </div>

                            <div style={{ height: "1.5rem" }} />
                          </>
                        );
                      }}
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @media (max-width: 720px) { 
          .stats-grid { grid-template-columns: 1fr !important; } 
        }
      `}</style>
    </section>
  );
};

export default CodingStats;
