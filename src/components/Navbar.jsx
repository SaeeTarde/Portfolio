import { useState, useEffect } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["about", "projects", "skills", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const links = [
    "About",
    "Projects",
    "Skills",
    "Experience",
    "Stats",
    "Contact",
  ];

  return (
    <nav
      className="fixed top-0 w-full z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(6,13,26,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(255,77,196,0.1)"
          : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 40px rgba(0,0,0,0.4)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-[10px] py-[0.75rem]">
        {/* Logo */}
        <a
          href="#"
          className="group flex items-center gap-2"
          style={{ textDecoration: "none" }}
        >
          <div
            className="w-[14px] h-[20px] rounded-lg flex items-center justify-center text-sm font-bold transition-all duration-300 group-hover:scale-110"
            style={{
              background: "linear-gradient(135deg, #ff4dc4, #c9389a)",
              boxShadow: "0 0 20px rgba(255,77,196,0.4)",
              fontFamily: "'Syne', sans-serif",
              color: "#fff",
            }}
          >
            S
          </div>
          <span
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "1.1rem",
              color: "#fff",
              letterSpacing: "-0.02em",
            }}
          >
            aee
            <span className="cursor-dot" style={{ background: "#ff4dc4" }} />
          </span>
        </a>

        {/* Desktop links */}
        <ul
          className="hidden md:flex items-center gap-[10px]"
          style={{ listStyle: "none", margin: 0, padding: 0 }}
        >
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="nav-link"
                style={{
                  color:
                    activeSection === link.toLowerCase() ? "#fff" : undefined,
                }}
              >
                {link}
                {activeSection === link.toLowerCase() && (
                  <span
                    style={{
                      position: "absolute",
                      bottom: "-4px",
                      left: 0,
                      width: "100%",
                      height: "10px",
                      background:
                        "linear-gradient(90deg, #ff4dc4, transparent)",
                      borderRadius: "9999px",
                      boxShadow: "0 0 8px #ff4dc4",
                    }}
                  />
                )}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="btn-primary"
              style={{ padding: "0.5rem 1.25rem", fontSize: "0.8rem" }}
            >
              Hire Me
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg transition-all duration-300"
          style={{
            background: menuOpen ? "rgba(255,77,196,0.1)" : "transparent",
            border: "1px solid rgba(255,77,196,0.2)",
            padding: "0.5rem",
          }}
          aria-label="Toggle menu"
        >
          <span
            style={{
              width: "20px",
              height: "2px",
              background: "#ff4dc4",
              borderRadius: "2px",
              display: "block",
              transition: "all 0.3s ease",
              transform: menuOpen
                ? "rotate(45deg) translate(3px, 3px)"
                : "none",
              marginBottom: "4px",
            }}
          />
          <span
            style={{
              width: "20px",
              height: "2px",
              background: "#ff4dc4",
              borderRadius: "2px",
              display: "block",
              transition: "all 0.3s ease",
              opacity: menuOpen ? 0 : 1,
              marginBottom: "4px",
            }}
          />
          <span
            style={{
              width: "20px",
              height: "2px",
              background: "#ff4dc4",
              borderRadius: "2px",
              display: "block",
              transition: "all 0.3s ease",
              transform: menuOpen
                ? "rotate(-45deg) translate(3px, -3px)"
                : "none",
            }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-500"
        style={{
          maxHeight: menuOpen ? "400px" : "0",
          opacity: menuOpen ? 1 : 0,
        }}
      >
        <div
          style={{
            background: "rgba(6,13,26,0.97)",
            borderTop: "1px solid rgba(255,77,196,0.1)",
            padding: "1.5rem",
          }}
        >
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: "0.25rem",
            }}
          >
            {links.map((link, i) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "0.75rem 1rem",
                    borderRadius: "0.625rem",
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    color:
                      activeSection === link.toLowerCase()
                        ? "#ff4dc4"
                        : "#8892a4",
                    background:
                      activeSection === link.toLowerCase()
                        ? "rgba(255,77,196,0.08)"
                        : "transparent",
                    textDecoration: "none",
                    transition: "all 0.2s ease",
                    animationDelay: `${i * 0.05}s`,
                  }}
                >
                  <span
                    style={{
                      width: "4px",
                      height: "4px",
                      borderRadius: "50%",
                      background: "#ff4dc4",
                      flexShrink: 0,
                      opacity: activeSection === link.toLowerCase() ? 1 : 0.3,
                    }}
                  />
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
