import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ButtonWithIconProps {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "outline";
  className?: string;
  target?: string;
  rel?: string;
}

export default function ButtonWithIcon({
  label,
  href,
  onClick,
  variant = "solid",
  className,
  target,
  rel,
}: ButtonWithIconProps) {
  const base = cn(
    "relative font-mono text-[11px] tracking-widest uppercase rounded-full h-12 p-1 ps-6 pe-14 group transition-all duration-500 hover:ps-14 hover:pe-6 w-fit overflow-hidden cursor-pointer flex items-center",
    variant === "solid"
      ? "bg-[#f08c00] text-white hover:bg-[#d47a00]"
      : "border border-white/40 bg-transparent text-white hover:border-white/70",
    className,
  );

  const circle = cn(
    "absolute right-1 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 group-hover:right-[calc(100%-44px)] group-hover:rotate-45",
    "bg-white text-black",
  );

  const content = (
    <>
      <span className="relative z-10 transition-all duration-500">{label}</span>
      <div className={circle}>
        <ArrowUpRight size={16} />
      </div>
    </>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={base}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={base}>
      {content}
    </button>
  );
}
