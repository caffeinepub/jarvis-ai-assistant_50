import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useSpeech } from "../hooks/useSpeech";

interface BootSequenceProps {
  onComplete: () => void;
}

const bootLines = [
  "STARK INDUSTRIES OS v7.3.1 — LOADING",
  "Initializing arc reactor interface...",
  "Loading AI neural matrix...",
  "Establishing secure uplink... OK",
  "Biometric authentication... VERIFIED",
  "Loading environmental sensors...",
  "Calibrating HUD overlay...",
  "J.A.R.V.I.S. ONLINE",
];

const BOOT_SPEECH = "J.A.R.V.I.S. online. All systems operational.";

export function BootSequence({ onComplete }: BootSequenceProps) {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const { speak } = useSpeech();
  // Capture speak in a ref so the interval closure stays stable
  const speakRef = useRef(speak);
  speakRef.current = speak;

  useEffect(() => {
    let lineIdx = 0;
    const lineInterval = setInterval(() => {
      if (lineIdx < bootLines.length) {
        setVisibleLines((prev) => [...prev, bootLines[lineIdx]]);
        setProgress(Math.round(((lineIdx + 1) / bootLines.length) * 100));
        lineIdx++;
      } else {
        clearInterval(lineInterval);
        speakRef.current(BOOT_SPEECH);
        setTimeout(() => {
          setDone(true);
          setTimeout(onComplete, 600);
        }, 400);
      }
    }, 250);
    return () => clearInterval(lineInterval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ background: "oklch(0.06 0.02 225)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Stark Industries Logo */}
          <div className="mb-8 text-center">
            <div
              className="text-3xl font-bold tracking-[0.4em] uppercase mb-1 text-glow"
              style={{ color: "oklch(0.84 0.15 205)" }}
            >
              STARK INDUSTRIES
            </div>
            <div
              className="text-xs tracking-[0.6em] uppercase"
              style={{ color: "oklch(0.67 0.05 210)" }}
            >
              ADVANCED RESEARCH DIVISION
            </div>
          </div>

          {/* Boot Lines Terminal */}
          <div
            className="w-full max-w-xl p-6 rounded panel-glass mb-6"
            style={{ minHeight: "220px" }}
          >
            {visibleLines.map((line, i) => (
              <motion.div
                key={line}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.15 }}
                className="text-xs mb-1 font-mono"
                style={{
                  color:
                    line.includes("ONLINE") || line.includes("VERIFIED")
                      ? "oklch(0.84 0.15 205)"
                      : "oklch(0.75 0.08 205)",
                  textShadow: line.includes("ONLINE")
                    ? "0 0 10px oklch(0.84 0.15 205)"
                    : "none",
                }}
              >
                <span style={{ color: "oklch(0.50 0.10 205)" }}>▶ </span>
                {line}
                {i === visibleLines.length - 1 && (
                  <span className="animate-blink-cursor ml-1">█</span>
                )}
              </motion.div>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="w-full max-w-xl">
            <div
              className="flex justify-between text-xs mb-1"
              style={{ color: "oklch(0.67 0.05 210)" }}
            >
              <span className="tracking-widest uppercase">
                System Boot Progress
              </span>
              <span style={{ color: "oklch(0.84 0.15 205)" }}>{progress}%</span>
            </div>
            <div
              className="h-1 w-full rounded-full"
              style={{ background: "oklch(0.20 0.03 215)" }}
            >
              <motion.div
                className="h-full rounded-full glow-cyan"
                style={{ background: "oklch(0.84 0.15 205)" }}
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
