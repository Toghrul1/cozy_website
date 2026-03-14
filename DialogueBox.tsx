import { motion } from "motion/react";
import { ReactNode } from "react";

interface DialogueBoxProps {
  children: ReactNode;
  delay?: number;
}

export function DialogueBox({ children, delay = 0 }: DialogueBoxProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className="relative w-full"
    >
      <div className="bg-[#fff9f2] rounded-[24px] p-6 shadow-[0_4px_16px_rgba(200,180,165,0.2)] border-2 border-[#e8d5c4] text-[#5e534d] text-lg font-semibold leading-relaxed relative">
        {children}
        
        {/* Chat bubble tail pointer */}
        <div className="absolute -bottom-[14px] left-[50%] -translate-x-1/2 w-0 h-0 border-l-[14px] border-l-transparent border-t-[14px] border-t-[#fff9f2] border-r-[14px] border-r-transparent filter drop-shadow-[0_4px_4px_rgba(200,180,165,0.2)]" />
        {/* Tail outline overlay to hide border gap */}
        <div className="absolute -bottom-[16px] left-[50%] -translate-x-1/2 w-0 h-0 border-l-[16px] border-l-transparent border-t-[16px] border-t-[#e8d5c4] border-r-[16px] border-r-transparent -z-10" />
      </div>
    </motion.div>
  );
}

export function CozyButton({
  children,
  onClick,
  disabled,
  className = "",
  variant = "primary"
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  variant?: "primary" | "secondary" | "outline"
}) {
  const baseClasses = "relative overflow-hidden group font-bold text-lg rounded-[20px] px-8 py-4 transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-[#f4a261] text-white shadow-[0_4px_0_#e76f51] hover:bg-[#e76f51] hover:shadow-[0_6px_0_#d1593e,-0px_-4px_12px_rgba(231,111,81,0.2)] active:shadow-[0_0px_0_#d1593e] active:translate-y-[4px]",
    secondary: "bg-[#e2f0cb] text-[#5e534d] shadow-[0_4px_0_#b5ead7] hover:bg-[#d4ebae] hover:shadow-[0_6px_0_#a3deb8] active:shadow-[0_0px_0_#a3deb8] active:translate-y-[4px]",
    outline: "bg-white border-2 border-[#e8d5c4] text-[#5e534d] shadow-[0_4px_0_#e8d5c4] hover:bg-[#fff9f2] hover:shadow-[0_6px_0_#d8c1ac] active:shadow-[0_0px_0_#d8c1ac] active:translate-y-[4px]"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${className}`}
    >
      <div className="absolute inset-0 bg-white/20 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-500 ease-in-out pointer-events-none" />
      <span className="relative z-10 block">{children}</span>
    </button>
  );
}
