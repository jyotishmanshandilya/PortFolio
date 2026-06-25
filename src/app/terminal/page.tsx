import Terminal from "@/components/Terminal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "~/terminal — Jyotishman Shandilya",
  description: "Interactive resume terminal. Type 'help' to get started.",
};

export default function TerminalPage() {
  return (
    <div className="flex items-center justify-center p-6" style={{ minHeight: "calc(100vh - 3.5rem)" }}>
      <div className="w-full max-w-5xl h-[75vh] border border-white/10 rounded-xl overflow-hidden flex flex-col">
        <Terminal />
      </div>
    </div>
  );
}
