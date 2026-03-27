import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface TopBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navTabs = [
  "Overview",
  "Systems",
  "Network",
  "Diagnostics",
  "Security",
  "Protocol",
];

export function TopBar({ activeTab, onTabChange }: TopBarProps) {
  return (
    <header
      className="flex items-center justify-between px-6 h-12 shrink-0"
      style={{
        borderBottom: "1px solid oklch(0.84 0.15 205 / 0.3)",
        background: "oklch(0.10 0.025 220 / 0.95)",
        backdropFilter: "blur(10px)",
      }}
    >
      {/* Left: Brand */}
      <div className="flex items-center gap-3">
        <div
          className="w-6 h-6 rounded-full glow-cyan animate-pulse-glow"
          style={{ background: "oklch(0.84 0.15 205)" }}
        />
        <span
          className="text-xs font-bold tracking-[0.35em] uppercase text-glow"
          style={{ color: "oklch(0.84 0.15 205)" }}
        >
          STARK INDUSTRIES
        </span>
      </div>

      {/* Center: Tabs */}
      <Tabs value={activeTab} onValueChange={onTabChange}>
        <TabsList
          className="h-8 gap-0 p-0"
          style={{
            background: "oklch(0.12 0.02 215 / 0.8)",
            border: "1px solid oklch(0.84 0.15 205 / 0.2)",
          }}
        >
          {navTabs.map((tab) => (
            <TabsTrigger
              key={tab}
              value={tab}
              data-ocid={`nav.${tab.toLowerCase()}.tab`}
              className="text-[10px] tracking-[0.15em] uppercase px-3 h-8"
              style={{
                color:
                  activeTab === tab
                    ? "oklch(0.09 0.025 225)"
                    : "oklch(0.67 0.05 210)",
                background:
                  activeTab === tab ? "oklch(0.84 0.15 205)" : "transparent",
              }}
            >
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {/* Right: JARVIS ID */}
      <div className="flex items-center gap-2">
        <div
          className="text-[10px] tracking-[0.3em] uppercase animate-flicker"
          style={{ color: "oklch(0.84 0.15 205)" }}
        >
          J.A.R.V.I.S.
        </div>
        <div
          className="flex gap-1 items-center"
          style={{ color: "oklch(0.67 0.05 210)" }}
        >
          <div
            className="w-1.5 h-1.5 rounded-full animate-pulse-glow-fast"
            style={{ background: "oklch(0.72 0.18 160)" }}
          />
          <span className="text-[9px] tracking-widest">ONLINE</span>
        </div>
      </div>
    </header>
  );
}
