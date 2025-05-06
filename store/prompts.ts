import { topics } from "@/constants/data";
import { create } from "zustand";

type PromptsState = {
  dailyPrompt: any | null;
  promptId: string;
  promptDetails: any | null;
  topics: any | null;


  setDailyPrompt : (prompt: any) => void;
  setPromptId : (id: string) => void;
  setPromptDetails : (details: any) => void;
  setTopics : (topics: any) => void;
  
};

export const usePromptStore = create<PromptsState>((set) => ({
  dailyPrompt: null,
  promptId: "",
  promptDetails: null,
  topics: null,


  
  setDailyPrompt: (prompt) => set({dailyPrompt: prompt}),
  setPromptId: (id) => set({promptId: id}),
  setPromptDetails: (details) => set({promptDetails: details}),
  setTopics: (topics) => set({topics: topics}),
  
}));
