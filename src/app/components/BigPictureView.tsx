import { motion } from "motion/react";
import { CheckCircle, Circle, Clock } from "lucide-react";

interface Milestone {
  id: string;
  title: string;
  completed: boolean;
  date: string;
}

const mockMilestones: Milestone[] = [
  { id: "1", title: "Research Complete", completed: true, date: "May 1" },
  { id: "2", title: "Design Finalized", completed: true, date: "May 5" },
  { id: "3", title: "Prototype Built", completed: true, date: "May 8" },
  { id: "4", title: "Testing Done", completed: false, date: "May 12" },
  { id: "5", title: "Final Report", completed: false, date: "May 15" },
];

export function BigPictureView() {
  const totalMilestones = mockMilestones.length;
  const completedMilestones = mockMilestones.filter((m) => m.completed).length;
  const progressPercentage = Math.round(
    (completedMilestones / totalMilestones) * 100
  );

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-8 text-center">
        <div className="text-white/80 text-sm mb-2">Overall Progress</div>
        <div className="text-white mb-6">
          <span className="text-6xl">{progressPercentage}</span>
          <span className="text-2xl">%</span>
        </div>
        <div className="flex items-center justify-center gap-4 text-blue-100 text-sm">
          <div className="flex items-center gap-1">
            <CheckCircle className="w-4 h-4" />
            <span>{completedMilestones} completed</span>
          </div>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{totalMilestones - completedMilestones} remaining</span>
          </div>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6">
        <h3 className="text-white mb-6">Milestone Timeline</h3>
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-700" />
          <motion.div
            className="absolute left-6 top-0 w-0.5 bg-blue-500"
            initial={{ height: 0 }}
            animate={{
              height: `${(completedMilestones / totalMilestones) * 100}%`,
            }}
            transition={{ duration: 1, ease: "easeOut" }}
          />

          <div className="space-y-6">
            {mockMilestones.map((milestone, index) => (
              <motion.div
                key={milestone.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative flex items-start gap-4"
              >
                <div
                  className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center ${
                    milestone.completed
                      ? "bg-blue-600"
                      : "bg-slate-700 border-2 border-slate-600"
                  }`}
                >
                  {milestone.completed ? (
                    <CheckCircle className="w-6 h-6 text-white" />
                  ) : (
                    <Circle className="w-6 h-6 text-slate-400" />
                  )}
                </div>

                <div className="flex-1 bg-slate-800/70 rounded-xl p-4">
                  <div className="flex items-start justify-between mb-1">
                    <h4
                      className={`${
                        milestone.completed ? "text-white" : "text-slate-400"
                      }`}
                    >
                      {milestone.title}
                    </h4>
                    <span className="text-slate-500 text-sm shrink-0 ml-2">
                      {milestone.date}
                    </span>
                  </div>
                  {milestone.completed && (
                    <div className="flex items-center gap-2 text-green-400 text-xs">
                      <CheckCircle className="w-3 h-3" />
                      <span>Completed</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6">
        <h3 className="text-white mb-4">Impact Breakdown</h3>
        <div className="space-y-4">
          {[
            {
              label: "Daily tasks completed this week",
              value: 12,
              max: 15,
              color: "bg-green-500",
            },
            {
              label: "Hours focused",
              value: 18,
              max: 25,
              color: "bg-blue-500",
            },
            {
              label: "Subtasks finished",
              value: 24,
              max: 30,
              color: "bg-yellow-500",
            },
          ].map((stat, index) => (
            <div key={index}>
              <div className="flex items-center justify-between mb-2 text-sm">
                <span className="text-slate-400">{stat.label}</span>
                <span className="text-white">
                  {stat.value}/{stat.max}
                </span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(stat.value / stat.max) * 100}%` }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className={`${stat.color} h-full rounded-full`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
