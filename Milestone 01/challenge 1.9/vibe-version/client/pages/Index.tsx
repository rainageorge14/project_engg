import { useState, useRef, useEffect } from "react";
import { Trash2, Plus, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

type FilterType = "all" | "active" | "completed";

export default function Index() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error("Failed to load tasks:", e);
      }
    }
    setMounted(true);
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }
  }, [tasks, mounted]);

  const addTask = () => {
    if (inputValue.trim() === "") return;

    const newTask: Task = {
      id: Date.now().toString(),
      text: inputValue,
      completed: false,
      createdAt: Date.now(),
    };

    setTasks([newTask, ...tasks]);
    setInputValue("");
    inputRef.current?.focus();
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const stats = {
    total: tasks.length,
    active: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 transition-colors duration-200">
      {/* Decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/20 dark:bg-blue-900/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200/20 dark:bg-purple-900/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-2xl">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-2 sm:mb-3">
              Task Master
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
              Stay organized and productive
            </p>
          </div>

          {/* Main card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
            {/* Input section */}
            <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-slate-800">
              <div className="flex gap-3">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Add a new task..."
                  className="flex-1 px-4 sm:px-5 py-3 sm:py-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all"
                />
                <button
                  onClick={addTask}
                  className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 dark:from-blue-600 dark:to-blue-700 dark:hover:from-blue-700 dark:hover:to-blue-800 text-white rounded-xl font-semibold flex items-center gap-2 transition-all duration-200 hover:shadow-lg active:scale-95"
                >
                  <Plus size={20} />
                  <span className="hidden sm:inline">Add</span>
                </button>
              </div>
            </div>

            {/* Filter tabs */}
            <div className="px-6 sm:px-8 py-4 border-b border-slate-200 dark:border-slate-800 flex gap-2 sm:gap-4 overflow-x-auto">
              {(["all", "active", "completed"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "px-4 sm:px-6 py-2 rounded-lg font-medium text-sm sm:text-base transition-all duration-200 whitespace-nowrap",
                    filter === f
                      ? "bg-blue-500 dark:bg-blue-600 text-white shadow-md"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                  )}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>

            {/* Task count */}
            {tasks.length > 0 && (
              <div className="px-6 sm:px-8 py-3 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex gap-4 text-sm text-slate-600 dark:text-slate-400">
                <span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {stats.total}
                  </span>{" "}
                  total
                </span>
                <span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {stats.active}
                  </span>{" "}
                  active
                </span>
                <span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {stats.completed}
                  </span>{" "}
                  done
                </span>
              </div>
            )}

            {/* Tasks list */}
            <div className="max-h-[500px] overflow-y-auto">
              {filteredTasks.length === 0 ? (
                <div className="p-8 sm:p-12 text-center">
                  <div className="text-slate-400 dark:text-slate-600 mb-3">
                    <Check size={48} className="mx-auto opacity-50" />
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-lg">
                    {tasks.length === 0
                      ? "No tasks yet. Add one to get started!"
                      : `No ${filter} tasks to show`}
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-slate-200 dark:divide-slate-800">
                  {filteredTasks.map((task) => (
                    <li
                      key={task.id}
                      className="group p-4 sm:p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors duration-150"
                    >
                      <div className="flex items-center gap-3 sm:gap-4">
                        <button
                          onClick={() => toggleTask(task.id)}
                          className={cn(
                            "flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 flex items-center justify-center transition-all duration-200",
                            task.completed
                              ? "bg-gradient-to-br from-green-400 to-green-500 border-green-500"
                              : "border-slate-300 dark:border-slate-600 hover:border-blue-500 dark:hover:border-blue-400"
                          )}
                        >
                          {task.completed && (
                            <Check size={16} className="text-white" />
                          )}
                        </button>
                        <span
                          className={cn(
                            "flex-1 text-base sm:text-lg transition-all duration-200",
                            task.completed
                              ? "line-through text-slate-400 dark:text-slate-600"
                              : "text-slate-900 dark:text-white"
                          )}
                        >
                          {task.text}
                        </span>
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="flex-shrink-0 p-2 text-slate-400 hover:text-red-500 dark:hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {tasks.length > 0 && (
              <div className="px-6 sm:px-8 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400 text-center">
                {stats.completed === stats.total && stats.total > 0 ? (
                  <span className="text-green-600 dark:text-green-400 font-medium">
                    ✨ All tasks completed!
                  </span>
                ) : (
                  <span>
                    {stats.active === 1 ? "1 task" : `${stats.active} tasks`}{" "}
                    remaining
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
