import { createContext, useContext, useState, ReactNode } from "react";

type QuizState = {
  name: string;
  setName: (name: string) => void;
  answers: Record<string, string>;
  setAnswer: (questionId: string, answer: string) => void;
  reset: () => void;
};

const QuizContext = createContext<QuizState | undefined>(undefined);

export function QuizProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const setAnswer = (questionId: string, answer: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const reset = () => {
    setName("");
    setAnswers({});
  };

  return (
    <QuizContext.Provider value={{ name, setName, answers, setAnswer, reset }}>
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (context === undefined) {
    throw new Error("useQuiz must be used within a QuizProvider");
  }
  return context;
}
