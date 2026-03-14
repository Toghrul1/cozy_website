import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { useQuiz } from "../context/QuizContext";
import { DialogueBox, CozyButton } from "../components/DialogueBox";
import { PixelCharacter } from "../components/PixelCharacter";

export function Greeting() {
  const { name } = useQuiz();
  const navigate = useNavigate();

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
             className="absolute top-0 -left-6 bg-white rounded-full p-3 text-3xl shadow-lg border-2 border-[#e8d5c4] z-20"
             animate={{ y: [0, -10, 0] }}
             transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
           >
             💖
           </motion.div>
        </div>

        {/* Dialogue and interaction */}
        <div className="w-full max-w-sm flex flex-col items-center gap-4 sm:gap-6 relative z-20">
          <DialogueBox>
            <div className="space-y-4">
               <p className="text-xl font-bold text-[#e76f51]">Tanıştığımıza memnun oldum {name} 😊</p>
               <p className="text-md leading-relaxed">Bu küçük web sitesi sana eğlenceli sorular sorarak kendini biraz daha keşfetmeni sağlayacak.</p>
               <p className="text-lg font-bold pt-4 border-t-2 border-[#e8d5c4]/50 text-[#5e534d]">Başlamaya hazır mısın?</p>
            </div>
          </DialogueBox>

          <motion.div 
            className="w-full flex justify-center pb-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.4 }}
          >
            <CozyButton 
              onClick={() => navigate("/quiz")}
              className="w-full px-12 py-4 sm:py-5 text-xl"
            >
              Evet, Başlayalım
            </CozyButton>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
