import { Upload, Sparkles } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

interface OnboardingScreenProps {
  onComplete: () => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setIsProcessing(true);

    setTimeout(() => {
      onComplete();
    }, 2000);
  };

  const handleFileSelect = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onComplete();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <Sparkles className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-white mb-3">Welcome to Deadline Pilot</h1>
        <p className="text-slate-400 max-w-sm">
          Upload your syllabus or project description and let AI break it down
          into manageable daily tasks
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-md"
      >
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-3xl p-12 text-center transition-all ${
            isDragging
              ? "border-blue-500 bg-blue-500/10"
              : "border-slate-600 bg-slate-800/50"
          }`}
        >
          {isProcessing ? (
            <div className="flex flex-col items-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full mb-4"
              />
              <p className="text-white">Processing your document...</p>
              <p className="text-slate-400 text-sm mt-2">
                Breaking down tasks with AI
              </p>
            </div>
          ) : (
            <>
              <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <p className="text-white mb-2">
                Drop your syllabus or project file here
              </p>
              <p className="text-slate-400 text-sm mb-6">
                Supports PDF, DOCX, or TXT
              </p>
              <button
                onClick={handleFileSelect}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl transition-all active:scale-95"
              >
                Or Select File
              </button>
            </>
          )}
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        onClick={onComplete}
        className="text-slate-500 mt-8 hover:text-slate-400 text-sm"
      >
        Skip for now
      </motion.button>
    </div>
  );
}
