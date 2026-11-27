import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const FACES = [0, 1, 2, 3, 4, 5];

// One floating, spinning glass cube. `z` pushes it forward/back for depth.
const Cube = ({ size, left, right, top, z = 0, spin = 22, float = 7 }) => (
  <div
    className="h3d-cube-pos"
    style={{ left, right, top, transform: `translateZ(${z}px)` }}
  >
    <div className="h3d-cube-wrap" style={{ "--float": `${float}s` }}>
      <div
        className="h3d-cube"
        style={{ "--s": `${size}px`, "--spin": `${spin}s` }}
      >
        {FACES.map((f) => (
          <span key={f} className="h3d-face" />
        ))}
      </div>
    </div>
  </div>
);

// An orbit ring. Tilt/duration/direction are CSS variables read by .h3d-ring
const Ring = ({ size, tilt, dur, dir = "normal", opacity = 1, large }) => (
  <div
    className={`h3d-ring ${large ? "h3d-ring-lg" : ""}`}
    style={{
      width: size,
      height: size,
      opacity,
      "--tilt": `${tilt}deg`,
      "--dur": `${dur}s`,
      "--dir": dir,
    }}
  />
);

const Hero3D = () => {
  // Mouse position as -0.5 → 0.5 across the viewport
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  const rotateY = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [10, -10]);

  useEffect(() => {
    const onMove = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  return (
    <div className="hero3d" aria-hidden="true">
      <motion.div className="hero3d-scene" style={{ rotateX, rotateY }}>
        {/* Orbit rings around the heading */}
        <Ring size={460} tilt={74} dur={26} opacity={0.9} />
        <Ring size={640} tilt={70} dur={38} dir="reverse" opacity={0.7} />
        <Ring size={860} tilt={76} dur={54} opacity={0.45} large />

        {/* Floating glass cubes (hidden on small screens) */}
        <Cube size={92} left="9%" top="22%" z={90} spin={24} float={7} />
        <Cube size={58} right="12%" top="30%" z={140} spin={18} float={6} />
        <Cube size={36} left="20%" top="68%" z={40} spin={15} float={8} />
        <Cube size={74} right="18%" top="66%" z={-60} spin={28} float={9} />
      </motion.div>
    </div>
  );
};

export default Hero3D;