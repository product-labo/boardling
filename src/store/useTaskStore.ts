import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: 'critical' | 'high' | 'medium';
  estimatedTime: string;
  category: 'setup' | 'integration' | 'activation';
}

interface TaskStore {
  tasks: Task[];
  toggleTask: (id: string) => void;
  getProgress: () => number;
  getCriticalTasks: () => Task[];
  // Automatic completion methods
  completeTask: (id: string) => void;
  markWalletConnected: () => void;
  markAddressesAdded: (count: number) => void;
  markAlertsConfigured: () => void;
  markTeamInvited: () => void;
  markReportExported: () => void;
}

const initialTasks: Task[] = [
  {
    id: 'connect-wallet',
    title: 'Connect Your First Wallet',
    description: 'Add wallet addresses to start tracking analytics',
    completed: false,
    priority: 'critical',
    estimatedTime: '2 min',
    category: 'setup',
  },
  {
    id: 'add-addresses',
    title: 'Add 5+ Wallet Addresses',
    description: 'Get meaningful insights with more wallet data',
    completed: false,
    priority: 'critical',
    estimatedTime: '5 min',
    category: 'setup',
  },
  {
    id: 'setup-alerts',
    title: 'Configure Smart Alerts',
    description: 'Get notified about churn risks and opportunities',
    completed: false,
    priority: 'high',
    estimatedTime: '3 min',
    category: 'integration',
  },
  {
    id: 'invite-team',
    title: 'Invite Your Team',
    description: 'Collaborate on insights with your product team',
    completed: false,
    priority: 'medium',
    estimatedTime: '2 min',
    category: 'activation',
  },
  {
    id: 'first-report',
    title: 'Export Your First Report',
    description: 'Share insights with stakeholders',
    completed: false,
    priority: 'high',
    estimatedTime: '1 min',
    category: 'activation',
  },
];

export const useTaskStore = create<TaskStore>()(
  persist(
    (set, get) => ({
      tasks: initialTasks,
      toggleTask: (id: string) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, completed: !task.completed } : task
          ),
        })),
      getProgress: () => {
        const tasks = get().tasks;
        const completed = tasks.filter((t) => t.completed).length;
        return Math.round((completed / tasks.length) * 100);
      },
      getCriticalTasks: () => {
        return get().tasks.filter((t) => !t.completed && t.priority === 'critical');
      },
      // Automatic completion methods - called by the system
      completeTask: (id: string) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, completed: true } : task
          ),
        })),
      // These will be called automatically when users perform actions
      markWalletConnected: () =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === 'connect-wallet' ? { ...task, completed: true } : task
          ),
        })),
      markAddressesAdded: (count: number) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === 'add-addresses' && count >= 5 ? { ...task, completed: true } : task
          ),
        })),
      markAlertsConfigured: () =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === 'setup-alerts' ? { ...task, completed: true } : task
          ),
        })),
      markTeamInvited: () =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === 'invite-team' ? { ...task, completed: true } : task
          ),
        })),
      markReportExported: () =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === 'first-report' ? { ...task, completed: true } : task
          ),
        })),
    }),
    {
      name: 'boardling-tasks',
    }
  )
);
