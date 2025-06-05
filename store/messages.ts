import { create } from "zustand";

type MessagesState = {
  rooms: any | null;
  familyMembers: any [] | null;

  setRooms: (data: any) => void;
  setFamilyMembers: (data: any) => void;
}

export const useMessagesStore = create<MessagesState>((set) => ({
 rooms: null,
 familyMembers: null,

 setRooms: (data) => set({rooms: data}),
 setFamilyMembers: (data) => set({familyMembers: data})
}))