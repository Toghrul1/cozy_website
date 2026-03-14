import { motion } from "motion/react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useQuiz } from "../context/QuizContext";
import { DialogueBox, CozyButton } from "../components/DialogueBox";
import { PixelCharacter } from "../components/PixelCharacter";

export function Home() {
  const [localName, setLocalName] = useState("");
  const { setName } = useQuiz();
  const navigate = useNavigate();

  const handleContinue = () => {
    if (localName.trim()) {
      setName(localName.trim());
      navigate("/greeting");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center h-full px-6 pt-6 pb-8 sm:px-8 sm:pt-8 sm:pb-10 text-center flex-1 overflow-y-auto"
    >
      <div className="flex flex-col items-center gap-5 sm:gap-7 w-full justify-start py-2 sm:py-3">
        
        {/* Character container */}
        <div className="relative mt-2 sm:mt-6">
           <PixelCharacter type="main" size="large" />
           <motion.div 
             className="absolute top-4 -right-4 bg-white rounded-full p-2 text-2xl shadow-lg border-2 border-[#e8d5c4]"
             animate={{ rotate: [0, 15, -10, 0], scale: [1, 1.1, 1] }}
             transition={{ duration: 2, repeat: Infinity }}
           >
             ✨
           </motion.div>
        </div>

        {/* Dialogue and interaction */}
        <div className="w-full max-w-sm flex flex-col items-center gap-4 sm:gap-6 relative z-20">
          <DialogueBox>
            <div className="space-y-2">
               <p className="text-xl font-bold text-[#e76f51]">Merhaba 👋</p>
               <p className="text-md">Ben bu küçük psikolojik yolculuğun rehberiyim. Seninle biraz sohbet etmek istiyorum.</p>
               <p className="text-md font-bold mt-2">İsmin nedir?</p>
            </div>
          </DialogueBox>

          <motion.div 
            className="w-full flex flex-col gap-4 bg-white/50 backdrop-blur-sm p-4 rounded-3xl shadow-inner border-2 border-white/80"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            <input
              type="text"
              value={localName}
              onChange={(e) => setLocalName(e.target.value)}
              placeholder="İsmini buraya yaz..."
              className="w-full px-6 py-4 bg-white border-2 border-[#e8d5c4] rounded-[16px] text-[#5e534d] font-bold text-lg placeholder:text-[#c4b4a9] focus:outline-none focus:border-[#f4a261] focus:ring-4 focus:ring-[#f4a261]/20 transition-all shadow-sm text-center"
              onKeyDown={(e) => {
                if (e.key === "Enter") handleContinue();
              }}
            />
            
            <CozyButton 
              onClick={handleContinue} 
              disabled={!localName.trim()}
              className="w-full"
            >
              Devam Et
            </CozyButton>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
