import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const experienceData = [
  {
    role: "Cloud Intern",
    company: "F13 Technologies, Delhi (Remote)",
    duration: "Jan 2026 – Apr 2026",
    points: [
      "Completed 6 AWS Partner accreditations with hands-on labs before starting project work.",
      "Built three serverless AWS projects using Lambda, Step Functions, API Gateway, DynamoDB, S3, Rekognition and SES.",
    ],
    badgesLabel: "AWS Partner Accreditations",
    badges: [
      "Technical",
      "Cloud Economics",
      "Workload Migration",
      "Digital Sovereignty",
      "Container",
      "Generative AI",
    ],
    color: "#ff4dc4",
    icon: "☁️",
  },
];

const internProjects = [
  {
    number: "01",
    title: "Face Recognition Attendance System",
    category: "AWS Rekognition",
    icon: "👤",
    color: "#ff4dc4",
    overview:
      "A real-time biometric attendance system built on AWS using face matching.",
    tags: ["Rekognition", "S3", "Lambda", "DynamoDB"],
    highlights: [
      "Amazon Rekognition for real-time face matching",
      "S3 pre-signed URLs for secure image uploads",
      "Lambda matching pipeline that processes each capture",
      "DynamoDB for attendance logging",
    ],
    github:
      "https://github.com/MEENAKSHYDARISH/Serverless-Attendance-System-with-Face-Recognition",
  },
  {
    number: "02",
    title: "Smart Leave Management Engine",
    category: "Serverless Workflow",
    icon: "🗓",
    color: "#7c6dff",
    overview:
      "A serverless multi-level approval workflow that enforces leave quotas automatically.",
    tags: ["Step Functions", "Lambda", "SES", "API Gateway"],
    highlights: [
      "Multi-level approval workflow orchestrated with Step Functions and Lambda",
      "Leave quotas enforced as part of the workflow",
      "SES email alerts for workflow events",
      "Exposed through API Gateway REST APIs",
    ],
    github:
      "https://github.com/MEENAKSHYDARISH/Smart-Leave-Absence-Management-Engine-",
  },
  {
    number: "03",
    title: "Skill Certification Tracker",
    category: "Serverless Learning Platform",
    icon: "🎓",
    color: "#06d6a0",
    overview:
      "A serverless learning platform that grades quizzes and delivers certificates automatically.",
    tags: ["Lambda", "S3", "API Gateway", "IAM", "AES-256"],
    highlights: [
      "Lambda grading engine for quiz evaluation",
      "Automated PDF certificate delivery via S3 pre-signed URLs",
      "Public verification API for certificate authenticity",
      "IAM least-privilege, S3 Lifecycle TTL and AES-256 encryption at rest",
    ],
    github:
      "https://github.com/MEENAKSHYDARISH/Employee-Learning-Skill-Certification-Tracker",
  },
];

const ProjectExpandCard = ({ project, index }) => {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.55,
        delay: index * 0.1,
        ease: [0.23, 1, 0.32, 1],
      }}
    >
      <div
        style={{
          background:
            "linear-gradient(135deg, rgba(13,24,45,0.95) 0%, rgba(11,20,38,0.98) 100%)",
          border: `1px solid ${open ? project.color + "40" : "rgba(255,255,255,0.06)"}`,
          borderRadius: "1.125rem",
          overflow: "hidden",
          transition: "border-color 0.35s ease, box-shadow 0.35s ease",
          boxShadow: open
            ? `0 20px 60px rgba(0,0,0,0.35), 0 0 0 1px ${project.color}15`
            : "0 4px 24px rgba(0,0,0,0.2)",
        }}
      >
        {/* Card header — always visible, clickable */}
        <button
          onClick={() => setOpen(!open)}
          style={{
            width: "100%",
            background: "transparent",
            border: "none",
            padding: "1.25rem 1.6rem 1.4rem 1.6rem",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            cursor: "pointer",
            textAlign: "left",
          }}
        >
          {/* Icon */}
          <div
            style={{
              width: "46px",
              height: "46px",
              borderRadius: "0.75rem",
              background: `${project.color}18`,
              border: `1px solid ${project.color}30`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.3rem",
              flexShrink: 0,
              boxShadow: open ? `0 0 16px ${project.color}40` : "none",
              transition: "box-shadow 0.3s ease",
            }}
          >
            {project.icon}
          </div>

          {/* Title block */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                marginBottom: "0.2rem",
              }}
            >
              <span
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: "0.7rem",
                  color: project.color,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  opacity: 0.75,
                }}
              >
                {project.number}
              </span>
              <span
                style={{
                  fontSize: "0.65rem",
                  padding: "0.15rem 0.55rem",
                  borderRadius: "9999px",
                  background: `${project.color}12`,
                  border: `1px solid ${project.color}25`,
                  color: project.color,
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                }}
              >
                {project.category}
              </span>
            </div>
            <h4
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: "0.95rem",
                color: "#fff",
                margin: 0,
                lineHeight: 1.3,
              }}
            >
              {project.title}
            </h4>
          </div>

          {/* Chevron */}
          <div
            style={{
              width: "30px",
              height: "30px",
              borderRadius: "50%",
              background: open
                ? `${project.color}20`
                : "rgba(255,255,255,0.04)",
              border: `1px solid ${open ? project.color + "40" : "rgba(255,255,255,0.08)"}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              transition: "all 0.35s ease",
            }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              style={{
                transition: "transform 0.35s ease",
                transform: open ? "rotate(180deg)" : "rotate(0deg)",
              }}
            >
              <path
                d="M2 4L6 8L10 4"
                stroke={open ? project.color : "#8892a4"}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </button>

        {/* Expandable content */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
              style={{ overflow: "hidden" }}
            >
              <div
                style={{
                  padding: "1.25rem 1.6rem 1.6rem 1.6rem",
                  borderTop: `1px solid ${project.color}15`,
                }}
              >
                <p
                  style={{
                    color: "#8892a4",
                    fontSize: "0.875rem",
                    lineHeight: 1.8,
                    marginBottom: "1.25rem",
                  }}
                >
                  {project.overview}
                </p>

                {/* Tags */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.4rem",
                    marginBottom: "1.4rem",
                  }}
                >
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: "0.67rem",
                        fontFamily: "'DM Sans', sans-serif",
                        fontWeight: 500,
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        background: `${project.color}10`,
                        color: project.color,
                        padding: "0.18rem 0.6rem",
                        borderRadius: "0.25rem",
                        border: `1px solid ${project.color}20`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Highlights */}
                <h5
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    color: project.color,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: "0.75rem",
                  }}
                >
                  What I built
                </h5>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "0 0 1.4rem 0",
                  }}
                >
                  {project.highlights.map((h, i) => (
                    <li
                      key={i}
                      style={{
                        display: "flex",
                        gap: "0.6rem",
                        alignItems: "flex-start",
                        marginBottom: "0.55rem",
                        color: "#8892a4",
                        fontSize: "0.82rem",
                        lineHeight: 1.65,
                      }}
                    >
                      <span
                        style={{
                          color: project.color,
                          marginTop: "0.25rem",
                          flexShrink: 0,
                          fontSize: "0.55rem",
                        }}
                      >
                        ◆
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>

                {/* GitHub link */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    padding: "0.45rem 1rem",
                    borderRadius: "0.55rem",
                    background: `${project.color}10`,
                    border: `1px solid ${project.color}30`,
                    color: project.color,
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.72rem",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                  }}
                >
                  GitHub ↗
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom glow bar */}
        <div
          style={{
            height: "2px",
            background: `linear-gradient(90deg, ${project.color}, transparent)`,
            opacity: open ? 0.8 : 0.3,
            transition: "opacity 0.35s ease",
          }}
        />
      </div>
    </motion.div>
  );
};

const ExperienceCard = ({ exp, index }) => {
  const [showProjects, setShowProjects] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.23, 1, 0.32, 1],
      }}
    >
      {/* Main experience card */}
      <div
        style={{
          background:
            "linear-gradient(135deg, rgba(15,31,53,0.92) 0%, rgba(13,27,46,0.96) 100%)",
          border: `1px solid rgba(255,77,196,0.1)`,
          borderRadius: "1.25rem",
          padding: "2rem",
          position: "relative",
          overflow: "hidden",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 40px rgba(0,0,0,0.25)",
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
            background: `linear-gradient(90deg, transparent, ${exp.color}50, transparent)`,
          }}
        />

        {/* Top Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "1.25rem",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "0.875rem",
              background: `${exp.color}18`,
              border: `1px solid ${exp.color}30`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.5rem",
              boxShadow: `0 0 20px ${exp.color}25`,
            }}
          >
            {exp.icon}
          </div>

          <div style={{ flex: 1, minWidth: "180px" }}>
            <h3
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "1.15rem",
                fontWeight: 700,
                color: "#fff",
                margin: 0,
              }}
            >
              {exp.role}
            </h3>
            <p
              style={{
                color: "#8892a4",
                fontSize: "0.85rem",
                margin: "0.2rem 0 0 0",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {exp.company}
            </p>
          </div>

          {/* Duration badge */}
          <div
            style={{
              padding: "0.3rem 0.9rem",
              borderRadius: "9999px",
              background: `${exp.color}10`,
              border: `1px solid ${exp.color}25`,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.72rem",
              color: exp.color,
              letterSpacing: "0.04em",
              whiteSpace: "nowrap",
            }}
          >
            {exp.duration}
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: "1px",
            background: `linear-gradient(90deg, ${exp.color}25, transparent)`,
            marginBottom: "1.25rem",
          }}
        />

        {/* Bullet points */}
        <ul style={{ padding: 0, margin: "0 0 1.25rem 0", listStyle: "none" }}>
          {exp.points.map((point, i) => (
            <li
              key={i}
              style={{
                display: "flex",
                gap: "0.7rem",
                alignItems: "flex-start",
                color: "#8892a4",
                fontSize: "0.88rem",
                lineHeight: 1.75,
                marginBottom: "0.5rem",
              }}
            >
              <span
                style={{
                  color: exp.color,
                  marginTop: "0.45rem",
                  flexShrink: 0,
                  fontSize: "0.45rem",
                }}
              >
                ◆
              </span>
              {point}
            </li>
          ))}
        </ul>

        {/* Accreditation badges */}
        <p
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "0.68rem",
            fontWeight: 700,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "rgba(136,146,164,0.5)",
            margin: "0 0 0.6rem",
          }}
        >
          {exp.badgesLabel}
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.45rem",
            marginBottom: "1.6rem",
          }}
        >
          {exp.badges.map((b) => (
            <span
              key={b}
              style={{
                fontSize: "0.68rem",
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 500,
                letterSpacing: "0.03em",
                background: `${exp.color}10`,
                color: exp.color,
                padding: "0.22rem 0.7rem",
                borderRadius: "9999px",
                border: `1px solid ${exp.color}25`,
              }}
            >
              {b}
            </span>
          ))}
        </div>

        {/* Dropdown toggle button */}
        <button
          onClick={() => setShowProjects(!showProjects)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.6rem",
            padding: "0.6rem 1.25rem",
            borderRadius: "0.625rem",
            background: showProjects
              ? `${exp.color}18`
              : "rgba(255,255,255,0.04)",
            border: `1px solid ${showProjects ? exp.color + "45" : "rgba(255,255,255,0.08)"}`,
            color: showProjects ? exp.color : "#8892a4",
            fontFamily: "'Syne', sans-serif",
            fontWeight: 600,
            fontSize: "0.78rem",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            if (!showProjects) {
              e.currentTarget.style.background = `${exp.color}10`;
              e.currentTarget.style.borderColor = `${exp.color}30`;
              e.currentTarget.style.color = exp.color;
            }
          }}
          onMouseLeave={(e) => {
            if (!showProjects) {
              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
              e.currentTarget.style.color = "#8892a4";
            }
          }}
        >
          <span style={{ fontSize: "1rem" }}>📁</span>
          {showProjects ? "Hide Projects" : "See Projects Done"}
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            style={{
              transition: "transform 0.35s ease",
              transform: showProjects ? "rotate(180deg)" : "rotate(0deg)",
            }}
          >
            <path
              d="M2 4L6 8L10 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Bottom glow bar */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "2px",
            background: `linear-gradient(90deg, ${exp.color}, transparent)`,
            opacity: 0.6,
          }}
        />

        {/* Corner accent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 0,
            height: 0,
            borderStyle: "solid",
            borderWidth: "0 36px 36px 0",
            borderColor: `transparent ${exp.color}25 transparent transparent`,
          }}
        />
      </div>

      {/* Expandable project cards */}
      <AnimatePresence>
        {showProjects && (
          <motion.div
            key="projects"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{ marginTop: "1.25rem" }}
          >
            {/* Section label */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginBottom: "1rem",
                paddingLeft: "0.25rem",
              }}
            >
              <span
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "rgba(136,146,164,0.5)",
                }}
              >
                Internship Projects
              </span>
              <div
                style={{
                  flex: 1,
                  height: "1px",
                  background:
                    "linear-gradient(90deg, rgba(255,255,255,0.06), transparent)",
                }}
              />
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.7rem",
                  color: "rgba(136,146,164,0.4)",
                }}
              >
                {internProjects.length} projects
              </span>
            </div>

            {/* Project cards */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.875rem",
              }}
            >
              {internProjects.map((project, i) => (
                <ProjectExpandCard
                  key={project.number}
                  project={project}
                  index={i}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-32 px-6 relative"
      style={{ zIndex: 1 }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          right: "-100px",
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(255,77,196,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
          filter: "blur(50px)",
        }}
      />

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: "3rem" }}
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
              Experience
            </span>
            <div
              className="glow-line"
              style={{ margin: 0, width: "40px", height: "1px" }}
            />
          </div>

          <h2
            className="section-heading"
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "#fff",
              marginBottom: "1rem",
            }}
          >
            My <span className="gradient-text">journey</span>
          </h2>

          <p
            style={{
              color: "#8892a4",
              maxWidth: "500px",
              marginTop: "0.5rem",
              lineHeight: 1.8,
              fontSize: "0.95rem",
            }}
          >
            Building skills through real-world systems, cloud infrastructure,
            and hands-on engineering challenges.
          </p>
        </motion.div>

        {/* Cards */}
        <div style={{ display: "grid", gap: "1.5rem" }}>
          {experienceData.map((exp, i) => (
            <ExperienceCard key={i} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;