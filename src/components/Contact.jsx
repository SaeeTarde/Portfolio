import { motion } from "framer-motion";

const contactLinks = [
  {
    label: "Email",
    value: "saeetarde@gmail.com",
    href: "mailto:saeetarde@gmail.com",
    icon: "✉",
    description: "Best for project inquiries",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/saee-tarde-b98185435",
    href: "https://www.linkedin.com/in/saee-tarde-b98185435/",
    icon: "in",
    description: "Let's connect professionally",
  },
  {
    label: "GitHub",
    value: "github.com/SaeeTarde",
    href: "https://github.com/SaeeTarde",
    icon: "⌥",
    description: "See my code and projects",
  },
  {
    label: "LeetCode",
    value: "leetcode.com/u/Saee_Tarde",
    href: "https://leetcode.com/u/Saee_Tarde/",
    icon: "LC",
    description: "Follow my DSA progress",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 relative" style={{ zIndex: 1 }}>
      {/* Ambient glow */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          width: "500px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(255,77,196,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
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
              Get in Touch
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
            Let's build something{" "}
            <span className="gradient-text">remarkable</span>
          </h2>

          <p
            style={{
              color: "#8892a4",
              maxWidth: "480px",
              lineHeight: 1.8,
              marginBottom: "3rem",
            }}
          >
            Open to internships and full-time roles in cloud and full-stack
            development. If you have an idea or opportunity — I'd love to hear
            about it.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr",
            gap: "2.5rem",
            alignItems: "start",
          }}
          className="contact-layout"
        >
          {/* Main CTA card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="glass-card"
              style={{
                padding: "2.5rem",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Top gradient wash */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background:
                    "linear-gradient(90deg, #ff4dc4, #7c6dff, transparent)",
                }}
              />

              <p
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "1.4rem",
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: "0.75rem",
                  lineHeight: 1.4,
                }}
              >
                Ready to start a project?
              </p>
              <p
                style={{
                  color: "#8892a4",
                  lineHeight: 1.75,
                  marginBottom: "2rem",
                }}
              >
                Drop me an email and I'll get back to you as soon as I can. I'm
                always excited to talk cloud, code, or creative ideas.
              </p>

              <motion.a
                href="mailto:saeetarde@gmail.com"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <span>✉</span> Send Me an Email
              </motion.a>

              <div className="card-corner" />
            </div>
          </motion.div>

          {/* Link cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.875rem",
            }}
          >
            {contactLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="contact-link-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{ textDecoration: "none" }}
              >
                {/* Icon */}
                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "0.75rem",
                    background: "rgba(255,77,196,0.1)",
                    border: "1px solid rgba(255,77,196,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: link.icon.length > 1 ? "0.8rem" : "1rem",
                    color: "#ff4dc4",
                    flexShrink: 0,
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 800,
                  }}
                >
                  {link.icon}
                </div>

                {/* Text */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      color: "#fff",
                      marginBottom: "0.15rem",
                    }}
                  >
                    {link.label}
                  </div>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      color: "#8892a4",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {link.description}
                  </div>
                </div>

                {/* Arrow */}
                <span
                  style={{
                    color: "#ff4dc4",
                    fontSize: "0.9rem",
                    flexShrink: 0,
                  }}
                >
                  →
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default Contact;