import { ReactNode, useState, useEffect, useRef } from "react";
import { Outlet } from "react-router";
import { motion } from "motion/react";
import { Volume2, VolumeX } from "lucide-react";

function FloatingParticle({
  delay,
  duration,
  top,
  left,
  size,
  color,
}: {
  delay: number;
  duration: number;
  top: string;
  left: string;
  size: number;
  color: string;
}) {
  return (
    <motion.div
      className="absolute rounded-full opacity-30"
      style={{ top, left, width: size, height: size, backgroundColor: color }}
      animate={{
        y: [0, -20, 0],
        x: [0, 10, 0],
        opacity: [0.2, 0.5, 0.2],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

export function Layout() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    // Attempt autoplay if possible
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.2;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Autoplay was prevented. User needs to interact first.
            setIsPlaying(false);
          });
      }
    }
  }, []);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#faf7f2] font-['Nunito',sans-serif] flex items-center justify-center p-4 selection:bg-[#f6d5c0] selection:text-[#5a4f48]">
      {/* Background Music */}
      <audio
        ref={audioRef}
        src="https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3"
        loop
        preload="auto"
      />

      {/* Audio Control Button */}
      <button
        onClick={toggleAudio}
        className="absolute top-6 right-6 z-50 p-3 bg-white/70 backdrop-blur-sm rounded-full shadow-md text-[#5a4f48] hover:bg-white/90 transition-colors border-2 border-white/50"
        aria-label={isPlaying ? "Mute music" : "Play music"}
      >
        {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>

      {/* Soft background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#fdfbf7] via-[#f7ebd8] to-[#f2dfcf] opacity-80" />
      
      {/* Floating background particles to give a dreamy vibe */}
      <FloatingParticle delay={0} duration={8} top="15%" left="10%" size={40} color="#ffb7b2" />
      <FloatingParticle delay={2} duration={10} top="25%" left="80%" size={60} color="#e2f0cb" />
      <FloatingParticle delay={4} duration={7} top="70%" left="15%" size={50} color="#b5ead7" />
      <FloatingParticle delay={1} duration={9} top="80%" left="85%" size={45} color="#ffdac1" />
      <FloatingParticle delay={3} duration={11} top="50%" left="50%" size={70} color="#c7ceea" />
      
      {/* Decorative sparkles */}
      <motion.div 
        className="absolute top-[10%] left-[20%] text-[#e8c39e] text-2xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        ✦
      </motion.div>
      <motion.div 
        className="absolute top-[75%] left-[70%] text-[#e8c39e] text-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 4, delay: 1, repeat: Infinity, ease: "easeInOut" }}
      >
        ✦
      </motion.div>

      {/* Main container */}
      <div className="relative z-10 w-full max-w-md bg-white/60 backdrop-blur-md shadow-[0_8px_32px_rgba(156,134,120,0.15)] rounded-[2.5rem] overflow-hidden border-4 border-white">
        <div className="flex flex-col min-h-[600px] h-[85vh] max-h-[800px]">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
