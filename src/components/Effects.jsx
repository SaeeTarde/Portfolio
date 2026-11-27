import { useEffect } from "react";
import { motion, useMotionValue, useScroll, useSpring } from "framer-motion";

// Thin pink progress bar fixed to the top of the page
export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: "2px",
        transformOrigin: "0% 50%",
        scaleX,
        background: "linear-gradient(90deg, #ff4dc4, #7c6dff)",
        boxShadow: "0 0 12px rgba(255,77,196,0.7)",
        zIndex: 60,
      }}
    />
  );
};

// Soft pink spotlight that follows the cursor (hidden on touch devices via CSS)
export const CursorGlow = () => {
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const sx = useSpring(x, { stiffness: 120, damping: 20, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 120, damping: 20, mass: 0.5 });

  useEffect(() => {
    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return <motion.div className="cursor-glow" aria-hidden="true" style={{ x: sx, y: sy }} />;
};
