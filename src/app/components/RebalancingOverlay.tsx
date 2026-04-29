import { motion } from "motion/react";
import { Calendar, Shuffle } from "lucide-react";

interface RebalancingOverlayProps {
  missedTask: string;
  onComplete: () => void;
}

export function RebalancingOverlay({
  missedTask,
  onComplete,
}: RebalancingOverlayProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-900/90 backdrop-blur-md z-50 flex items-center justify-center p-6"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 max-w-md w-full border border-slate-700/50 shadow-2xl"
      >
        <div className="flex items-center justify-center mb-6">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 bg-blue-600/20 rounded-full flex items-center justify-center"
          >
            <Shuffle className="w-8 h-8 text-blue-400" />
          </motion.div>
        </div>

        <h2 className="text-white text-center mb-3">Re-balancing Your Schedule...</h2>
        <p className="text-slate-400 text-center mb-8 text-sm">
          We noticed "{missedTask}" wasn't completed. Adjusting your upcoming
          tasks to prevent pile-up.
        </p>

        <div className="space-y-3 mb-6">
          {[
            { day: "Tomorrow", tasks: 2, color: "bg-green-500" },
            { day: "Wednesday", tasks: 2, color: "bg-yellow-500" },
            { day: "Thursday", tasks: 1, color: "bg-blue-500" },
          ].map((item, index) => (
            <motion.div
              key={item.day}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-slate-800/50 rounded-xl p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-slate-400" />
                <span className="text-white">{item.day}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 ${item.color} rounded-full`} />
                <span className="text-slate-400 text-sm">{item.tasks} tasks</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          onClick={onComplete}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl transition-all active:scale-95"
        >
          View New Schedule
        </motion.button>

        <p className="text-center text-slate-500 text-xs mt-4">
          No stress – you've got this! 💪
        </p>
      </motion.div>
    </motion.div>
  );
}
