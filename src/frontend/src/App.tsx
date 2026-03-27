import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import { ArcReactor } from "./components/ArcReactor";
import { BootSequence } from "./components/BootSequence";
import { BottomBar } from "./components/BottomBar";
import { LeftColumn } from "./components/LeftColumn";
import { ParticleField } from "./components/ParticleField";
import { RightColumn } from "./components/RightColumn";
import { TopBar } from "./components/TopBar";

export default function App() {
  const [booted, setBooted] = useState(false);
  const [activeTab, setActiveTab] = useState("Overview");

  const handleBootComplete = useCallback(() => {
    setBooted(true);
  }, []);

  return (
    <div
      className="fixed inset-0 overflow-hidden font-mono"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.08 0.025 225) 0%, oklch(0.11 0.02 215) 50%, oklch(0.09 0.02 220) 100%)",
      }}
    >
      {/* Particle Field Background */}
      <ParticleField />

      {/* Boot Sequence */}
      {!booted && <BootSequence onComplete={handleBootComplete} />}

      {/* Main HUD */}
      <AnimatePresence>
        {booted && (
          <motion.div
            className="relative z-10 flex flex-col h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Top Bar */}
            <TopBar activeTab={activeTab} onTabChange={setActiveTab} />

            {/* Main Content */}
            <main
              className="flex-1 grid overflow-hidden"
              style={{
                gridTemplateColumns: "260px 1fr 260px",
                gap: "12px",
                padding: "12px",
              }}
            >
              {/* Left Column */}
              <section className="overflow-hidden">
                <LeftColumn />
              </section>

              {/* Center - Arc Reactor */}
              <section className="flex flex-col items-center justify-center relative">
                {/* Center HUD headline */}
                <div className="mb-4 text-center">
                  <div
                    className="text-[11px] tracking-[0.5em] uppercase mb-1"
                    style={{ color: "oklch(0.67 0.05 210)" }}
                  >
                    MARK L · NANO-TECH ARMOR
                  </div>
                  <div
                    className="text-4xl font-bold tracking-[0.2em] uppercase text-glow animate-flicker"
                    style={{ color: "oklch(0.84 0.15 205)" }}
                  >
                    J.A.R.V.I.S.
                  </div>
                  <div
                    className="text-[10px] tracking-[0.4em] uppercase mt-1"
                    style={{ color: "oklch(0.60 0.05 210)" }}
                  >
                    AUTONOMOUS AI FRAMEWORK v7.3.1
                  </div>
                </div>

                {/* Arc Reactor Visualization */}
                <ArcReactor />

                {/* Bottom status line */}
                <div className="mt-4 flex gap-6">
                  {[
                    { label: "UPTIME", value: "99.9%" },
                    { label: "THREATS", value: "NONE" },
                    { label: "REACTOR", value: "3.0 GJ/s" },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div
                        className="text-[9px] tracking-widest uppercase"
                        style={{ color: "oklch(0.50 0.04 210)" }}
                      >
                        {stat.label}
                      </div>
                      <div
                        className="text-[12px] font-bold tracking-wider text-glow"
                        style={{ color: "oklch(0.84 0.15 205)" }}
                      >
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Right Column */}
              <section className="overflow-hidden">
                <RightColumn />
              </section>
            </main>

            {/* Bottom Bar */}
            <BottomBar />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scan line effect */}
      {booted && (
        <div
          className="fixed inset-0 pointer-events-none z-20"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, oklch(0.84 0.15 205 / 0.015) 2px, oklch(0.84 0.15 205 / 0.015) 4px)",
          }}
        />
      )}
    </div>
  );
}
