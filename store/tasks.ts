import { create } from "zustand";

type PromptsState = {
  upcomingTasks: any | null;


  setUpcomingTasks : (prompt: any) => void;
};

export const useTaskStore = create<PromptsState>((set) => ({
  upcomingTasks: null,

  
  setUpcomingTasks: (tasks) => set({upcomingTasks: tasks}),
}));
