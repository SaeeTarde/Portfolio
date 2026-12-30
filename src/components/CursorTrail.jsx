import { useEffect } from "react";
import "./CursorTrail.css";

const CursorTrail = () => {
  useEffect(() => {
    const handleMouseMove = (e) => {
      const sparkle = document.createElement("span");

      sparkle.className = "cursor-sparkle";

      const size = Math.random() * 5 + 3;

      sparkle.style.width = `${size}px`;
      sparkle.style.height = `${size}px`;
      sparkle.style.left = `${e.clientX}px`;
      sparkle.style.top = `${e.clientY}px`;

      sparkle.style.setProperty(
        "--move-x",
        `${Math.random() * 30 - 15}px`
      );

      sparkle.style.setProperty(
        "--move-y",
        `${Math.random() * 30 - 15}px`
      );

      document.body.appendChild(sparkle);

      setTimeout(() => {
        sparkle.remove();
      }, 700);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return null;
};

export default CursorTrail;