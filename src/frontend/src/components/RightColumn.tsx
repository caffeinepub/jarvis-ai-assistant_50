import { Volume2, VolumeX } from "lucide-react";
import { useSpeech } from "../hooks/useSpeech";
import { ChatInterface } from "./ChatInterface";

export function RightColumn() {
  const { speak, voiceEnabled, toggleVoice } = useSpeech();

  return (
    <div className="flex flex-col gap-3 h-full overflow-hidden">
      {/* AI INTERFACE */}
      <div
        className="panel-glass-bright rounded p-3 flex flex-col"
        style={{ flex: "0 0 55%", minHeight: 0 }}
        data-ocid="chat.panel"
      >
        {/* Panel header with voice toggle */}
        <div
          className="flex items-center justify-between mb-2 pb-1 shrink-0"
          style={{ borderBottom: "1px solid oklch(0.84 0.15 205 / 0.3)" }}
        >
          <span
            className="text-[10px] tracking-[0.3em] uppercase font-bold"
            style={{ color: "oklch(0.84 0.15 205)" }}
          >
            ◈ AI Interface
          </span>
          <button
            type="button"
            data-ocid="chat.voice.toggle"
            onClick={toggleVoice}
            title={
              voiceEnabled
                ? "Mute J.A.R.V.I.S. voice"
                : "Unmute J.A.R.V.I.S. voice"
            }
            className="flex items-center gap-1 px-1.5 py-0.5 rounded transition-opacity hover:opacity-80"
            style={{
              border: `1px solid ${voiceEnabled ? "oklch(0.84 0.15 205 / 0.5)" : "oklch(0.50 0.04 210 / 0.4)"}`,
              background: voiceEnabled
                ? "oklch(0.84 0.15 205 / 0.1)"
                : "oklch(0.15 0.02 215 / 0.6)",
              color: voiceEnabled
                ? "oklch(0.84 0.15 205)"
                : "oklch(0.50 0.04 210)",
            }}
          >
            {voiceEnabled ? <Volume2 size={11} /> : <VolumeX size={11} />}
            <span className="text-[8px] tracking-widest uppercase">
              {voiceEnabled ? "VOICE ON" : "VOICE OFF"}
            </span>
          </button>
        </div>

        <div className="flex-1 overflow-hidden">
          <ChatInterface speak={speak} />
        </div>
      </div>

      {/* USER LOG */}
      <div
        className="panel-glass-bright rounded p-3 shrink-0"
        data-ocid="userlog.panel"
      >
        <div
          className="text-[10px] tracking-[0.3em] uppercase font-bold mb-2 pb-1"
          style={{
            color: "oklch(0.84 0.15 205)",
            borderBottom: "1px solid oklch(0.84 0.15 205 / 0.3)",
          }}
        >
          ◈ User Log
        </div>
        <div className="space-y-1">
          {[
            { label: "User", value: "Tony Stark", glow: true },
            { label: "Auth Level", value: "7 — ADMIN", glow: false },
            { label: "Location", value: "Malibu, CA", glow: false },
            { label: "Session", value: "AUTHENTICATED", glow: true },
          ].map((row) => (
            <div key={row.label} className="flex justify-between">
              <span
                className="text-[10px] tracking-wider uppercase"
                style={{ color: "oklch(0.60 0.04 210)" }}
              >
                {row.label}
              </span>
              <span
                className={`text-[10px] font-bold tracking-wider ${
                  row.glow ? "text-glow" : ""
                }`}
                style={{
                  color: row.glow
                    ? "oklch(0.84 0.15 205)"
                    : "oklch(0.80 0.10 205)",
                }}
              >
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ENVIRONMENTAL DATA */}
      <div
        className="panel-glass rounded p-3 grow"
        data-ocid="environmental.panel"
      >
        <div
          className="text-[10px] tracking-[0.3em] uppercase font-bold mb-2 pb-1"
          style={{
            color: "oklch(0.84 0.15 205)",
            borderBottom: "1px solid oklch(0.84 0.15 205 / 0.2)",
          }}
        >
          ◈ Environmental Data
        </div>
        <div className="space-y-1">
          {[
            { label: "Ext. Temp", value: "68°F / 20°C" },
            { label: "Humidity", value: "42%" },
            { label: "Pressure", value: "1013 hPa" },
            { label: "Wind", value: "12 mph WSW" },
            { label: "Visibility", value: "10+ miles" },
          ].map((row) => (
            <div key={row.label} className="flex justify-between">
              <span
                className="text-[10px] tracking-wider uppercase"
                style={{ color: "oklch(0.60 0.04 210)" }}
              >
                {row.label}
              </span>
              <span
                className="text-[10px] tracking-wider"
                style={{ color: "oklch(0.80 0.10 205)" }}
              >
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
