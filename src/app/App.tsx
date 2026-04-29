import { useState, useEffect } from "react";
import { DailyTaskCard } from "./components/DailyTaskCard";
import { ProgressCircle } from "./components/ProgressCircle";
import { PeerFeed } from "./components/PeerFeed";
import { BottomNavigation } from "./components/BottomNavigation";
import { OnboardingScreen } from "./components/OnboardingScreen";
import { ProjectsView } from "./components/ProjectsView";
import { BigPictureView } from "./components/BigPictureView";
import { MentalBandwidthMeter } from "./components/MentalBandwidthMeter";
import { FocusMode } from "./components/FocusMode";
import { BuddySidebar } from "./components/BuddySidebar";
import { EveningReflection } from "./components/EveningReflection";
import { AIProjectSetup } from "./components/AIProjectSetup";
import { RebalancingOverlay } from "./components/RebalancingOverlay";
import { Flame, Settings as SettingsIcon, Plus, TrendingUp } from "lucide-react";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "motion/react";

interface Task {
  id: string;
  title: string;
  timeEstimate: string;
  urgency: "immediate" | "upcoming" | "on-track";
  completed: boolean;
}

export default function App() {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [activeTab, setActiveTab] = useState("today");
  const [streak, setStreak] = useState(5);
  const [weekProgress, setWeekProgress] = useState(68);
  const [showFocusMode, setShowFocusMode] = useState(false);
  const [focusTask, setFocusTask] = useState<Task | null>(null);
  const [showReflection, setShowReflection] = useState(false);
  const [showProjectSetup, setShowProjectSetup] = useState(false);
  const [showRebalancing, setShowRebalancing] = useState(false);
  const [missedTaskTitle, setMissedTaskTitle] = useState("");
  const [projectView, setProjectView] = useState<"list" | "bigpicture">("list");

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      title: "Draft Lab Report Methodology",
      timeEstimate: "45 min",
      urgency: "immediate",
      completed: false,
    },
    {
      id: "2",
      title: "Review Circuit Analysis Notes",
      timeEstimate: "30 min",
      urgency: "upcoming",
      completed: false,
    },
    {
      id: "3",
      title: "Outline Data Structures Presentation",
      timeEstimate: "25 min",
      urgency: "on-track",
      completed: false,
    },
  ]);

  const handleStartTask = (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (task) {
      setFocusTask(task);
      setShowFocusMode(true);
    }
  };

  const handleCompleteTask = () => {
    if (!focusTask) return;

    setTasks((prev) =>
      prev.map((task) =>
        task.id === focusTask.id ? { ...task, completed: true } : task
      )
    );

    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#3b82f6", "#10b981", "#f59e0b"],
      ticks: 200,
    });

    const newProgress = Math.min(weekProgress + 12, 100);
    setWeekProgress(newProgress);
  };

  const handleReflection = (feeling: "good" | "okay" | "tough") => {
    console.log("User feeling:", feeling);
    setShowReflection(false);
  };

  const handleSuggestBreakdown = () => {
    const incompleteTasks = tasks.filter((t) => !t.completed);
    if (incompleteTasks.length > 0) {
      setMissedTaskTitle(incompleteTasks[0].title);
      setShowRebalancing(true);
    }
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const cognitiveLoad = Math.min((tasks.filter((t) => !t.completed).length / 3) * 100, 100);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 19 && hour < 20) {
      const timer = setTimeout(() => {
        setShowReflection(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  if (showOnboarding) {
    return <OnboardingScreen onComplete={() => setShowOnboarding(false)} />;
  }

  if (showProjectSetup) {
    return (
      <AIProjectSetup
        onComplete={(milestones) => {
          console.log("Project created with milestones:", milestones);
          setShowProjectSetup(false);
        }}
        onCancel={() => setShowProjectSetup(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 pb-24 dark">
      <BuddySidebar />

      <AnimatePresence>
        {showFocusMode && focusTask && (
          <FocusMode
            task={focusTask}
            onClose={() => setShowFocusMode(false)}
            onComplete={handleCompleteTask}
          />
        )}

        {showReflection && (
          <EveningReflection
            onSubmit={handleReflection}
            onSkip={() => setShowReflection(false)}
          />
        )}

        {showRebalancing && (
          <RebalancingOverlay
            missedTask={missedTaskTitle}
            onComplete={() => setShowRebalancing(false)}
          />
        )}
      </AnimatePresence>

      <div className="max-w-md mx-auto px-6 py-8">
        {activeTab === "today" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-white mb-1">Focus Today</h1>
                <p className="text-slate-400">
                  {completedCount} of {tasks.length} tasks completed
                </p>
              </div>
              <div className="flex items-center gap-2 bg-orange-500/20 px-4 py-2 rounded-xl">
                <Flame className="w-5 h-5 text-orange-500" />
                <span className="text-white">{streak} days</span>
              </div>
            </div>

            <MentalBandwidthMeter
              cognitiveLoad={cognitiveLoad}
              onSuggestBreakdown={handleSuggestBreakdown}
            />

            <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-6 flex items-center justify-center">
              <ProgressCircle
                percentage={weekProgress}
                label="This Week's Progress"
              />
            </div>

            <div className="space-y-4">
              <h2 className="text-white px-1">Today's Action Plan</h2>
              <AnimatePresence mode="popLayout">
                {tasks.map((task) => (
                  <DailyTaskCard
                    key={task.id}
                    title={task.title}
                    timeEstimate={task.timeEstimate}
                    urgency={task.urgency}
                    completed={task.completed}
                    onStart={() => handleStartTask(task.id)}
                  />
                ))}
              </AnimatePresence>
            </div>

            {completedCount === tasks.length && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-500/20 border border-green-500/30 rounded-2xl p-6 text-center"
              >
                <div className="text-4xl mb-3">🎉</div>
                <h3 className="text-white mb-2">All tasks complete!</h3>
                <p className="text-green-400 text-sm">
                  Great work! Take a break and recharge.
                </p>
              </motion.div>
            )}
          </motion.div>
        )}

        {activeTab === "projects" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between mb-2">
              <div>
                <h1 className="text-white mb-1">Projects</h1>
                <p className="text-slate-400 text-sm">Track your progress</p>
              </div>
              <button
                onClick={() => setShowProjectSetup(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl transition-all active:scale-95"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-1 flex gap-1">
              <button
                onClick={() => setProjectView("list")}
                className={`flex-1 py-2 px-4 rounded-lg text-sm transition-all ${
                  projectView === "list"
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:text-slate-300"
                }`}
              >
                All Projects
              </button>
              <button
                onClick={() => setProjectView("bigpicture")}
                className={`flex-1 py-2 px-4 rounded-lg text-sm transition-all ${
                  projectView === "bigpicture"
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:text-slate-300"
                }`}
              >
                Big Picture
              </button>
            </div>

            {projectView === "list" && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 text-center">
                    <div className="text-3xl text-white mb-1">
                      {weekProgress}%
                    </div>
                    <div className="text-slate-400 text-xs">Week Progress</div>
                  </div>
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-4 text-center">
                    <div className="text-3xl text-white mb-1 flex items-center justify-center gap-1">
                      <TrendingUp className="w-6 h-6 text-green-400" />
                      <span>+12%</span>
                    </div>
                    <div className="text-slate-400 text-xs">vs Last Week</div>
                  </div>
                </div>
                <ProjectsView />
              </>
            )}

            {projectView === "bigpicture" && <BigPictureView />}
          </motion.div>
        )}

        {activeTab === "accountability" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            <div>
              <h1 className="text-white mb-1">Accountability Hub</h1>
              <p className="text-slate-400">Stay motivated with your peers</p>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-center">
              <h3 className="text-white mb-2">Today's Priority</h3>
              <p className="text-blue-100 text-sm mb-4">
                Complete your lab report methodology before 6 PM. You've got
                this! 💪
              </p>
              <div className="text-xs text-blue-200">Coaching Tip</div>
            </div>

            <PeerFeed />
          </motion.div>
        )}

        {activeTab === "settings" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center">
                <SettingsIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-white">Settings</h1>
                <p className="text-slate-400 text-sm">Customize your experience</p>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { label: "Break Reminders", enabled: true },
                { label: "Daily Coaching Messages", enabled: true },
                { label: "Peer Notifications", enabled: false },
                { label: "Dark Mode", enabled: true },
              ].map((setting) => (
                <div
                  key={setting.label}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 flex items-center justify-between"
                >
                  <span className="text-white">{setting.label}</span>
                  <div
                    className={`w-12 h-6 rounded-full transition-all ${
                      setting.enabled ? "bg-blue-600" : "bg-slate-600"
                    } relative`}
                  >
                    <div
                      className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all ${
                        setting.enabled ? "left-6" : "left-0.5"
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}