import { Progress } from "@/components/ui/progress";
import { useEffect, useState } from "react";

interface Metric {
  label: string;
  value: string;
  unit: string;
  status: "normal" | "warning" | "critical";
  baseVal: number;
  variance: number;
  formatter: (v: number) => string;
}

const initialMetrics: Metric[] = [
  {
    label: "CPU Load",
    value: "47%",
    unit: "%",
    status: "normal",
    baseVal: 47,
    variance: 4,
    formatter: (v) => `${v.toFixed(0)}%`,
  },
  {
    label: "Memory",
    value: "2.1 TB / 4 TB",
    unit: "TB",
    status: "normal",
    baseVal: 2.1,
    variance: 0.05,
    formatter: (v) => `${v.toFixed(2)} TB / 4 TB`,
  },
  {
    label: "Core Temp",
    value: "72°C",
    unit: "°C",
    status: "normal",
    baseVal: 72,
    variance: 1.5,
    formatter: (v) => `${v.toFixed(1)}°C`,
  },
];

function AnimatedValue({
  baseVal,
  variance,
  formatter,
}: { baseVal: number; variance: number; formatter: (v: number) => string }) {
  const [val, setVal] = useState(baseVal);
  useEffect(() => {
    const interval = setInterval(
      () => {
        setVal(baseVal + (Math.random() - 0.5) * variance * 2);
      },
      1500 + Math.random() * 1000,
    );
    return () => clearInterval(interval);
  }, [baseVal, variance]);
  return <span>{formatter(val)}</span>;
}

export function LeftColumn() {
  return (
    <div className="flex flex-col gap-3 h-full overflow-hidden">
      {/* SYSTEM DIAGNOSTICS */}
      <div
        className="panel-glass-bright rounded p-3 shrink-0"
        data-ocid="diagnostics.panel"
      >
        <div
          className="text-[10px] tracking-[0.3em] uppercase font-bold mb-3 pb-1"
          style={{
            color: "oklch(0.84 0.15 205)",
            borderBottom: "1px solid oklch(0.84 0.15 205 / 0.3)",
          }}
        >
          ◈ System Diagnostics
        </div>
        <div className="space-y-2">
          {initialMetrics.map((m) => (
            <div key={m.label} className="flex justify-between items-center">
              <span
                className="text-[10px] tracking-wider uppercase"
                style={{ color: "oklch(0.67 0.05 210)" }}
              >
                {m.label}
              </span>
              <span
                className="text-[11px] font-bold tracking-wider text-glow"
                style={{ color: "oklch(0.84 0.15 205)" }}
              >
                <AnimatedValue
                  baseVal={m.baseVal}
                  variance={m.variance}
                  formatter={m.formatter}
                />
              </span>
            </div>
          ))}
        </div>
        {/* Status bar */}
        <div
          className="mt-2 pt-2 flex justify-between"
          style={{ borderTop: "1px solid oklch(0.84 0.15 205 / 0.2)" }}
        >
          <span
            className="text-[9px] tracking-widest"
            style={{ color: "oklch(0.67 0.05 210)" }}
          >
            STATUS
          </span>
          <span
            className="text-[9px] tracking-widest"
            style={{ color: "oklch(0.72 0.18 160)" }}
          >
            ALL NOMINAL
          </span>
        </div>
      </div>

      {/* POWER LEVELS */}
      <div
        className="panel-glass-bright rounded p-3 shrink-0"
        data-ocid="power.panel"
      >
        <div
          className="text-[10px] tracking-[0.3em] uppercase font-bold mb-3 pb-1"
          style={{
            color: "oklch(0.84 0.15 205)",
            borderBottom: "1px solid oklch(0.84 0.15 205 / 0.3)",
          }}
        >
          ◈ Power Levels
        </div>
        <div className="flex justify-between items-center mb-2">
          <span
            className="text-[9px] tracking-widest uppercase"
            style={{ color: "oklch(0.67 0.05 210)" }}
          >
            Arc Reactor
          </span>
          <span
            className="text-[11px] font-bold tracking-wider text-glow"
            style={{ color: "oklch(0.84 0.15 205)" }}
          >
            97.3%
          </span>
        </div>
        <div
          className="h-2 w-full rounded-full mb-2"
          style={{ background: "oklch(0.15 0.02 215)" }}
        >
          <div
            className="h-full rounded-full glow-cyan animate-pulse-glow"
            style={{ width: "97.3%", background: "oklch(0.84 0.15 205)" }}
          />
        </div>
        {/* Mini power chart bars */}
        <div className="flex gap-[2px] items-end h-8">
          {[
            { v: 65, k: "a" },
            { v: 72, k: "b" },
            { v: 68, k: "c" },
            { v: 85, k: "d" },
            { v: 90, k: "e" },
            { v: 88, k: "f" },
            { v: 95, k: "g" },
            { v: 97, k: "h" },
            { v: 96, k: "i" },
            { v: 97, k: "j" },
            { v: 98, k: "k" },
            { v: 97, k: "l" },
          ].map(({ v: h, k }) => (
            <div
              key={k}
              className="flex-1 rounded-sm"
              style={{
                height: `${h}%`,
                background:
                  h > 90
                    ? "oklch(0.84 0.15 205)"
                    : h > 75
                      ? "oklch(0.72 0.12 205 / 0.7)"
                      : "oklch(0.55 0.08 205 / 0.5)",
              }}
            />
          ))}
        </div>
        <div className="mt-1 flex justify-between">
          <span
            className="text-[9px] tracking-widest"
            style={{ color: "oklch(0.67 0.05 210)" }}
          >
            OUTPUT
          </span>
          <span
            className="text-[9px] tracking-widest font-bold"
            style={{ color: "oklch(0.72 0.18 160)" }}
          >
            STABLE
          </span>
        </div>
      </div>

      {/* NETWORK STATUS */}
      <div
        className="panel-glass-bright rounded p-3 shrink-0"
        data-ocid="network.panel"
      >
        <div
          className="text-[10px] tracking-[0.3em] uppercase font-bold mb-3 pb-1"
          style={{
            color: "oklch(0.84 0.15 205)",
            borderBottom: "1px solid oklch(0.84 0.15 205 / 0.3)",
          }}
        >
          ◈ Network Status
        </div>
        {[
          { label: "Latency", value: "0.3ms", color: "oklch(0.72 0.18 160)" },
          { label: "Transfer", value: "ACTIVE", color: "oklch(0.84 0.15 205)" },
          { label: "Uplink", value: "SECURE", color: "oklch(0.72 0.18 160)" },
          { label: "Nodes", value: "14 / 14", color: "oklch(0.84 0.15 205)" },
        ].map((row) => (
          <div
            key={row.label}
            className="flex justify-between items-center mb-1.5"
          >
            <span
              className="text-[10px] tracking-wider uppercase"
              style={{ color: "oklch(0.67 0.05 210)" }}
            >
              {row.label}
            </span>
            <span
              className="text-[10px] font-bold tracking-wider"
              style={{ color: row.color }}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>

      {/* Filler info panel */}
      <div
        className="panel-glass rounded p-3 grow overflow-hidden"
        data-ocid="sensor.panel"
      >
        <div
          className="text-[10px] tracking-[0.3em] uppercase font-bold mb-2 pb-1"
          style={{
            color: "oklch(0.84 0.15 205)",
            borderBottom: "1px solid oklch(0.84 0.15 205 / 0.2)",
          }}
        >
          ◈ Sensor Array
        </div>
        <div
          className="space-y-1 text-[9px]"
          style={{ color: "oklch(0.60 0.05 210)" }}
        >
          {[
            "PROXIMITY SENSOR: ONLINE",
            "THERMAL SCAN: ACTIVE",
            "RADAR: 400mi RADIUS",
            "SATELLITE LINK: SYNC",
            "GPS TRACKER: LOCKED",
            "INFRARED: STANDBY",
          ].map((l) => (
            <div key={l} className="flex items-center gap-1.5">
              <span style={{ color: "oklch(0.72 0.18 160)" }}>▸</span>
              {l}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
