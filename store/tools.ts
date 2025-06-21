import { create } from "zustand";

type ToolsState = {
  choreDetails: any | null;
  shopList: any | null;
  stockDetails: any | null;

  setChoreDetails: (item: any) => void;
  setShopList : (item: any) => void;
  setStockDetails : (item: any) => void;
};

export const useToolStore = create<ToolsState>((set) => ({
  shopList: null,
  choreDetails: null,
  stockDetails: null,

  
  setShopList: (item) => set({shopList: item}),
  setChoreDetails: (item) => set({choreDetails: item}),
  setStockDetails: (item) => set({stockDetails: item}),
}));
