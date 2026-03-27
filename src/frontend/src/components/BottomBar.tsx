export function BottomBar() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);

  const protocols = [
    {
      id: "P-01",
      name: "DEFENSE MATRIX",
      status: "ACTIVE",
      color: "oklch(0.72 0.18 160)",
    },
    {
      id: "P-02",
      name: "NEURAL UPLINK",
      status: "SYNCED",
      color: "oklch(0.84 0.15 205)",
    },
    {
      id: "P-03",
      name: "SATELLITE RELAY",
      status: "LOCKED",
      color: "oklch(0.84 0.15 205)",
    },
    {
      id: "P-04",
      name: "THREAT DETECTION",
      status: "SCANNING",
      color: "oklch(0.78 0.20 85)",
    },
  ];

  return (
    <footer
      className="shrink-0"
      style={{
        borderTop: "1px solid oklch(0.84 0.15 205 / 0.3)",
        background: "oklch(0.10 0.025 220 / 0.95)",
      }}
    >
      {/* Protocols Row */}
      <div className="flex items-center gap-4 px-6 py-2">
        <span
          className="text-[9px] tracking-[0.3em] uppercase shrink-0"
          style={{ color: "oklch(0.67 0.05 210)" }}
        >
          ACTIVE PROTOCOLS:
        </span>
        {protocols.map((p, i) => (
          <div
            key={p.id}
            className="flex items-center gap-1.5 px-2 py-1 rounded"
            data-ocid={`protocols.item.${i + 1}`}
            style={{
              border: `1px solid ${p.color}40`,
              background: `${p.color}10`,
            }}
          >
            <div
              className="w-1.5 h-1.5 rounded-full animate-pulse-glow"
              style={{ background: p.color }}
            />
            <span
              className="text-[9px] tracking-widest uppercase"
              style={{ color: p.color }}
            >
              {p.id} · {p.name}
            </span>
            <span
              className="text-[8px] tracking-wider"
              style={{ color: "oklch(0.60 0.04 210)" }}
            >
              [{p.status}]
            </span>
          </div>
        ))}

        {/* Threat Detection Mini */}
        <div
          className="ml-auto flex items-center gap-2 px-3 py-1 rounded"
          style={{
            border: "1px solid oklch(0.72 0.18 160 / 0.4)",
            background: "oklch(0.72 0.18 160 / 0.05)",
          }}
          data-ocid="threat.panel"
        >
          <div
            className="w-1.5 h-1.5 rounded-full animate-pulse-glow"
            style={{ background: "oklch(0.72 0.18 160)" }}
          />
          <span
            className="text-[9px] tracking-widest uppercase"
            style={{ color: "oklch(0.72 0.18 160)" }}
          >
            THREAT LEVEL: MINIMAL
          </span>
        </div>
      </div>

      {/* Footer credits */}
      <div
        className="flex justify-between items-center px-6 py-1"
        style={{ borderTop: "1px solid oklch(0.84 0.15 205 / 0.1)" }}
      >
        <span
          className="text-[8px] tracking-widest uppercase"
          style={{ color: "oklch(0.40 0.03 210)" }}
        >
          © {year} STARK INDUSTRIES. ALL RIGHTS RESERVED.
        </span>
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[8px] tracking-widest uppercase hover:opacity-80 transition-opacity"
          style={{ color: "oklch(0.40 0.03 210)" }}
        >
          BUILT WITH ♥ USING CAFFEINE.AI
        </a>
      </div>
    </footer>
  );
}
