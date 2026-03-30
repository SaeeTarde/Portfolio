import { useState } from "react";
import { motion } from "framer-motion";

const projects = [
  {
    number: "01",
    title: "SoulLines 🌸",
    description:
      "A full-stack quote sharing platform where users can post, like, save, and explore quotes with personalized feeds and clean UI.",
    tags: ["React", "Node.js", "MongoDB", "JWT", "Cloudinary"],
    color: "#ff4dc4",
    icon: "💬",
    link: "https://github.com/SaeeTarde/SoulLines_Quotes",
    domain: "Full Stack",
  },
  {
    number: "02",
    title: "Seamless Share",
    description:
      "A temporary file sharing app with 6-digit code access and auto-deletion after 3 minutes for secure and fast transfers.",
    tags: ["Node.js", "Express", "MongoDB", "GridFS"],
    color: "#7c6dff",
    icon: "📁",
    link: "https://seamlessshare.koyeb.app",
    domain: "Full Stack",
  },
  {
    number: "03",
    title: "Smart Waste Classification ♻️",
    description:
      "AI-powered system that classifies waste using CNN and provides eco-friendly disposal recommendations via FastAPI.",
    tags: ["Python", "TensorFlow", "FastAPI", "MobileNetV2"],
    color: "#06d6a0",
    icon: "🧠",
    link: "https://github.com/SaeeTarde/smart-waste-classification",
    domain: "AI / ML",
  },
  {
    number: "04",
    title: "SmartLeave System",
    description:
      "Serverless AWS-based leave management system with multi-level approvals, automation workflows, and secure token-based actions.",
    tags: ["AWS", "Lambda", "DynamoDB", "Step Functions"],
    color: "#f6a740",
    icon: "☁️",
    link: "https://github.com/ajayabd17/Smart-Leave-Absence-Management-Engine-",
    domain: "AWS Cloud / Full Stack",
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
          cursor: "pointer",
          position: "relative",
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
              boxShadow: hovered ? `0 0 24px ${project.color}40` : "none",
              transform: hovered ? "scale(1.08) rotate(-4deg)" : "none",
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
              color: hovered ? project.color : "rgba(136,146,164,0.3)",
              letterSpacing: "0.08em",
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

        {/* CTA */}
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          style={{
            color: hovered ? project.color : "#8892a4",
            fontSize: "0.82rem",
            fontWeight: 600,
            textTransform: "uppercase",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "0.4rem",
          }}
        >
          Github Link
          <span
            style={{
              fontSize: "1rem",
              transition: "transform 0.3s ease",
              display: "inline-block",
              transform: hovered ? "translateX(4px)" : "none",
            }}
          >
            ↗
          </span>
        </a>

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
          <h2 style={{ fontSize: "2.5rem", color: "#fff" }}>
            Projects that <span style={{ color: "#ff4dc4" }}>matter</span>
          </h2>

          <p style={{ color: "#8892a4", maxWidth: "500px", marginTop: "1rem" }}>
            A blend of full-stack, AI, and cloud projects — built to solve real
            problems and create meaningful impact.
          </p>
        </motion.div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
