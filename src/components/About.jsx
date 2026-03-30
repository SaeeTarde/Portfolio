import { useEffect, useRef, useState } from "react";
import profileImg from "../assets/profile.jpg";

const stats = [
  { value: "10+", label: "Projects Made" },
  { value: "2+", label: "Years Designing and Development" },
  { value: "∞", label: "Cups of Coffee" },
];

const About = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-32 px-6 relative" style={{ zIndex: 1 }}>
      <div className="max-w-5xl mx-auto">
        <div
          ref={ref}
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(32px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          {/* Label */}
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
              About Me
            </span>
            <div
              className="glow-line"
              style={{ margin: 0, width: "40px", height: "1px" }}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "4rem",
              alignItems: "center",
            }}
            className="md-grid-two"
          >
            {/* Text side */}
            <div>
              <h2
                className="section-heading"
                style={{
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  color: "#fff",
                  marginBottom: "1.5rem",
                  lineHeight: 1.15,
                }}
              >
                Crafting interfaces that{" "}
                <span className="gradient-text">people love</span> to use
              </h2>

              <p
                style={{
                  color: "#8892a4",
                  lineHeight: 1.85,
                  marginBottom: "1.25rem",
                  fontSize: "1rem",
                }}
              >
                I’m a third-year Electronics and Computer Engineering student at
                Pune Institute of Computer Technology (PICT), passionate about
                building impactful digital experiences. As a Full Stack
                Developer and UI/UX enthusiast, I create responsive,
                user-friendly applications with a focus on clean design and
                usability. I also enjoy solving DSA problems, constantly
                sharpening my logic and coding skills.
              </p>

              <p
                style={{
                  color: "#8892a4",
                  lineHeight: 1.85,
                  marginBottom: "2rem",
                  fontSize: "1rem",
                }}
              >
                I love turning ideas into real-world projects, exploring new
                technologies, and continuously learning. For me, coding and
                design go hand in hand—and I’m always excited to build something
                meaningful.
              </p>

              <div
                style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
              >
                {[
                  "Design Systems",
                  "Component Architecture",
                  "Motion Design",
                ].map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual side */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.5rem",
              }}
            >
              {/* Avatar card */}
              <div
                className="glass-card"
                style={{ padding: "2rem", textAlign: "center" }}
              >
                <div
                  style={{
                    width: "100px",
                    height: "100px",
                    borderRadius: "50%",
                    margin: "0 auto 1.25rem",
                    overflow: "hidden",
                    boxShadow: "0 0 40px rgba(255,77,196,0.3)",
                  }}
                >
                  <img
                    src={profileImg}
                    alt="profile"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
                <p
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    color: "#fff",
                    margin: "0 0 0.25rem",
                  }}
                >
                  Saee Tarde
                </p>
                <p
                  style={{ color: "#8892a4", fontSize: "0.875rem", margin: 0 }}
                >
                  Software Developer
                </p>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    marginTop: "0.75rem",
                    padding: "0.3rem 0.8rem",
                    background: "rgba(255,77,196,0.08)",
                    border: "1px solid rgba(255,77,196,0.2)",
                    borderRadius: "9999px",
                  }}
                >
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "#4ade80",
                      boxShadow: "0 0 6px #4ade80",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "#4ade80",
                      fontWeight: 500,
                    }}
                  >
                    Open to work
                  </span>
                </div>
                <div className="card-corner" />
              </div>

              {/* Stats row */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "1rem",
                }}
              >
                {stats.map(({ value, label }) => (
                  <div
                    key={label}
                    className="glass-card"
                    style={{ padding: "1.25rem 1rem", textAlign: "center" }}
                  >
                    <div className="stat-number">{value}</div>
                    <div
                      style={{
                        color: "#8892a4",
                        fontSize: "0.7rem",
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                        marginTop: "0.25rem",
                        fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      {label}
                    </div>
                    <div className="card-corner" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .md-grid-two { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  );
};

export default About;
