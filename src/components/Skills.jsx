import { useState } from "react";
import { motion } from "framer-motion";

// Mirrors the "Technical Skills" section of the resume
const skillGroups = [
  {
    category: "Languages",
    icon: "{ }",
    color: "#ff4dc4",
    skills: ["C++", "Java", "JavaScript", "SQL", "Python"],
  },
  {
    category: "CS Fundamentals",
    icon: "∑",
    color: "#facc15",
    skills: [
      "DSA",
      "OOP",
      "Operating Systems",
      "DBMS",
      "Complexity Analysis",
    ],
  },
  {
    category: "Frontend",
    icon: "</>",
    color: "#7c6dff",
    skills: ["HTML", "CSS", "React.js"],
  },
  {
    category: "Backend",
    icon: "⚙",
    color: "#06d6a0",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    category: "Databases",
    icon: "◉",
    color: "#ff6b81",
    skills: ["MySQL", "MongoDB"],
  },
  {
    category: "Tools",
    icon: "✦",
    color: "#4dc3ff",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Docker"],
  },
  {
    category: "Cloud (AWS)",
    icon: "☁",
    color: "#ff9900",
    wide: true,
    skills: [
      "Lambda",
      "S3",
      "DynamoDB",
      "Rekognition",
      "Step Functions",
      "API Gateway",
      "SES",
      "IAM",
      "Serverless Architecture",
      "Cognito",
    ],
  },
];

const SkillCard = ({ group, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px", amount: 0.25 }}
      transition={{
        duration: 0.75,
        delay: (index % 3) * 0.1,
        ease: [0.23, 1, 0.32, 1],
      }}
      style={group.wide ? { gridColumn: "1 / -1" } : undefined}
    >
      <motion.div
        whileHover={{ y: -8, scale: group.wide ? 1.01 : 1.02 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        style={{
          height: "100%",
          background:
            "linear-gradient(135deg, rgba(13,24,45,0.92) 0%, rgba(11,20,38,0.96) 100%)",
          border: `1px solid ${
            hovered ? group.color + "45" : "rgba(255,255,255,0.05)"
          }`,
          borderRadius: "1.25rem",
          padding: "1.75rem",
          position: "relative",
          overflow: "hidden",
          cursor: "default",
          transition: "border-color 0.35s ease, box-shadow 0.35s ease",
          boxShadow: hovered
            ? `0 24px 60px rgba(0,0,0,0.4), 0 0 0 1px ${group.color}15`
            : "0 8px 32px rgba(0,0,0,0.2)",
        }}
      >
        {/* Glow blob */}
        <div
          style={{
            position: "absolute",
            top: "-40px",
            right: "-40px",
            width: "160px",
            height: "160px",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${group.color}18 0%, transparent 70%)`,
            opacity: hovered ? 1 : 0.5,
            transition: "opacity 0.4s ease",
            pointerEvents: "none",
          }}
        />

        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.875rem",
            marginBottom: "1.4rem",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "0.75rem",
              background: `${group.color}15`,
              border: `1px solid ${group.color}30`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "0.85rem",
              color: group.color,
              flexShrink: 0,
              transition: "all 0.35s ease",
              boxShadow: hovered ? `0 0 18px ${group.color}40` : "none",
              transform: hovered ? "rotate(-6deg) scale(1.1)" : "none",
            }}
          >
            {group.icon}
          </div>

          <h3
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "0.95rem",
              color: "#fff",
              margin: 0,
              letterSpacing: "0.02em",
            }}
          >
            {group.category}
          </h3>
        </div>

        {/* Skills as tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          {group.skills.map((skill) => (
            <span
              key={skill}
              style={{
                padding: "0.35rem 0.75rem",
                fontSize: "0.75rem",
                borderRadius: "999px",
                background: `${group.color}15`,
                color: group.color,
                border: `1px solid ${group.color}30`,
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <h2
          style={{
            fontSize: "2.5rem",
            color: "#fff",
            marginBottom: "2rem",
          }}
        >
          My <span style={{ color: "#ff4dc4" }}>Toolkit</span>
        </h2>

        <div
          className="skills-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.25rem",
          }}
        >
          {skillGroups.map((group, i) => (
            <SkillCard key={group.category} group={group} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .skills-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 580px) {
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default Skills;