import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Wrap any card in <TiltCard> to get a 3D tilt that follows the cursor,
 * plus a soft light glare that moves with it.
 *
 *   <TiltCard style={{ height: "100%" }}>
 *     <div className="glass-card tilt">...</div>
 *   </TiltCard>
 *
 * Props: max (tilt degrees), scale (hover zoom), glare (true/false), style
 */
const TiltCard = ({ children, max = 9, scale = 1.02, glare = true, style }) => {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  // pointer position inside the card, 0 → 1
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const hover = useSpring(0, { stiffness: 200, damping: 25 });

  const spring = { stiffness: 220, damping: 22, mass: 0.6 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);

  const limit = reduceMotion ? 0 : max;
  const rotateY = useTransform(sx, [0, 1], [-limit, limit]);
  const rotateX = useTransform(sy, [0, 1], [limit, -limit]);

  const gx = useTransform(sx, (v) => `${v * 100}%`);
  const gy = useTransform(sy, (v) => `${v * 100}%`);
  const glareBg = useMotionTemplate`radial-gradient(360px circle at ${gx} ${gy}, rgba(255,255,255,0.10), rgba(255,77,196,0.10) 35%, transparent 70%)`;

  const onMove = (e) => {
    if (e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onEnter = (e) => {
    if (e.pointerType !== "touch") hover.set(1);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    hover.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      whileHover={reduceMotion ? undefined : { scale }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      style={{
        position: "relative",
        borderRadius: "1.25rem",
        transformPerspective: 900,
        rotateX,
        rotateY,
        willChange: "transform",
        ...style,
      }}
    >
      {children}
      {glare && (
        <motion.div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "inherit",
            pointerEvents: "none",
            background: glareBg,
            opacity: hover,
          }}
        />
      )}
    </motion.div>
  );
};

export default TiltCard;