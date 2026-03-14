import { motion } from "motion/react";
import mainCharImg from "../../assets/character.png";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

interface PixelCharacterProps {
  type?: "main" | "jojo" | "luna" | "milo" | "pixel";
  animate?: boolean;
  className?: string;
  size?: "small" | "large";
}

export function PixelCharacter({ type = "main", animate = true, className = "", size = "large" }: PixelCharacterProps) {
  // Use image for main character, simple abstract css elements for result characters for now (if we didn't find specific ones)
  // Or we could use the generic pixel styles. We got some cute illustration urls from Unsplash for dog/rabbit/cat
  const chars = {
    main: mainCharImg,
    jojo: "https://images.unsplash.com/photo-1758200378862-522b3b17bd64?auto=format&fit=crop&q=80&w=400", // pixel art cat
    luna: "https://images.unsplash.com/photo-1742849249299-28e2e3e32f05?auto=format&fit=crop&q=80&w=400", // owl illustration
    milo: "https://images.unsplash.com/photo-1769490314520-9adb1f4912a4?auto=format&fit=crop&q=80&w=400", // dog illustration
    pixel: "https://images.unsplash.com/photo-1747184046952-8890127c598a?auto=format&fit=crop&q=80&w=400", // rabbit illustration
  };

  const isMain = type === "main";
  const sizeClass = size === "large" ? "w-64 h-64" : "w-32 h-32";

  return (
    <motion.div
      className={`relative flex items-center justify-center drop-shadow-[0_12px_24px_rgba(150,130,120,0.3)] ${className}`}
      animate={animate ? {
        y: [0, -10, 0],
      } : {}}
      transition={animate ? {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      } : {}}
    >
      <div className={`relative ${sizeClass} z-10 rounded-3xl overflow-hidden ${isMain ? "" : "border-4 border-white shadow-xl"}`}>
         {isMain ? (
             <img 
               src={chars[type]} 
               alt={`${type} character`} 
               className="w-full h-full object-contain filter drop-shadow-md pixelated"
               style={{ imageRendering: "pixelated" }}
             />
         ) : (
            <div className="w-full h-full relative">
              <div className="absolute inset-0 bg-gradient-to-br from-white to-[#f0e6da] mix-blend-multiply opacity-50 z-10 rounded-2xl pointer-events-none" />
              <ImageWithFallback 
                src={chars[type]} 
                alt={`${type} character`} 
                className="w-full h-full object-cover rounded-2xl transform transition-transform hover:scale-110 duration-700"
              />
            </div>
         )}
      </div>
      
      {/* Soft shadow under character */}
      <div className="absolute -bottom-4 w-3/4 h-6 bg-black/10 rounded-[100%] blur-md -z-10" />
    </motion.div>
  );
}
