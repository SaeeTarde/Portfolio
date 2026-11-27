const footerLinks = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "LeetCode", id: "stats" },
  { label: "Contact", id: "contact" },
];

const Footer = () => {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,77,196,0.08)",
        padding: "2.5rem 1.5rem",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Top gradient line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "200px",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, #ff4dc4, transparent)",
          boxShadow: "0 0 12px rgba(255,77,196,0.4)",
        }}
      />

      <div
        className="max-w-6xl mx-auto"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <div
            style={{
              width: "24px",
              height: "24px",
              borderRadius: "6px",
              background: "linear-gradient(135deg, #ff4dc4, #c9389a)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.7rem",
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              color: "#fff",
              boxShadow: "0 0 10px rgba(255,77,196,0.3)",
            }}
          >
            S
          </div>
          <span
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: "0.9rem",
              color: "#fff",
            }}
          >
            Saee
          </span>
        </div>

        {/* Copyright */}
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.8rem",
            color: "rgba(136,146,164,0.5)",
            margin: 0,
            letterSpacing: "0.04em",
          }}
        >
          © {new Date().getFullYear()} Saee Tarde. Designed &amp; built with
          care.
        </p>

        {/* Nav links */}
        <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
          {footerLinks.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.78rem",
                color: "rgba(136,146,164,0.5)",
                textDecoration: "none",
                letterSpacing: "0.04em",
                transition: "color 0.25s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#ff4dc4")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(136,146,164,0.5)")
              }
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;