import { useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import CodingStats from "../components/CodingStats";
import Hero3D from "../components/Hero3D";
import { ScrollProgress, CursorGlow } from "../components/Effects";

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const count = Math.floor((window.innerWidth * window.innerHeight) / 15000);

    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.3,
      alpha: Math.random() * 0.4 + 0.08,
      speed: Math.random() * 0.25 + 0.04,
      drift: (Math.random() - 0.5) * 0.12,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,77,196,${p.alpha})`;
        ctx.fill();

        p.y -= p.speed;
        p.x += p.drift;

        // Wrap around
        if (p.y < 0) p.y = canvas.height;
        if (p.x < 0 || p.x > canvas.width) p.drift *= -1;
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
};

const Home = () => {
  return (
    <div
      style={{
        backgroundColor: "#060d1a",
        color: "#e2e8f0",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      {/* Background */}
      <ParticleBackground />

      {/* Ambient orbs */}
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />

      {/* Content */}
      <Navbar />

      <main style={{ position: "relative", zIndex: 1 }}>
        <Hero />
        <section className="section projects-section">
          <About />
        </section>
        <section className="section projects-section">
          <Experience />
        </section>
        <section className="section projects-section">
          <Projects />
        </section>
        <section className="section projects-section">
          <Skills />
        </section>
        <section className="section projects-section">
          <CodingStats />
        </section>
        <section className="section projects-section">
          <Contact />
        </section>
      </main>
      <br />
      <br />
      <Footer />
    </div>
  );
};

export default Home;