import { create } from "zustand";

type TaskState = {
  upcomingTasks: any | null;


  setUpcomingTasks : (tasks: any) => void;
};

export const useTaskStore = create<TaskState>((set) => ({
  upcomingTasks: null,

  
  setUpcomingTasks: (tasks) => set({upcomingTasks: tasks}),
}));
