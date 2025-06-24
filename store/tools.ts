import { create } from "zustand";

type ToolsState = {
  chores: any[] | null;
  choreDetails: any | null;
  loadingChores: boolean;
  shoppingList: any[] | null;
  shopList: any | null;
  categories: any[] | null;
  subCategories: any[] | null;
  stockDetails: any | null;
  meals: any[] | null;
  stock: any[] | null;
  count: any[] | null;
  notes: any[] | null;
  note: any | null;
  mealDetails: any | null;

  


  setChores: (item: any) => void;
  setChoreDetails: (item: any) => void;
  setCategories: (item: any) => void;
  setSubCategories: (item: any) => void;

  setShopList : (item: any) => void;
  setShoppingList : (item: any) => void;
  setStockDetails : (item: any) => void;
  setMeals : (item: any) => void;
  setStock : (item: any) => void;
  setCount : (item: any) => void;
  setNotes : (item: any) => void;
  setNote : (item: any) => void;
  setMealDetails : (item: any) => void;
};

export const useToolStore = create<ToolsState>((set) => ({
  shopList: null,
  chores: null,
  choreDetails: null,
  categories: null,
  subCategories: null,
  loadingChores: false,
  stockDetails: null,
  shoppingList: null,
  meals: null,
  stock: null,
  count: null,
  notes: null,
  note: null,
  mealDetails: null,
  


  setShoppingList: (item) => set({shoppingList: item}),
  setShopList: (item) => set({shopList: item}),
  setChores: (item) => set({chores: item}),
  setChoreDetails: (item) => set({choreDetails: item}),
  setCategories: (item) => set({categories: item}),
  setSubCategories: (item) => set({subCategories: item}),
  setStockDetails: (item) => set({stockDetails: item}),
  setMeals: (item) => set({meals: item}),
  setStock: (item) => set({stock: item}),
  setCount: (item) => set({count: item}),
  setNotes: (item) => set({notes: item}),
  setNote: (item) => set({note: item}),
  setMealDetails: (item) => set({mealDetails: item}),
}));
