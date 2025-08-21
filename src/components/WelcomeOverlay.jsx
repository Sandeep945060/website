import React, { useState, useEffect } from "react";
import FLogo from "../assets/logo/CM.png"; // apna logo path yaha dalna

export default function WelcomeOverlay({ isVisible }) {
  const [displayText, setDisplayText] = useState("");
  const targetText =
    "CodeMechanism v1.0 — Your Vision, Our Digital Blueprint...";
  const chars = "~!@#$%^&*()_-+={[}]|:;<>,.?/";

  useEffect(() => {
    let frame = 0;
    const totalFrames = 50;
    const interval = setInterval(() => {
      setDisplayText(
        targetText
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < (frame / totalFrames) * targetText.length) {
              return targetText[i];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );
      frame++;
      if (frame > totalFrames) {
        setDisplayText(targetText);
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`fixed inset-0 flex flex-col items-center justify-center
                  bg-gradient-to-br from-black via-neutral-900 to-gray-800
                  backdrop-blur-md z-[9999]
                  transition-transform duration-1000 ease-in-out
                  ${isVisible ? "translate-y-0" : "-translate-y-full"}`}
    >
      {/* Logo with bounce + white glow */}
      <img
        src={FLogo}
        alt="Loading Logo"
        className="w-40 h-40 object-contain animate-bounce 
                   drop-shadow-[0_0_25px_rgba(255,255,255,0.9)]"
      />

      {/* Glow Ring (white pulse) */}
      <div className="absolute w-60 h-60 rounded-full 
                      border-4 border-white/30 animate-ping"></div>

      {/* Scramble Text (white with glow) */}
      <p
        className="absolute bottom-10 text-2xl font-bold tracking-widest 
                   text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.8)]"
      >
        {displayText}
      </p>
    </div>
  );
}
