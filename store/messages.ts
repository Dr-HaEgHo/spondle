import { create } from "zustand";

type MessagesState = {
  rooms: any | null;

  setRooms: (data: any) => void
}

export const useMessagesStore = create<MessagesState>((set) => ({
 rooms: null,

 setRooms: (data) => set({rooms: data})
}))