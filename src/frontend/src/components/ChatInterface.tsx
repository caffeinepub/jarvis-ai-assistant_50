import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useAppendChat, useCreateChat } from "../hooks/useQueries";

interface Message {
  id: string;
  text: string;
  fromUser: boolean;
  time: string;
}

interface ChatInterfaceProps {
  speak: (text: string) => void;
}

const RESPONSES: Record<string, string> = {
  hello: "Good day. All systems nominal. How may I assist you, Mr. Stark?",
  hi: "Good day. All systems nominal. How may I assist you, Mr. Stark?",
  hey: "Good day. All systems nominal. How may I assist you, Mr. Stark?",
  status:
    "All systems operational. Arc reactor at 97.3% capacity. No anomalies detected.",
  power:
    "Power levels: Arc Reactor output 3.0 GJ/s. Suit power systems: fully online. Reserve cells charged.",
  suit: "Mark L armor is standing by. Nano-particle deployment: ready. All 532 nano-cells charged.",
  armor:
    "Mark L armor is standing by. Nano-particle deployment: ready. All 532 nano-cells charged.",
  threat:
    "Long-range scan complete. No immediate threats detected within 400 mile radius.",
  scan: "Initiating full spectrum scan... Complete. Environment secure. No anomalies found.",
  help: "Available commands: STATUS · POWER · SUIT · THREAT · SCAN · SYSTEM · LOCATION · TIME",
  system:
    "All subsystems online. CPU 47% · Memory 52% · Thermal nominal · Network secure.",
  location:
    "Current location: Malibu, CA. Coordinates: 34.0195° N, 118.4912° W.",
  time: `Current time: ${new Date().toLocaleTimeString()} EST. Date: ${new Date().toLocaleDateString()}.`,
};

function getResponse(input: string): string {
  const lower = input.trim().toLowerCase();
  for (const [key, val] of Object.entries(RESPONSES)) {
    if (lower.includes(key)) return val;
  }
  return "Processing your request... Command acknowledged, Mr. Stark.";
}

function formatTime() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function ChatInterface({ speak }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init-1",
      text: "J.A.R.V.I.S. v7.3.1 initialized. Welcome back, Mr. Stark.",
      fromUser: false,
      time: formatTime(),
    },
    {
      id: "init-2",
      text: "Type HELP for available commands.",
      fromUser: false,
      time: formatTime(),
    },
  ]);
  const [input, setInput] = useState("");
  const [chatId, setChatId] = useState<bigint | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const createChat = useCreateChat();
  const appendChat = useAppendChat();

  // biome-ignore lint/correctness/useExhaustiveDependencies: run once on mount
  useEffect(() => {
    createChat.mutate("Tony Stark", {
      onSuccess: (id) => setChatId(id),
    });
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on message change
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      text,
      fromUser: true,
      time: formatTime(),
    };
    const jarvisResp = getResponse(text);
    const jarvisMsg: Message = {
      id: `jarvis-${Date.now()}`,
      text: jarvisResp,
      fromUser: false,
      time: formatTime(),
    };

    setMessages((prev) => [...prev, userMsg, jarvisMsg]);
    setInput("");
    speak(jarvisResp);

    if (chatId !== null) {
      appendChat.mutate({ chatId, fromUser: true, message: text });
      appendChat.mutate({ chatId, fromUser: false, message: jarvisResp });
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div
        className="flex-1 overflow-y-auto pr-1 space-y-2 mb-2"
        style={{ minHeight: 0 }}
      >
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              data-ocid={`chat.item.${i + 1}`}
              className={`text-[10px] leading-relaxed ${
                msg.fromUser ? "text-right" : "text-left"
              }`}
            >
              <span
                className="text-[8px] tracking-widest"
                style={{ color: "oklch(0.50 0.05 210)" }}
              >
                {msg.fromUser ? "STARK" : "J.A.R.V.I.S."} · {msg.time}
              </span>
              <div
                className="mt-0.5"
                style={{
                  color: msg.fromUser
                    ? "oklch(0.95 0.03 205)"
                    : "oklch(0.84 0.15 205)",
                  textShadow: msg.fromUser
                    ? "none"
                    : "0 0 8px oklch(0.84 0.15 205 / 0.5)",
                }}
              >
                {msg.fromUser ? "" : "> "}
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={endRef} />
      </div>

      {/* Input */}
      <div
        className="flex items-center gap-2 p-2 rounded"
        style={{
          border: "1px solid oklch(0.84 0.15 205 / 0.4)",
          background: "oklch(0.10 0.02 215)",
        }}
      >
        <span className="text-[10px]" style={{ color: "oklch(0.84 0.15 205)" }}>
          ▶
        </span>
        <input
          data-ocid="chat.input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Enter command..."
          className="flex-1 bg-transparent text-[11px] outline-none tracking-wider"
          style={{ color: "oklch(0.95 0.03 205)" }}
        />
        <button
          data-ocid="chat.submit_button"
          type="button"
          onClick={sendMessage}
          className="text-[9px] tracking-widest uppercase px-2 py-1 rounded"
          style={{
            color: "oklch(0.09 0.025 225)",
            background: "oklch(0.84 0.15 205)",
          }}
        >
          SEND
        </button>
      </div>
    </div>
  );
}
