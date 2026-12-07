import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMoving, setIsMoving] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch devices
    const isTouchDeviceCheck =
      () =>
        (typeof window !== "undefined" &&
          ("ontouchstart" in window ||
            navigator.maxTouchPoints > 0 ||
            navigator.msMaxTouchPoints > 0)) ||
        false;

    if (isTouchDeviceCheck()) {
      setIsTouchDevice(true);
      document.body.style.cursor = "auto";
      return;
    }

    // Hide default cursor
    document.body.style.cursor = "none";

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsMoving(true);

      setTimeout(() => setIsMoving(false), 50);
    };

    const handleMouseLeave = () => {
      setIsMoving(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      document.body.style.cursor = "auto";
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <>
      {/* Main Cursor */}
      <div
        className="pointer-events-none fixed z-[9998] w-2 h-2"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: "translate(-50%, -50%)",
          transition: "all 0.1s ease-out",
        }}
      >
        <div className="w-2 h-2 rounded-full bg-accent shadow-lg"></div>
      </div>

      {/* Outer Circle */}
      <div
        className="pointer-events-none fixed z-[9997] w-8 h-8 border border-accent/60"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          transition: isMoving ? "all 0.05s ease-out" : "all 0.15s ease-out",
          opacity: 0.8,
        }}
      ></div>

      {/* Trailing Glow */}
      <div
        className="pointer-events-none fixed z-[9996] w-12 h-12 rounded-full"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(0, 217, 255, 0.2) 0%, transparent 70%)",
          filter: "blur(8px)",
          transition: "all 0.3s ease-out",
        }}
      ></div>
    </>
  );
}
