import type React from "react";
import { useEffect, useRef } from "react";

export function ArcReactor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const size = 340;
  const cx = size / 2;
  const cy = size / 2;

  // Generate tick marks for a ring
  const getTicks = (radius: number, count: number, innerOffset = 6) => {
    const ticks: React.JSX.Element[] = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * 2 * Math.PI;
      const x1 = cx + Math.cos(angle) * (radius - innerOffset);
      const y1 = cy + Math.sin(angle) * (radius - innerOffset);
      const x2 = cx + Math.cos(angle) * radius;
      const y2 = cy + Math.sin(angle) * radius;
      ticks.push(<line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />);
    }
    return ticks;
  };

  // Generate segmented arc
  const getSegmentedArc = (radius: number, segments: number, gapDeg = 3) => {
    const segs: React.JSX.Element[] = [];
    for (let i = 0; i < segments; i++) {
      const startAngle = (i / segments) * 360;
      const endAngle = ((i + 1) / segments) * 360 - gapDeg;
      const startRad = (startAngle * Math.PI) / 180;
      const endRad = (endAngle * Math.PI) / 180;
      const x1 = cx + Math.cos(startRad) * radius;
      const y1 = cy + Math.sin(startRad) * radius;
      const x2 = cx + Math.cos(endRad) * radius;
      const y2 = cy + Math.sin(endRad) * radius;
      const largeArc = endAngle - startAngle > 180 ? 1 : 0;
      segs.push(
        <path
          key={i}
          d={`M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`}
          fill="none"
        />,
      );
    }
    return segs;
  };

  // Pulse animation on the core
  const pulseRef = useRef<SVGCircleElement>(null);
  useEffect(() => {
    const el = pulseRef.current;
    if (!el) return;
    let frame: number;
    let t = 0;
    const animate = () => {
      t += 0.02;
      const scale = 1 + Math.sin(t) * 0.06;
      el.setAttribute("r", String(22 * scale));
      frame = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(frame);
  }, []);

  const cyColor = "oklch(0.84 0.15 205)";
  const cyColorDim = "oklch(0.70 0.12 205 / 0.6)";
  const cyColorFaint = "oklch(0.50 0.10 205 / 0.35)";
  const coreColor = "oklch(0.95 0.06 205)";
  const coreGlow = "oklch(0.97 0.03 205)";

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      {/* Outer ambient glow */}
      <div
        className="absolute rounded-full animate-pulse-glow"
        style={{
          width: size * 0.9,
          height: size * 0.9,
          background:
            "radial-gradient(circle, oklch(0.84 0.15 205 / 0.08) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />

      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ position: "absolute", top: 0, left: 0 }}
        role="img"
        aria-label="Arc Reactor visualization"
      >
        <defs>
          <filter id="glow-filter">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glow-strong">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="core-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={coreGlow} stopOpacity="1" />
            <stop offset="40%" stopColor={coreColor} stopOpacity="0.9" />
            <stop offset="100%" stopColor={cyColor} stopOpacity="0.6" />
          </radialGradient>
          <radialGradient id="inner-grad" cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor="oklch(0.20 0.04 215)"
              stopOpacity="1"
            />
            <stop
              offset="100%"
              stopColor="oklch(0.10 0.02 220)"
              stopOpacity="1"
            />
          </radialGradient>
        </defs>

        {/* Background circle */}
        <circle cx={cx} cy={cy} r={155} fill="url(#inner-grad)" />

        {/* Ring 1 - Outermost, slow CCW rotate, segmented */}
        <g
          className="animate-rotate-ccw-slow"
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          stroke={cyColorFaint}
          strokeWidth="1"
        >
          {getSegmentedArc(150, 24, 4)}
        </g>

        {/* Ring 2 - CW, ticks */}
        <g
          className="animate-rotate-cw-slow"
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          stroke={cyColorDim}
          strokeWidth="1.5"
        >
          <circle
            cx={cx}
            cy={cy}
            r={132}
            fill="none"
            strokeWidth="0.5"
            stroke={cyColorFaint}
          />
          {getTicks(132, 48, 8)}
        </g>

        {/* Ring 3 - CCW med, segmented bright */}
        <g
          className="animate-rotate-ccw-med"
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          stroke={cyColor}
          strokeWidth="2"
          filter="url(#glow-filter)"
        >
          {getSegmentedArc(115, 12, 6)}
        </g>

        {/* Ring 4 - CW med, ticks */}
        <g
          className="animate-rotate-cw-med"
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          stroke={cyColorDim}
          strokeWidth="1.5"
        >
          {getTicks(100, 36, 10)}
          <circle
            cx={cx}
            cy={cy}
            r={92}
            fill="none"
            strokeWidth="0.5"
            stroke={cyColorFaint}
          />
        </g>

        {/* Ring 5 - CCW fast, dense segments */}
        <g
          className="animate-rotate-ccw-fast"
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          stroke={cyColor}
          strokeWidth="2.5"
          filter="url(#glow-filter)"
        >
          {getSegmentedArc(78, 8, 8)}
        </g>

        {/* Ring 6 - CW fast, inner ring */}
        <g
          className="animate-rotate-cw-fast"
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          stroke={cyColor}
          strokeWidth="1.5"
          filter="url(#glow-filter)"
        >
          {getTicks(60, 24, 6)}
        </g>

        {/* Static outer ring border */}
        <circle
          cx={cx}
          cy={cy}
          r={154}
          fill="none"
          stroke={cyColor}
          strokeWidth="1"
          filter="url(#glow-filter)"
          opacity="0.5"
        />

        {/* Core glow halo */}
        <circle
          cx={cx}
          cy={cy}
          r={46}
          fill="oklch(0.84 0.15 205 / 0.15)"
          filter="url(#glow-strong)"
        />

        {/* Core circle */}
        <circle
          cx={cx}
          cy={cy}
          r={38}
          fill="url(#core-grad)"
          filter="url(#glow-strong)"
        />

        {/* Center bright spot */}
        <circle
          ref={pulseRef}
          cx={cx}
          cy={cy}
          r={22}
          fill={coreGlow}
          filter="url(#glow-strong)"
        />

        {/* Triangular inner pattern */}
        <g
          className="animate-rotate-cw-slow"
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          stroke={coreGlow}
          strokeWidth="1.5"
          fill="none"
          opacity="0.7"
        >
          <polygon
            points={[
              `${cx},${cy - 18}`,
              `${cx + 15.6},${cy + 9}`,
              `${cx - 15.6},${cy + 9}`,
            ].join(" ")}
          />
        </g>

        {/* HUD label at bottom */}
        <text
          x={cx}
          y={cy + 180}
          textAnchor="middle"
          fill={cyColor}
          fontSize="8"
          letterSpacing="4"
          fontFamily="JetBrains Mono, monospace"
          opacity="0.7"
        >
          ARC REACTOR
        </text>
        <text
          x={cx}
          y={cy + 192}
          textAnchor="middle"
          fill={cyColorDim}
          fontSize="6"
          letterSpacing="2"
          fontFamily="JetBrains Mono, monospace"
        >
          3.0 GJ/s OUTPUT
        </text>
      </svg>

      {/* Corner brackets decoration */}
      {[
        ["tl", 0, 0],
        ["tr", size - 30, 0],
        ["bl", 0, size - 30],
        ["br", size - 30, size - 30],
      ].map(([pos, x, y]) => (
        <div
          key={pos as string}
          className="absolute"
          style={{ left: x as number, top: y as number, width: 30, height: 30 }}
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 30 30"
            role="img"
            aria-label="corner bracket"
          >
            {pos === "tl" && (
              <>
                <line
                  x1="0"
                  y1="0"
                  x2="15"
                  y2="0"
                  stroke={cyColor}
                  strokeWidth="1.5"
                />
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="15"
                  stroke={cyColor}
                  strokeWidth="1.5"
                />
              </>
            )}
            {pos === "tr" && (
              <>
                <line
                  x1="15"
                  y1="0"
                  x2="30"
                  y2="0"
                  stroke={cyColor}
                  strokeWidth="1.5"
                />
                <line
                  x1="30"
                  y1="0"
                  x2="30"
                  y2="15"
                  stroke={cyColor}
                  strokeWidth="1.5"
                />
              </>
            )}
            {pos === "bl" && (
              <>
                <line
                  x1="0"
                  y1="15"
                  x2="0"
                  y2="30"
                  stroke={cyColor}
                  strokeWidth="1.5"
                />
                <line
                  x1="0"
                  y1="30"
                  x2="15"
                  y2="30"
                  stroke={cyColor}
                  strokeWidth="1.5"
                />
              </>
            )}
            {pos === "br" && (
              <>
                <line
                  x1="30"
                  y1="15"
                  x2="30"
                  y2="30"
                  stroke={cyColor}
                  strokeWidth="1.5"
                />
                <line
                  x1="15"
                  y1="30"
                  x2="30"
                  y2="30"
                  stroke={cyColor}
                  strokeWidth="1.5"
                />
              </>
            )}
          </svg>
        </div>
      ))}
    </div>
  );
}
