import { motion } from "motion/react";
import { Moon } from "lucide-react";

interface EveningReflectionProps {
  onSubmit: (feeling: "good" | "okay" | "tough") => void;
  onSkip: () => void;
}

export function EveningReflection({ onSubmit, onSkip }: EveningReflectionProps) {
  const feelings = [
    { id: "good", emoji: "😊", label: "Productive", color: "bg-green-500" },
    { id: "okay", emoji: "😐", label: "Okay", color: "bg-yellow-500" },
    { id: "tough", emoji: "😓", label: "Struggled", color: "bg-red-500" },
  ] as const;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-50 flex items-center justify-center p-6"
      onClick={onSkip}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-3xl p-8 max-w-md w-full border border-slate-700/50 shadow-2xl"
      >
        <div className="flex items-center justify-center mb-6">
          <div className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center">
            <Moon className="w-8 h-8 text-blue-400" />
          </div>
        </div>

        <h2 className="text-white text-center mb-2">End of Day Check-In</h2>
        <p className="text-slate-400 text-center mb-8 text-sm">
          How did today feel? Your feedback helps us adjust tomorrow's plan.
        </p>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {feelings.map((feeling) => (
            <motion.button
              key={feeling.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSubmit(feeling.id)}
              className="flex flex-col items-center gap-3 bg-slate-800/50 hover:bg-slate-700/50 rounded-2xl p-6 transition-all border border-slate-700 hover:border-slate-600"
            >
              <div className="text-4xl">{feeling.emoji}</div>
              <span className="text-slate-300 text-sm">{feeling.label}</span>
            </motion.button>
          ))}
        </div>

        <button
          onClick={onSkip}
          className="w-full text-slate-500 hover:text-slate-400 text-sm transition-colors"
        >
          Skip for now
        </button>
      </motion.div>
    </motion.div>
  );
}
