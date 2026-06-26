"use client";

import { useEffect, useRef, useState } from "react";

function getEyeChar(dx: number, dy: number): string {
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist < 40) return "·";
  if (angle > -22.5 && angle <= 22.5) return "►";
  if (angle > 22.5 && angle <= 67.5) return "↘";
  if (angle > 67.5 && angle <= 112.5) return "▼";
  if (angle > 112.5 && angle <= 157.5) return "↙";
  if (angle > 157.5 || angle <= -157.5) return "◄";
  if (angle > -157.5 && angle <= -112.5) return "↖";
  if (angle > -112.5 && angle <= -67.5) return "▲";
  if (angle > -67.5 && angle <= -22.5) return "↗";
  return "·";
}

export default function Home() {
  const [eyeL, setEyeL] = useState("·");
  const [eyeR, setEyeR] = useState("·");
  const faceRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!faceRef.current) return;
      const rect = faceRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      const eyeOffsetX = rect.width * 0.18;

      const lx = cx - eyeOffsetX;
      const rx = cx + eyeOffsetX;
      const ey = cy - rect.height * 0.05;

      setEyeL(getEyeChar(e.clientX - lx, e.clientY - ey));
      setEyeR(getEyeChar(e.clientX - rx, e.clientY - ey));
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const face = `
  ██████████████████
██                  ██
█   ██████  ██████   █
█   █ ${eyeL} █  █ ${eyeR} █   █
█   ██████  ██████   █
█                    █
█    ████████████    █
█   █            █   █
██   ████████████   ██
  ██████████████████
`.trimStart();

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-8">
      <pre
        ref={faceRef}
        className="text-green-400 text-xs sm:text-sm md:text-base leading-tight font-mono select-none"
        style={{ lineHeight: "1.2" }}
      >
        {face}
      </pre>
      <p className="text-green-600 font-mono text-sm tracking-widest animate-pulse">
        [ je te regarde ]
      </p>
    </div>
  );
}
