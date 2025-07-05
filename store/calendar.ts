import { create } from "zustand";

type CalendarState = {
  calendarTasks: any[] | null;


  setCalendarTasks : (tasks: any) => void;
};

export const useCalendarStore = create<CalendarState>((set) => ({
  calendarTasks: null,

  
  setCalendarTasks: (tasks) => set({calendarTasks: tasks}),
}));
