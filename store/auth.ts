import { create } from "zustand";

type AuthState = {
  user: string | null;
  userDetails: any | null;
  userProfile: any | null;
  userId: string;
  familyName: string;
  userEmail: string;
  token: string | null;

  setup: string;
  isAuthenticated: boolean;

  login: (username: string, data: any) => void;
  setUserProfile: (data: any) => void;
  setId: (id: string) => void;
  setFamilyName: (name: string) => void;
  setSetup: (setup: string) => void;
  setToken: (token: string) => void;
  setUserEmail: (email: string) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  userDetails: null,
  userProfile: null,
  isAuthenticated: false,
  userId: "",
  familyName: "",
  setup: "",
  userEmail: "",
  token: null,

  login: (username, data) =>
    set({ user: username, userDetails: data, isAuthenticated: true }),
  setUserProfile: (data) => set({ userProfile: data }),
  setId: (id) => set({ userId: id }),
  setFamilyName: (name) => set({ familyName: name }),
  setUserEmail: (email) => set({ userEmail: email }),
  setSetup: (setup) => set({ setup: setup }),
  setToken: (token) => set({ token: token }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));
