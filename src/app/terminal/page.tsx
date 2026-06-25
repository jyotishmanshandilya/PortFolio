import Terminal from "@/components/Terminal";
import BodyScrollLock from "@/components/BodyScrollLock";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "~/terminal — Jyotishman Shandilya",
  description: "Interactive resume terminal. Type 'help' to get started.",
};

export default function TerminalPage() {
  return (
    <>
      <BodyScrollLock />
      <div
        className="fixed inset-0 top-14 z-40 flex items-center justify-center p-6"
        style={{
          backgroundColor: "#000000",
          backgroundImage:
            "radial-gradient(ellipse 50% 42% at 50% 36%, #3b0764 0%, #1e0338 30%, #0a0010 60%, #000000 100%), radial-gradient(ellipse 90% 75% at 50% 36%, #0d0020 0%, #000000 70%)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "100% 100%, 100% 100%",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="w-[70%] h-[70%] border border-primary/20 rounded-xl overflow-hidden flex flex-col">
          <Terminal />
        </div>
      </div>
    </>
  );
}
