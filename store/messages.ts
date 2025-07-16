import { create } from "zustand";

type MessagesState = {
  rooms: any | null;
  messages: any[];
  familyMembers: any [] | null;

  setRooms: (data: any) => void;
  setMessages: (data: any) => void;
  setFamilyMembers: (data: any) => void;
}

export const useMessagesStore = create<MessagesState>((set) => ({
 rooms: null,
 familyMembers: null,
 messages: [],

 setRooms: (data) => set({rooms: data}),
 setMessages: (data) => set({messages: data}),
 setFamilyMembers: (data) => set({familyMembers: data})
}));

// messages and setMessages is currently unused, we're using the messages from GlobalContextProvider