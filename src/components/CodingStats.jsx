import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// LeetCode data comes from a CORS-safe REST wrapper:
// https://leetcode-stats.tashif.codes/{username}
const LC_USERNAME = "Saee_Tarde";
const LC_PROFILE = `https://leetcode.com/u/${LC_USERNAME}/`;
const COLOR = "#ff4dc4";

// ─── Animated SVG arc ────────────────────────────────────────────────────────
const RadialProgress = ({ value, max, color, size = 110, stroke = 7, label, sub }) => {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const pct = max > 0 ? Math.min(value / max, 1) : 0;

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
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "1.3rem",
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
          fontSize: "0.72rem",
          color: "#8892a4",
        }}
      >
        {label}
      </span>
      {sub && (
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.65rem",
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
    <div style={{ marginBottom: "0.95rem" }}>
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
          <span style={{ color: "#8892a4", fontWeight: 400 }}> / {max}</span>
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

// ─── Skeleton loader ─────────────────────────────────────────────────────────
const Skeleton = () => (
  <div
    style={{
      maxWidth: "860px",
      background:
        "linear-gradient(135deg, rgba(13,24,45,0.92), rgba(11,20,38,0.96))",
      border: "1px solid rgba(255,255,255,0.05)",
      borderRadius: "1.25rem",
      padding: "2rem",
      height: "300px",
      display: "flex",
      flexDirection: "column",
      gap: "1.1rem",
    }}
  >
    {[40, 25, 100, 60, 80, 55].map((w, j) => (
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
    <style>{`@keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }`}</style>
  </div>
);

// ─── LeetCode card ───────────────────────────────────────────────────────────
const LeetCodeCard = ({ lc, error }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -6, scale: 1.01 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        maxWidth: "860px",
        background:
          "linear-gradient(135deg, rgba(13,24,45,0.95), rgba(11,20,38,0.98))",
        border: `1px solid ${hovered ? COLOR + "50" : "rgba(255,255,255,0.05)"}`,
        borderRadius: "1.25rem",
        padding: "2rem",
        position: "relative",
        overflow: "hidden",
        transition: "border-color 0.35s ease, box-shadow 0.35s ease",
        boxShadow: hovered
          ? `0 24px 60px rgba(0,0,0,0.35), 0 0 0 1px ${COLOR}15`
          : "0 8px 32px rgba(0,0,0,0.2)",
      }}
    >
      {/* Top shimmer */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "10%",
          right: "10%",
          height: "1px",
          background: `linear-gradient(90deg, transparent, ${COLOR}60, transparent)`,
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.35s ease",
        }}
      />

      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "1.75rem",
          flexWrap: "wrap",
          gap: "0.75rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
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
              boxShadow: hovered ? "0 0 16px rgba(255,77,196,0.3)" : "none",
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
              color: COLOR,
            }}
          >
            Rank #{Number(lc.ranking).toLocaleString()}
          </div>
        )}
      </div>

      {error ? (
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
            style={{ color: COLOR, textDecoration: "underline" }}
          >
            View on LeetCode →
          </a>
        </div>
      ) : (
        <div
          className="lc-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2.25rem",
            alignItems: "center",
          }}
        >
          {/* Left: arc + difficulty pills */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
            <RadialProgress
              value={lc?.totalSolved ?? 0}
              max={lc?.totalQuestions ?? 3000}
              color={COLOR}
              label="Solved"
              sub={`of ${lc?.totalQuestions ?? "—"}`}
            />
            <div style={{ flex: 1, display: "flex", gap: "0.55rem" }}>
              <Pill label="Easy" value={lc?.easySolved} color="#4ade80" />
              <Pill label="Medium" value={lc?.mediumSolved} color="#fbbf24" />
              <Pill label="Hard" value={lc?.hardSolved} color="#f87171" />
            </div>
          </div>

          {/* Right: progress bars */}
          <div>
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
                  marginTop: "0.5rem",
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
                    color: COLOR,
                  }}
                >
                  {parseFloat(lc.acceptanceRate).toFixed(1)}%
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer row */}
      <div
        style={{
          marginTop: "1.75rem",
          paddingTop: "1rem",
          borderTop: "1px solid rgba(255,77,196,0.1)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}
      >
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.72rem",
            color: "rgba(136,146,164,0.6)",
          }}
        >
          400+ DSA problems solved across LeetCode &amp; GeeksforGeeks
        </span>
        <a
          href={LC_PROFILE}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 600,
            fontSize: "0.68rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: hovered ? COLOR : "rgba(136,146,164,0.5)",
            textDecoration: "none",
            transition: "color 0.3s ease",
          }}
        >
          View Profile →
        </a>
      </div>

      {/* Bottom glow bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: `linear-gradient(90deg, ${COLOR}, transparent)`,
          opacity: hovered ? 0.8 : 0.25,
          transition: "opacity 0.35s ease",
        }}
      />

      {/* Corner triangle */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 0,
          height: 0,
          borderStyle: "solid",
          borderWidth: "0 36px 36px 0",
          borderColor: `transparent ${hovered ? COLOR + "50" : COLOR + "18"} transparent transparent`,
          transition: "border-color 0.35s ease",
        }}
      />
    </motion.div>
  );
};

// ─── Main component ──────────────────────────────────────────────────────────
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
        setLc(await res.json());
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
              Coding Profile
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
            Live LeetCode stats — consistency and depth in data structures and
            algorithms.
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
            View LeetCode Stats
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
                  >
                    <LeetCodeCard lc={lc} error={lcError} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @media (max-width: 720px) {
          .lc-grid { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
        }
      `}</style>
    </section>
  );
};

export default CodingStats;