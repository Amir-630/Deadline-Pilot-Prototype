import { CheckCircle, TrendingUp, Target } from "lucide-react";
import { motion } from "motion/react";

interface PeerActivity {
  id: string;
  name: string;
  action: string;
  time: string;
  type: "completed" | "milestone" | "streak";
}

const mockPeerActivities: PeerActivity[] = [
  {
    id: "1",
    name: "Amir",
    action: "finished 'Draft Lab Report Methodology'",
    time: "5 min ago",
    type: "completed",
  },
  {
    id: "2",
    name: "Sarah",
    action: "reached 50% on Circuit Analysis project",
    time: "23 min ago",
    type: "milestone",
  },
  {
    id: "3",
    name: "Marcus",
    action: "hit a 7-day streak!",
    time: "1 hour ago",
    type: "streak",
  },
];

const iconMap = {
  completed: CheckCircle,
  milestone: Target,
  streak: TrendingUp,
};

const colorMap = {
  completed: "text-green-500",
  milestone: "text-blue-500",
  streak: "text-yellow-500",
};

export function PeerFeed() {
  return (
    <div className="space-y-4">
      <h2 className="text-white px-1">Peer Activity</h2>
      <div className="space-y-3">
        {mockPeerActivities.map((activity, index) => {
          const Icon = iconMap[activity.type];
          const color = colorMap[activity.type];

          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 flex items-start gap-3"
            >
              <Icon className={`w-5 h-5 ${color} shrink-0 mt-0.5`} />
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm">
                  <span className="font-medium">{activity.name}</span>{" "}
                  {activity.action}
                </p>
                <p className="text-slate-500 text-xs mt-1">{activity.time}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
