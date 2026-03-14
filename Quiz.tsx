import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useQuiz } from "../context/QuizContext";
import { PixelCharacter } from "../components/PixelCharacter";

const questions = [
  {
    id: "q1",
    text: "Boş zamanında en çok ne yapmayı seversin?",
    options: [
      { id: "A", text: "Doğada yürümek", character: "jojo", icon: "🍃" },
      { id: "B", text: "Evde kitap okumak", character: "luna", icon: "📖" },
      { id: "C", text: "Arkadaşlarla vakit geçirmek", character: "milo", icon: "🎉" },
      { id: "D", text: "Video oyunları oynamak", character: "pixel", icon: "🎮" },
    ],
  },
  {
    id: "q2",
    text: "Karşılaştığın bir zorluk karşısında nasıl tepki verirsin?",
    options: [
      { id: "A", text: "Sakin kalıp sessizce bir çıkış yolu ararım", character: "jojo", icon: "🧘" },
      { id: "B", text: "Derinlemesine düşünüp mantıklı bir plan yaparım", character: "luna", icon: "🧠" },
      { id: "C", text: "Hemen çevremdekilerden yardım isterim", character: "milo", icon: "🤝" },
      { id: "D", text: "Hayal gücümü kullanıp yaratıcı bir çözüm bulurum", character: "pixel", icon: "✨" },
    ],
  },
  {
    id: "q3",
    text: "Eğer bir renk olsaydın, hangisi olurdun?",
    options: [
      { id: "A", text: "Huzur veren bir yeşil", character: "jojo", icon: "💚" },
      { id: "B", text: "Derin bir gece mavisi", character: "luna", icon: "💙" },
      { id: "C", text: "Enerjik bir sarı", character: "milo", icon: "💛" },
      { id: "D", text: "Büyülü bir mor", character: "pixel", icon: "💜" },
    ],
  },
  {
    id: "q4",
    text: "İdeal tatilin nasıl olurdu?",
    options: [
      { id: "A", text: "Sessiz bir orman kulübesinde", character: "jojo", icon: "🌲" },
      { id: "B", text: "Tarihi kütüphanelerle dolu bir şehirde", character: "luna", icon: "🏛️" },
      { id: "C", text: "Bol eğlenceli ve kalabalık bir festivalde", character: "milo", icon: "🎪" },
      { id: "D", text: "Fantastik temalı bir eğlence parkında", character: "pixel", icon: "🎢" },
    ],
  },
];

export function Quiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const { setAnswer } = useQuiz();
  const navigate = useNavigate();

  const handleSelect = (optionId: string, character: string) => {
    setSelectedOption(optionId);
    
    // Slight delay for selection animation
    setTimeout(() => {
      setAnswer(questions[currentIndex].id, character);
      
      if (currentIndex < questions.length - 1) {
        setCurrentIndex((prev) => prev + 1);
        setSelectedOption(null);
      } else {
        navigate("/result");
      }
    }, 600);
  };

  const currentQ = questions[currentIndex];
  const progressPercentage = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="flex flex-col h-full bg-[#fdfbf7] p-5 sm:p-6 relative flex-1 overflow-y-auto">
      {/* Top Header & Progress */}
      <div className="w-full mb-6 z-20">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[#a69990] font-bold text-sm tracking-widest uppercase">
            Soru {currentIndex + 1} / {questions.length}
          </span>
          <span className="text-[#f4a261] font-bold text-sm">
            {Math.round(progressPercentage)}%
          </span>
        </div>
        <div className="w-full bg-[#e8d5c4]/30 h-4 rounded-full overflow-hidden p-[2px]">
          <motion.div 
            className="bg-[#f4a261] h-full rounded-full shadow-inner"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col flex-1 mt-2 sm:mt-4 relative z-20 min-h-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-start min-h-full pt-2 sm:pt-6 pb-6"
          >
            {/* Guide character reaction */}
            <div className="absolute -top-12 -left-4 w-24 h-24 sm:w-32 sm:h-32 opacity-80 mix-blend-multiply z-0 drop-shadow-sm">
                <PixelCharacter type="main" size="small" animate={false} />
            </div>

            {/* Question Card */}
            <div className="bg-white/90 backdrop-blur-md rounded-[32px] p-6 sm:p-8 pb-8 sm:pb-10 shadow-[0_16px_40px_rgba(200,180,165,0.25)] border-4 border-white w-full max-w-md relative z-10 mb-5 sm:mb-7 mt-10 sm:mt-12">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#e2f0cb] text-[#5e534d] font-bold py-2 px-6 rounded-full border-2 border-white shadow-sm whitespace-nowrap">
                Hmm, düşünelim... 🤔
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#5e534d] text-center leading-snug mt-4">
                {currentQ.text}
              </h2>
            </div>

            {/* Options */}
            <div className="w-full flex flex-col gap-4 max-w-md px-2 pb-2 z-10">
              {currentQ.options.map((opt, i) => {
                const isSelected = selectedOption === opt.id;
                
                return (
                  <motion.button
                    key={opt.id}
                    onClick={() => handleSelect(opt.id, opt.character)}
                    disabled={selectedOption !== null}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.3 }}
                    className={`
                      relative w-full p-4 flex items-center gap-4 text-left rounded-[20px] transition-all duration-300
                      ${isSelected 
                        ? "bg-[#f4a261] text-white shadow-[0_0_0_4px_rgba(244,162,97,0.3)] scale-[1.02]" 
                        : "bg-white text-[#5e534d] hover:bg-[#fff9f2] hover:shadow-[0_8px_20px_rgba(200,180,165,0.2)] hover:-translate-y-1 border-2 border-transparent hover:border-[#e8d5c4]"
                      }
                      ${selectedOption !== null && !isSelected ? "opacity-50 scale-95" : ""}
                    `}
                  >
                    <div className={`
                      w-12 h-12 flex items-center justify-center rounded-[14px] text-2xl shrink-0
                      ${isSelected ? "bg-white/20 text-white" : "bg-[#fdfbf7] shadow-sm text-gray-700"}
                    `}>
                      {opt.icon}
                    </div>
                    <span className="font-bold text-lg flex-1 leading-tight">{opt.text}</span>
                    
                    {isSelected && (
                      <motion.div 
                        initial={{ scale: 0 }} 
                        animate={{ scale: 1 }} 
                        className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[#f4a261] font-bold"
                      >
                        ✓
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
