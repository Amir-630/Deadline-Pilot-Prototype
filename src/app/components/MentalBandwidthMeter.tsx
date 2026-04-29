import { Brain, AlertTriangle } from "lucide-react";
import { motion } from "motion/react";

interface MentalBandwidthMeterProps {
  cognitiveLoad: number;
  onSuggestBreakdown?: () => void;
}

export function MentalBandwidthMeter({
  cognitiveLoad,
  onSuggestBreakdown,
}: MentalBandwidthMeterProps) {
  const getLoadColor = () => {
    if (cognitiveLoad <= 50) return "bg-green-500";
    if (cognitiveLoad <= 75) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getLoadText = () => {
    if (cognitiveLoad <= 50) return "Balanced";
    if (cognitiveLoad <= 75) return "Moderate";
    return "Overloaded";
  };

  const isOverloaded = cognitiveLoad > 75;

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-blue-400" />
          <span className="text-white text-sm">Mental Bandwidth</span>
        </div>
        <span
          className={`text-sm ${
            isOverloaded ? "text-red-400" : "text-slate-400"
          }`}
        >
          {getLoadText()}
        </span>
      </div>

      <div className="relative w-full bg-slate-700 rounded-full h-3 overflow-hidden mb-3">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${cognitiveLoad}%` }}
          className={`h-full ${getLoadColor()} transition-colors duration-300`}
        />
        {isOverloaded && (
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 bg-red-500/30"
          />
        )}
      </div>

      {isOverloaded && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 flex items-start gap-3"
        >
          <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-red-400 text-sm mb-2">
              You're trying to do too much today
            </p>
            <button
              onClick={onSuggestBreakdown}
              className="text-xs text-red-300 underline hover:text-red-200"
            >
              Break down tasks or move to tomorrow
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
