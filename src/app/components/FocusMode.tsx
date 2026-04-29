import { useState, useEffect } from "react";
import { X, Play, Pause, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FocusModeProps {
  task: {
    title: string;
    timeEstimate: string;
    instructions?: string;
  };
  onClose: () => void;
  onComplete: () => void;
}

export function FocusMode({ task, onClose, onComplete }: FocusModeProps) {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          setIsCompleted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = ((25 * 60 - timeLeft) / (25 * 60)) * 100;

  const handleComplete = () => {
    onComplete();
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-900 z-50 flex flex-col"
    >
      <div className="flex items-center justify-between p-6 border-b border-slate-700">
        <h2 className="text-white">Focus Mode</h2>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <h3 className="text-white mb-4">{task.title}</h3>
            <p className="text-slate-400 text-sm">
              {task.instructions ||
                "Stay focused on this task. Take breaks when needed."}
            </p>
          </div>

          <div className="relative w-64 h-64 mx-auto">
            <svg className="w-64 h-64 -rotate-90">
              <circle
                cx="128"
                cy="128"
                r="120"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-slate-700"
              />
              <motion.circle
                cx="128"
                cy="128"
                r="120"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                className="text-blue-500"
                initial={{ strokeDashoffset: 2 * Math.PI * 120 }}
                animate={{
                  strokeDashoffset:
                    2 * Math.PI * 120 - (progress / 100) * 2 * Math.PI * 120,
                }}
                style={{
                  strokeDasharray: 2 * Math.PI * 120,
                }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-white mb-2">
                {String(minutes).padStart(2, "0")}:
                {String(seconds).padStart(2, "0")}
              </div>
              <div className="text-slate-400 text-sm">
                {isCompleted ? "Time's up!" : "remaining"}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              {isRunning ? (
                <>
                  <Pause className="w-5 h-5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5" />
                  <span>Start Timer</span>
                </>
              )}
            </button>

            <button
              onClick={handleComplete}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <CheckCircle className="w-5 h-5" />
              <span>Mark Complete</span>
            </button>
          </div>

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 text-center">
            <p className="text-blue-400 text-sm">
              💡 Tip: Work in 25-minute focused sessions for maximum
              productivity
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
