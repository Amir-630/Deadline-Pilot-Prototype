import { Clock, Play } from "lucide-react";
import { motion } from "motion/react";

interface DailyTaskCardProps {
  title: string;
  timeEstimate: string;
  urgency: "immediate" | "upcoming" | "on-track";
  onStart: () => void;
  completed: boolean;
}

const urgencyConfig = {
  immediate: {
    border: "border-l-4 border-l-red-500",
    bg: "bg-red-500/10",
    badge: "bg-red-500",
    text: "Urgent",
  },
  upcoming: {
    border: "border-l-4 border-l-yellow-500",
    bg: "bg-yellow-500/10",
    badge: "bg-yellow-500",
    text: "Soon",
  },
  "on-track": {
    border: "border-l-4 border-l-green-500",
    bg: "bg-green-500/10",
    badge: "bg-green-500",
    text: "On Track",
  },
};

export function DailyTaskCard({
  title,
  timeEstimate,
  urgency,
  onStart,
  completed,
}: DailyTaskCardProps) {
  const config = urgencyConfig[urgency];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100, rotate: -5 }}
      drag={completed ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.2}
      onDragEnd={(e, info) => {
        if (completed && Math.abs(info.offset.x) > 150) {
          onStart();
        }
      }}
      className={`${config.border} ${config.bg} bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 relative overflow-hidden ${
        completed ? "cursor-grab active:cursor-grabbing" : ""
      }`}
    >
      {completed && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute inset-0 bg-green-500/20 backdrop-blur-sm flex items-center justify-center z-10"
        >
          <div className="w-24 h-24 rounded-full bg-green-500/30 flex items-center justify-center">
            <svg
              className="w-12 h-12 text-green-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </motion.div>
      )}

      <div className="flex items-start justify-between mb-4">
        <h3 className="text-white pr-4 flex-1">{title}</h3>
        <span
          className={`${config.badge} text-white px-3 py-1 rounded-full text-xs shrink-0`}
        >
          {config.text}
        </span>
      </div>

      <div className="flex items-center gap-2 text-slate-400 mb-6">
        <Clock className="w-4 h-4" />
        <span className="text-sm">{timeEstimate}</span>
      </div>

      <button
        onClick={onStart}
        disabled={completed}
        className={`w-full ${
          completed ? "bg-slate-700" : "bg-blue-600 hover:bg-blue-700"
        } text-white py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50`}
      >
        <Play className="w-5 h-5" />
        <span>{completed ? "Completed" : "Start Now"}</span>
      </button>
    </motion.div>
  );
}
