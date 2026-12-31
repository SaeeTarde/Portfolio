import { useEffect, useRef, useState } from "react";
import profileImg from "../assets/profile.jpg";

const stats = [
  { value: "9.4/10", label: "CGPA" },
  { value: "400+", label: "DSA Problems" },
  { value: "6", label: "AWS Accreditations" },
];

const focusTags = [
  "Software Engineering",
  "Cloud & Serverless",
  "Full-Stack Development",
  "DSA & Problem Solving",
];

const beyondCode = [
  { icon: "🏐", text: "Volleyball · Best Setter, Pentacle 2025" },
  { icon: "📰", text: "Magazine Head · E-Technical, PICT" },
  { icon: "🤝", text: "NSS Volunteer" },
  { icon: "🇯🇵", text: "JLPT N5" },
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
              marginBottom: "0.2rem",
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
              <h3
                className="section-heading"
                style={{
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  color: "#fff",
                  marginBottom: "1.5rem",
                  lineHeight: 1.15,
                }}
              >
                Turning ideas into{" "}
                <span className="gradient-text">scalable solutions</span>
              </h3>

              <p
                style={{
                  color: "#8892a4",
                  lineHeight: 1.85,
                  marginBottom: "1.25rem",
                  fontSize: "1rem",
                }}
              >
                 I'm a final-year Electronics &amp; Computer Engineering
  student at Pune Institute of Computer Technology (PICT),
  with a CGPA of 9.4. I'm passionate about software
  engineering, backend development and cloud computing.
  With 400+ DSA problems solved, I have a strong foundation
  in data structures, object-oriented programming, DBMS
  and operating systems.
              </p>

              <p
                style={{
                  color: "#8892a4",
                  lineHeight: 1.85,
                  marginBottom: "2rem",
                  fontSize: "1rem",
                }}
              >
                 During my internship at F13 Technologies, I worked on
  serverless applications using AWS Lambda, API Gateway,
  DynamoDB and S3. I have also earned 6 AWS Partner
  accreditations. From building full-stack applications
  and real-time systems to developing automated SQL
  migration safety tools, I enjoy solving practical
  problems through clean, reliable and scalable code.
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "0.75rem",
                  flexWrap: "wrap",
                  marginBottom: "1.75rem",
                }}
              >
                {focusTags.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Beyond code */}
              <p
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(136,146,164,0.5)",
                  margin: "0 0 0.75rem",
                }}
              >
                Beyond code
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0.6rem",
                }}
                className="beyond-grid"
              >
                {beyondCode.map(({ icon, text }) => (
                  <div
                    key={text}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.55rem",
                      padding: "0.55rem 0.8rem",
                      borderRadius: "0.7rem",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.75rem",
                      color: "#aab3c5",
                      lineHeight: 1.4,
                    }}
                  >
                    <span style={{ fontSize: "1rem" }}>{icon}</span>
                    {text}
                  </div>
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
                    alt="Saee Tarde"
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
                  Software Engineer | Cloud &amp; Full Stack
                </p>
                <p
                  style={{
                    color: "rgba(136,146,164,0.7)",
                    fontSize: "0.75rem",
                    margin: "0.5rem 0 0",
                    lineHeight: 1.5,
                  }}
                >
                  B.Tech, Electronics &amp; Computer Engineering
                  <br />
                  PICT, Pune · 2023 – 2027
                </p>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    marginTop: "0.9rem",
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
        @media (max-width: 480px) {
          .beyond-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default About;