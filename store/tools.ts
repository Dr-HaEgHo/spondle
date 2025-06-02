import { create } from "zustand";

type ToolsState = {
  shopList: any | null;


  setShopList : (item: any) => void;
};

export const useToolStore = create<ToolsState>((set) => ({
  shopList: null,

  
  setShopList: (item) => set({shopList: item}),
}));
