import { create } from "zustand";

type AuthState = {
  user: string | null;
  userDetails: any | null;
  userProfile: any | null;
  userId: string;
  familyName: string;
  familyId: string | null;
  userEmail: string;
  token: string | null;

  setup: string;
  isAuthenticated: boolean;
  openPremium: boolean;
  isReady: Boolean;


  login: (username: string, data: any) => void;
  setUserProfile: (data: any) => void;
  setId: (id: string) => void;
  setFamilyName: (name: string) => void;
  setFamilyId: (name: string) => void;
  setSetup: (setup: string) => void;
  setOpenPremium: (value: boolean) => void;
  setToken: (token: string) => void;
  setUserEmail: (email: string) => void;
  logout: () => void;
  setIsReady: (value: boolean) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  userDetails: null,
  userProfile: null,
  isAuthenticated: false,
  userId: "",
  familyName: "",
  familyId: "",
  setup: "",
  userEmail: "",
  token: null,
  openPremium: false,
  isReady: false,

  login: (username) => set({ user: username, isAuthenticated: true }),
  
  setUserProfile: (data) => set({ userProfile: data }),
  setId: (id) => set({ userId: id }),
  setFamilyName: (name) => set({ familyName: name }),
  setFamilyId: (id) => set({ familyId: id }),
  setUserEmail: (email) => set({ userEmail: email }),
  setSetup: (setup) => set({ setup: setup }),
  setOpenPremium: (setup) => set({ openPremium: setup }),
  setIsReady: (value) => set({ isReady: value }),
  setToken: (token) => set({ token: token }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));