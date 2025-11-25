import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart2,
  Users,
  GitMerge,
  Shield,
  Bell,
  Settings,
  PieChart,
  ArrowRightLeft,
  Flame,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useTaskStore } from '../../store/useTaskStore';

const Sidebar: React.FC = () => {
  const [showAllTasks, setShowAllTasks] = useState(false);
  const { tasks, getProgress } = useTaskStore();
  const progress = getProgress();
  const incompleteTasks = tasks.filter((t) => !t.completed);
  const criticalTasks = incompleteTasks.filter((t) => t.priority === 'critical');
  const displayTasks = showAllTasks ? incompleteTasks : criticalTasks;

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: BarChart2, label: 'Analytics', path: '/analytics' },
    { icon: GitMerge, label: 'Adoption Funnel', path: '/adoption' },
    { icon: Users, label: 'Retention', path: '/retention' },
    { icon: ArrowRightLeft, label: 'Comparison', path: '/comparison' },
    { icon: PieChart, label: 'Productivity', path: '/productivity' },
    { icon: Shield, label: 'Shielded Pool', path: '/shielded' },
    { icon: Users, label: 'Segments', path: '/segments' },
    { icon: LayoutDashboard, label: 'Project Health', path: '/project-health' },
  ];

  const secondaryItems = [
    { icon: Bell, label: 'Notifications', path: '/notifications' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col h-full">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <img src="/logo.png" alt="Boardling" className="w-8 h-8" />
          <span className="text-xl font-bold tracking-tight">Boardling</span>
        </div>
      </div>

      <div className="flex-1 px-4 space-y-6 overflow-y-auto py-4">
        {/* Critical Tasks Panel */}
        {incompleteTasks.length > 0 && (
          <div
            className={`rounded-xl border-2 overflow-hidden transition-all ${progress < 40
              ? 'bg-gradient-to-br from-red-50 to-orange-50 border-red-200'
              : progress < 80
                ? 'bg-gradient-to-br from-yellow-50 to-amber-50 border-yellow-200'
                : 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200'
              }`}
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Flame
                    className={`w-5 h-5 ${progress < 40 ? 'text-red-600' : progress < 80 ? 'text-yellow-600' : 'text-green-600'
                      }`}
                  />
                  <h3 className="text-sm font-bold text-gray-900">
                    {progress < 100 ? 'Critical Tasks' : 'All Done! 🎉'}
                  </h3>
                </div>
                <span
                  className={`text-xs font-bold px-2 py-1 rounded ${progress < 40
                    ? 'bg-red-100 text-red-700'
                    : progress < 80
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-green-100 text-green-700'
                    }`}
                >
                  {progress}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="h-2 bg-white bg-opacity-50 rounded-full overflow-hidden">
                  <div
                    className={`h-2 transition-all duration-500 ${progress < 40 ? 'bg-red-500' : progress < 80 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-gray-600 mt-2">
                  {incompleteTasks.length} task{incompleteTasks.length !== 1 ? 's' : ''} remaining
                </p>
              </div>

              {/* Task List */}
              <div className="space-y-2">
                {displayTasks.map((task) => (
                  <div
                    key={task.id}
                    className={`flex items-start p-3 rounded-lg bg-white bg-opacity-40 ${task.completed ? 'opacity-70' : ''
                      }`}
                  >
                    {task.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                    ) : (
                      <Circle
                        className={`w-5 h-5 mr-3 flex-shrink-0 mt-0.5 ${task.priority === 'critical'
                          ? 'text-red-500'
                          : task.priority === 'high'
                            ? 'text-yellow-500'
                            : 'text-gray-400'
                          }`}
                      />
                    )}
                    <div className="text-left flex-1">
                      <p className={`text-sm font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                        {task.title}
                      </p>
                      <p className="text-xs text-gray-600 mt-0.5">{task.estimatedTime}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Show More/Less Toggle */}
              {incompleteTasks.length > criticalTasks.length && (
                <button
                  onClick={() => setShowAllTasks(!showAllTasks)}
                  className="w-full mt-2 flex items-center justify-center text-xs font-medium text-gray-700 hover:text-gray-900 py-2"
                >
                  {showAllTasks ? (
                    <>
                      <ChevronUp className="w-4 h-4 mr-1" />
                      Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-4 h-4 mr-1" />
                      Show All ({incompleteTasks.length} tasks)
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        )}

        <div>
          <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Overview
          </p>
          <nav className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${isActive
                    ? 'bg-gray-50 text-black'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div>
          <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            System
          </p>
          <nav className="space-y-1">
            {secondaryItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${isActive
                    ? 'bg-gray-50 text-black'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center p-2 rounded-lg bg-gray-50">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex-shrink-0"></div>
          <div className="ml-3 overflow-hidden">
            <p className="text-sm font-medium text-gray-900 truncate">Zcash DeFi</p>
            <p className="text-xs text-gray-500 truncate">Pro Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
