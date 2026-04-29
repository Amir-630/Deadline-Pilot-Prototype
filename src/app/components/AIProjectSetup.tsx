import { useState } from "react";
import { Upload, Sparkles, CheckCircle2, Clock, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Milestone {
  id: string;
  title: string;
  timeEstimate: string;
  deadline: string;
  subtasks: string[];
}

interface AIProjectSetupProps {
  onComplete: (milestones: Milestone[]) => void;
  onCancel: () => void;
}

export function AIProjectSetup({ onComplete, onCancel }: AIProjectSetupProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [decomposedMilestones, setDecomposedMilestones] = useState<Milestone[]>([]);
  const [currentPhase, setCurrentPhase] = useState<"upload" | "processing" | "review">("upload");

  const mockMilestones: Milestone[] = [
    {
      id: "1",
      title: "Research & Literature Review",
      timeEstimate: "4 hours",
      deadline: "May 1, 2026",
      subtasks: [
        "Find 5 relevant papers on circuit design",
        "Read and summarize key findings",
        "Create bibliography",
      ],
    },
    {
      id: "2",
      title: "Circuit Design & Simulation",
      timeEstimate: "6 hours",
      deadline: "May 5, 2026",
      subtasks: [
        "Design initial schematic in KiCAD",
        "Run SPICE simulation",
        "Optimize component values",
        "Document design decisions",
      ],
    },
    {
      id: "3",
      title: "Prototype Assembly",
      timeEstimate: "3 hours",
      deadline: "May 8, 2026",
      subtasks: [
        "Order components",
        "Solder prototype on breadboard",
        "Test basic functionality",
      ],
    },
    {
      id: "4",
      title: "Testing & Data Collection",
      timeEstimate: "5 hours",
      deadline: "May 12, 2026",
      subtasks: [
        "Design test procedures",
        "Collect performance data",
        "Record measurements and observations",
        "Create graphs and charts",
      ],
    },
    {
      id: "5",
      title: "Final Report & Presentation",
      timeEstimate: "7 hours",
      deadline: "May 15, 2026",
      subtasks: [
        "Write methodology section",
        "Write results section",
        "Create conclusion",
        "Design presentation slides",
        "Practice presentation",
      ],
    },
  ];

  const handleFileUpload = () => {
    setIsProcessing(true);
    setCurrentPhase("processing");
    setDecomposedMilestones([]);

    let milestoneIndex = 0;
    const interval = setInterval(() => {
      if (milestoneIndex < mockMilestones.length) {
        const milestone = mockMilestones[milestoneIndex];
        if (milestone) {
          setDecomposedMilestones((prev) => [...prev, milestone]);
        }
        milestoneIndex++;
      } else {
        clearInterval(interval);
        setIsProcessing(false);
        setCurrentPhase("review");
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <button
            onClick={onCancel}
            className="text-slate-400 hover:text-white text-sm mb-4"
          >
            ← Back
          </button>
          <h1 className="text-white mb-2">AI Project Setup</h1>
          <p className="text-slate-400">
            Upload your project description and let AI break it down
          </p>
        </div>

        {currentPhase === "upload" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-3xl p-12 border-2 border-dashed border-slate-600 text-center"
          >
            <Upload className="w-16 h-16 text-slate-400 mx-auto mb-6" />
            <h3 className="text-white mb-3">Upload Project Description</h3>
            <p className="text-slate-400 text-sm mb-8">
              PDF, DOCX, or TXT • Max 10MB
            </p>
            <button
              onClick={handleFileUpload}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl transition-all active:scale-95"
            >
              Select File
            </button>
          </motion.div>
        )}

        {currentPhase === "processing" && (
          <div className="space-y-6">
            <div className="bg-blue-600/20 border border-blue-500/30 rounded-2xl p-6 flex items-center gap-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="w-8 h-8 text-blue-400" />
              </motion.div>
              <div>
                <h3 className="text-white mb-1">AI is analyzing your project...</h3>
                <p className="text-blue-400 text-sm">
                  Extracting milestones and estimating time based on your history
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <AnimatePresence>
                {decomposedMilestones.filter(m => m).map((milestone, index) => (
                  <motion.div
                    key={milestone.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-slate-800/50 rounded-2xl p-5 border border-green-500/30"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-1" />
                      <div className="flex-1">
                        <h4 className="text-white mb-2">{milestone.title}</h4>
                        <div className="flex items-center gap-4 text-sm text-slate-400">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{milestone.timeEstimate}</span>
                          </div>
                          <span>•</span>
                          <span>Due {milestone.deadline}</span>
                        </div>
                        <div className="mt-3 space-y-1">
                          {milestone.subtasks.map((subtask, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-xs text-slate-500">
                              <div className="w-1 h-1 bg-slate-600 rounded-full" />
                              <span>{subtask}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

        {currentPhase === "review" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="bg-green-600/20 border border-green-500/30 rounded-2xl p-6 text-center">
              <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-3" />
              <h3 className="text-white mb-2">Project Breakdown Complete!</h3>
              <p className="text-green-400 text-sm">
                Found {decomposedMilestones.filter(m => m).length} milestones with{" "}
                {decomposedMilestones.filter(m => m).reduce((acc, m) => acc + (m.subtasks?.length || 0), 0)} subtasks
              </p>
            </div>

            <div className="space-y-3">
              {decomposedMilestones.filter(m => m).map((milestone) => (
                <div
                  key={milestone.id}
                  className="bg-slate-800/50 rounded-2xl p-5 hover:bg-slate-800/70 transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="text-white mb-2">{milestone.title}</h4>
                      <div className="flex items-center gap-4 text-sm text-slate-400">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{milestone.timeEstimate}</span>
                        </div>
                        <span>Due {milestone.deadline}</span>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-500" />
                  </div>
                  <div className="text-xs text-slate-500">
                    {milestone.subtasks.length} subtasks
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => onComplete(decomposedMilestones)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl transition-all active:scale-95"
            >
              Add to My Projects
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
