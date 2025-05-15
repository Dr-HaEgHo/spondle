import { topics } from "@/constants/data";
import { create } from "zustand";

type PromptsState = {
  dailyPrompt: any | null;
  promptId: string;
  topicId: string;
  promptDetails: any | null;
  topics: any | null;
  prompts: any[] | null;
  


  setDailyPrompt : (prompt: any) => void;
  setPromptId : (id: string) => void;
  setTopicId : (id: string) => void;
  setPromptDetails : (details: any) => void;
  setPrompts: (prompts: any[]) => void;
  setTopics : (topics: any) => void;
  
};

export const usePromptStore = create<PromptsState>((set) => ({
  dailyPrompt: null,
  promptId: "",
  topicId: "",
  promptDetails: null,
  topics: null,
  prompts: null,


  
  setDailyPrompt: (prompt) => set({dailyPrompt: prompt}),
  setPromptId: (id) => set({promptId: id}),
  setTopicId: (id) => set({topicId: id}),
  setPromptDetails: (details) => set({promptDetails: details}),
  setPrompts: (prompts) => set({prompts: prompts}),
  setTopics: (topics) => set({topics: topics}),


  
}));