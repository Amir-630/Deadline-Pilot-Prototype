import { useState } from "react";
import { ChevronLeft, ChevronRight, Hand } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface BuddyUpdate {
  id: string;
  name: string;
  action: string;
  time: string;
  avatar: string;
}

const mockBuddyUpdates: BuddyUpdate[] = [
  {
    id: "1",
    name: "Mohammed",
    action: "started Lab Report",
    time: "2m ago",
    avatar: "M",
  },
  {
    id: "2",
    name: "Priya",
    action: "completed Circuit Design",
    time: "8m ago",
    avatar: "P",
  },
  {
    id: "3",
    name: "Carlos",
    action: "reached 75% on Thermodynamics",
    time: "15m ago",
    avatar: "C",
  },
  {
    id: "4",
    name: "Aisha",
    action: "hit a 10-day streak",
    time: "23m ago",
    avatar: "A",
  },
];

export function BuddySidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [highFived, setHighFived] = useState<Set<string>>(new Set());

  const handleHighFive = (id: string) => {
    setHighFived((prev) => new Set(prev).add(id));
    setTimeout(() => {
      setHighFived((prev) => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }, 2000);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-80 bg-slate-900/95 backdrop-blur-lg border-l border-slate-700/50 z-40 overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white">Buddy Feed</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3">
                {mockBuddyUpdates.map((update) => (
                  <motion.div
                    key={update.id}
                    layout
                    className="bg-slate-800/50 rounded-xl p-4"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white shrink-0">
                        {update.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm">
                          <span className="font-medium">{update.name}</span>{" "}
                          {update.action}
                        </p>
                        <p className="text-slate-500 text-xs mt-1">
                          {update.time}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleHighFive(update.id)}
                      disabled={highFived.has(update.id)}
                      className={`w-full py-2 rounded-lg flex items-center justify-center gap-2 transition-all ${
                        highFived.has(update.id)
                          ? "bg-yellow-500/20 text-yellow-400"
                          : "bg-slate-700 hover:bg-slate-600 text-slate-300"
                      }`}
                    >
                      <Hand className="w-4 h-4" />
                      <span className="text-sm">
                        {highFived.has(update.id) ? "High-Fived!" : "High-Five"}
                      </span>
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isOpen && (
        <motion.button
          initial={{ x: 100 }}
          animate={{ x: 0 }}
          onClick={() => setIsOpen(true)}
          className="fixed right-0 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-6 rounded-l-xl shadow-lg z-40 flex items-center gap-2"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="text-sm rotate-0">Buddies</span>
        </motion.button>
      )}
    </>
  );
}
