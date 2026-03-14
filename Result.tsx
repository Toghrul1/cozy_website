import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { useQuiz } from "../context/QuizContext";
import { CozyButton, DialogueBox } from "../components/DialogueBox";
import { PixelCharacter } from "../components/PixelCharacter";

const characters = {
  jojo: {
    name: "JOJO",
    title: "Doğayı seven sakin bir kedi 🐱",
    description: "Sen Jojo gibisin. Doğayı seven, sakin ama güçlü bir ruhun var. Karmaşadan uzak durmayı ve huzuru tercih ediyorsun.",
    color: "#b5ead7",
    textColor: "#4fa384"
  },
  luna: {
    name: "LUNA",
    title: "Düşünceli ve bilge bir baykuş 🦉",
    description: "Sen Luna gibisin. Bilgiye aç, mantıklı ve derin düşünen birisin. Karmaşık durumları çözmekte üstüne yok.",
    color: "#c7ceea",
    textColor: "#5a68a5"
  },
  milo: {
    name: "MILO",
    title: "Sosyal ve oyuncu bir köpek 🐶",
    description: "Sen Milo gibisin. Enerjinle etrafını aydınlatıyorsun. Arkadaşlarınla vakit geçirmeyi ve yeni maceralara atılmayı çok seviyorsun.",
    color: "#ffdac1",
    textColor: "#d98d5b"
  },
  pixel: {
    name: "PIXEL",
    title: "Hayalperest bir tavşan 🐰",
    description: "Sen Pixel gibisin. Yaratıcı, yenilikçi ve sınırları zorlayan birisin. Kendi iç dünyan en büyük ilham kaynağın.",
    color: "#ffb7b2",
    textColor: "#d86b63"
  }
};

export function Result() {
  const { name, answers, reset } = useQuiz();
  const navigate = useNavigate();

  // Calculate result
  const tally: Record<string, number> = { jojo: 0, luna: 0, milo: 0, pixel: 0 };
  Object.values(answers).forEach((char) => {
    if (tally[char] !== undefined) tally[char]++;
  });

  const resultChar = (Object.keys(tally) as Array<keyof typeof characters>).reduce((a, b) =>
    tally[a] > tally[b] ? a : b
  );

  const character = characters[resultChar] || characters.jojo;

  const handleTryAgain = () => {
    reset();
    navigate("/");
  };

  const handleShare = () => {
    alert("Sonucunu paylaştın! (Simüle edildi)");
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-between h-full p-8 text-center flex-1 relative overflow-y-auto"
    >
      <div 
        className="absolute inset-0 opacity-20 z-0 pointer-events-none" 
        style={{ backgroundColor: character.color }} 
      />

      <div className="flex flex-col items-center space-y-6 flex-1 w-full justify-start z-10 pt-4 pb-12">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="text-center"
        >
          <h2 className="text-[#a69990] font-bold tracking-widest uppercase text-sm mb-2">Senin Karakterin</h2>
          <h1 className="text-4xl font-extrabold text-[#5e534d] drop-shadow-sm" style={{ color: character.textColor }}>
            {character.name}
          </h1>
        </motion.div>
        
        {/* Character container */}
        <motion.div 
          className="relative mt-4 mb-4"
          initial={{ scale: 0 }}
          animate={{ scale: 1, rotate: [0, 5, -5, 0] }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
        >
           <PixelCharacter type={resultChar} size="large" />
           
           {/* Confetti / Sparkles */}
           <motion.div className="absolute top-0 right-0 text-3xl" animate={{ y: [0,-20,0], opacity: [0,1,0] }} transition={{ duration: 2, repeat: Infinity }}>✨</motion.div>
           <motion.div className="absolute bottom-4 left-0 text-2xl" animate={{ y: [0,-15,0], opacity: [0,1,0] }} transition={{ duration: 1.5, delay: 0.5, repeat: Infinity }}>⭐</motion.div>
        </motion.div>

        {/* Personality Description */}
        <div className="w-full max-w-sm flex flex-col items-center relative z-20">
          <DialogueBox delay={0.4}>
            <div className="space-y-3">
               <p className="text-lg font-bold text-[#e76f51]">{character.title}</p>
               <p className="text-md leading-relaxed text-[#5e534d]">
                 {character.description.replace('Sen', `${name || 'Sen'}`)}
               </p>
            </div>
          </DialogueBox>

          <motion.div 
            className="w-full flex flex-col sm:flex-row gap-4 mt-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.4 }}
          >
            <CozyButton 
              onClick={handleTryAgain} 
              variant="secondary"
              className="w-full py-4 text-lg sm:flex-1"
            >
              Tekrar Çöz
            </CozyButton>

            <CozyButton 
              onClick={handleShare} 
              variant="primary"
              className="w-full py-4 text-lg sm:flex-1 bg-[#4a90e2] hover:bg-[#357abd] shadow-[0_4px_0_#2a6496] hover:shadow-[0_6px_0_#1e4d75] active:shadow-[0_0_0_#1e4d75]"
            >
              Paylaş
            </CozyButton>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
