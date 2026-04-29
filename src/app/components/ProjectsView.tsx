import { ChevronRight, Calendar } from "lucide-react";
import { motion } from "motion/react";

interface Project {
  id: string;
  title: string;
  course: string;
  deadline: string;
  progress: number;
  milestones: { completed: number; total: number };
}

const mockProjects: Project[] = [
  {
    id: "1",
    title: "Digital Circuit Design",
    course: "ECE 201",
    deadline: "May 15, 2026",
    progress: 45,
    milestones: { completed: 3, total: 7 },
  },
  {
    id: "2",
    title: "Thermodynamics Lab Report",
    course: "ME 301",
    deadline: "May 8, 2026",
    progress: 75,
    milestones: { completed: 6, total: 8 },
  },
  {
    id: "3",
    title: "Data Structures Final Project",
    course: "CS 202",
    deadline: "May 22, 2026",
    progress: 20,
    milestones: { completed: 2, total: 10 },
  },
];

export function ProjectsView() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white">Active Projects</h2>
        <span className="text-slate-400 text-sm">{mockProjects.length} projects</span>
      </div>

      <div className="space-y-3">
        {mockProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-5 hover:bg-slate-800/70 transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="text-white mb-1">{project.title}</h3>
                <p className="text-slate-400 text-sm">{project.course}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-500" />
            </div>

            <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
              <Calendar className="w-4 h-4" />
              <span>Due {project.deadline}</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">
                  {project.milestones.completed} of {project.milestones.total} milestones
                </span>
                <span className="text-blue-500">{project.progress}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${project.progress}%` }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="bg-blue-500 h-full rounded-full"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
