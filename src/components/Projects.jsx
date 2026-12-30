import { useState } from "react";
import { motion } from "framer-motion";

const projects = [
  {
    number: "01",
    title: "MigrationGuard 🛡️",
    description:
      "A SQL migration safety tool that detects risky database changes before deployment. Uses static SQL analysis to identify dangerous queries, integrates with GitHub Actions to block unsafe migrations, and provides a FastAPI dashboard with scan history.",
    tags: [
      "Python",
      "FastAPI",
      "SQL",
      "SQLite",
      "Docker",
      "GitHub Actions",
      "CI/CD",
    ],
    color: "#38bdf8",
    icon: "🛡️",
    domain: "DevOps / Database Security",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/SaeeTarde/MigrationGuard",
      },
    ],
  },

  {
    number: "02",
    title: "Photo Booth 📸",
    description:
      "A real-time two-person photo booth: WebRTC video calls, a WebSocket room that syncs the countdown so both cameras capture at the same moment, plus photo filters and a live face-tracking filter.",
    tags: [
      "Node.js",
      "WebSocket",
      "WebRTC",
      "Canvas API",
      "face-api.js",
    ],
    color: "#7c6dff",
    icon: "🎞️",
    domain: "Real-Time / Full Stack",
    links: [
      {
        label: "Live Demo",
        href: "https://photo-booth-fbb7.onrender.com/",
      },
      {
        label: "GitHub",
        href: "https://github.com/SaeeTarde/Photo-Booth",
      },
    ],
  },

  {
    number: "03",
    title: "SoulLines 🌸",
    description:
      "A full-stack, Pinterest-inspired quote sharing platform with likes, saves, comments, tag-based search and personalized feeds. Uses JWT access/refresh auth with HTTP cookies and Cloudinary for image uploads.",
    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Cloudinary",
    ],
    color: "#ff4dc4",
    icon: "💬",
    domain: "Full Stack",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/SaeeTarde/SoulLines_Quotes",
      },
    ],
  },

  {
    number: "04",
    title: "Smart Waste Analytics ♻️",
    description:
      "An AI-powered waste classification and recommendation system using MobileNetV2 and transfer learning to identify waste categories from images. Integrates a FastAPI backend with a sustainability engine that provides disposal recommendations, confidence scores and eco-scores.",
    tags: [
      "Python",
      "TensorFlow",
      "MobileNetV2",
      "Deep Learning",
      "FastAPI",
      "Computer Vision",
      "ESP32",
      "IoT",
    ],
    color: "#45d483",
    icon: "♻️",
    domain: "AI / IoT / Sustainability",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/SaeeTarde/smart-waste-classification",
      },
    ],
  },
];

const ProjectCard = ({ project, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.23, 1, 0.32, 1],
      }}
    >
      <div
        className="glass-card"
        style={{
          padding: "2rem",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Top row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "1.5rem",
          }}
        >
          {/* Icon */}
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "0.875rem",
              background: `${project.color}18`,
              border: `1px solid ${project.color}30`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.5rem",
              transition: "all 0.35s ease",
              boxShadow: hovered
                ? `0 0 24px ${project.color}40`
                : "none",
              transform: hovered
                ? "scale(1.08) rotate(-4deg)"
                : "none",
            }}
          >
            {project.icon}
          </div>

          {/* Number */}
          <span
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "0.85rem",
              color: hovered
                ? project.color
                : "rgba(136,146,164,0.3)",
              letterSpacing: "0.08em",
              transition: "color 0.3s ease",
            }}
          >
            {project.number}
          </span>
        </div>

        {/* Title */}
        <h3
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 700,
            fontSize: "1.2rem",
            color: "#fff",
            marginBottom: "0.5rem",
          }}
        >
          {project.title}
        </h3>

        {/* Domain badge */}
        <span
          style={{
            fontSize: "0.65rem",
            color: project.color,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: "0.8rem",
            display: "inline-block",
          }}
        >
          {project.domain}
        </span>

        {/* Description */}
        <p
          style={{
            color: "#8892a4",
            fontSize: "0.9rem",
            lineHeight: 1.7,
            marginBottom: "1.5rem",
          }}
        >
          {project.description}
        </p>

        {/* Tags */}
        <div
          style={{
            display: "flex",
            gap: "0.5rem",
            flexWrap: "wrap",
            marginBottom: "1.5rem",
          }}
        >
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: "0.7rem",
                background: `${project.color}10`,
                color: project.color,
                padding: "0.2rem 0.65rem",
                borderRadius: "0.3rem",
                border: `1px solid ${project.color}25`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div
          style={{
            display: "flex",
            gap: "1.25rem",
            flexWrap: "wrap",
            marginTop: "auto",
          }}
        >
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: hovered ? project.color : "#8892a4",
                fontSize: "0.82rem",
                fontWeight: 600,
                textTransform: "uppercase",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                transition: "color 0.3s ease",
              }}
            >
              {link.label}

              <span
                style={{
                  fontSize: "1rem",
                  transition: "transform 0.3s ease",
                  display: "inline-block",
                  transform: hovered
                    ? "translateX(4px)"
                    : "none",
                }}
              >
                ↗
              </span>
            </a>
          ))}
        </div>

        {/* Glow line */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "2px",
            background: `linear-gradient(90deg, ${project.color}, transparent)`,
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.35s ease",
          }}
        />
      </div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: "3.5rem" }}
        >
          <h2
            style={{
              fontSize: "2.5rem",
              color: "#fff",
            }}
          >
            Projects that{" "}
            <span style={{ color: "#ff4dc4" }}>
              matter
            </span>
          </h2>

          <p
            style={{
              color: "#8892a4",
              maxWidth: "500px",
              marginTop: "1rem",
            }}
          >
            A blend of full-stack, real-time, AI and DevOps
            projects built to solve real problems and create
            meaningful impact.
          </p>
        </motion.div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;