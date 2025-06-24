import axiosInstance from "@/constants/axiosInstance";

// TYPES ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::

interface SendMessagePayload {
  roomId: string;
  content: string;
}

interface NewFolderPayload {
  folderId: string;
  name: string;
}

interface AddChoresPayload {
  folderId: string;
  name: string;
  start: string;
  end: string;
  frequency: string;
  userIds: string[];
}

interface UpdateChoresPayload {
  choreId: string;
  name: string;
  start: string;
  end: string;
  frequency: string;
  userIds: string[];
}

interface ShoppingListPayload {
  folderId: string;
  subCategoryId: string;
  items: any[];
}

interface AddMealsPayload {
  folderId?: string;
  name: string;
  category: string;
  weekDay: string;
  link?: string;
}

interface addStockPayload {
  folderId: string;
  name: string;
  metric: string;
  quantity: number;
  start: string;
  end: string;
  reminderMe?: boolean;
  reminder?: string;
}

interface UpdateStockPayload {
  itemId: string;
  name: string;
  metric: string;
  quantity: number;
  start: string;
  end: string;
  reminderMe?: boolean;
  reminder?: string;
}

interface addNotesPayload {
  folderId?: string;
  title: string;
  body: string;
}

interface addCatPayload {
  name: string;
}

interface addSubCatPayload {
  name: string;
  categoryId: string;
}

interface shoppingItemPayload {
  itemId: string;
  marked: string;
}

// TOOLS ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::

export const getFolders = async (type: string) => {
  console.log(type);
  if (!type || type === undefined || type === null || type === "") return;
  try {
    const response = await axiosInstance.get("/folders", {
      params: { type: type },
    });
    return response.data;
  } catch (error: any) {
    console.log("GET FOLDER FAILED:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.message);
  }
};

export const addNewFolder = async (payload: NewFolderPayload) => {
  try {
    const response = await axiosInstance.post(`/folders/update`, payload);
    return response.data;
  } catch (error: any) {
    console.log("Request Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg || "Error Fetching Topics");
  }
};

export const addChores = async (payload: AddChoresPayload) => {
  try {
    const response = await axiosInstance.post(`/chores/add`, payload);
    return response.data;
  } catch (error: any) {
    console.log("Request Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg || "Error Fetching Topics");
  }
};

export const getChores = async (id?: string) => {
  try {
    const response = await axiosInstance.get(`/chores`, {
      // params: {
      //   folderId: id
      // }
    });
    return response.data;
  } catch (error: any) {
    console.log("request Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg);
  }
};

export const updateChores = async (payload: UpdateChoresPayload) => {
  console.log("UPDATE CHORES PAYLOAD:::::", payload)
  try {
    const response = await axiosInstance.post(`/shoppingLists/update`, payload);
    return response.data;
  } catch (error: any) {
    console.log("Request Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg || "Error Updating");
  }
};

export const addShoppingList = async (payload: ShoppingListPayload) => {
  try {
    const response = await axiosInstance.post(`/shoppingLists/add`, payload);
    return response.data;
  } catch (error: any) {
    console.log("Request Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg || "Error Fetching Topics");
  }
};

export const updateShoppingItem = async (payload: shoppingItemPayload) => {
  console.log("UPDATE SHOPPING ITEM PAYLOAD:::::", payload)
  try {
    const response = await axiosInstance.post(`/shoppingLists/update`, payload);
    return response.data;
  } catch (error: any) {
    console.log("Request Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg || "Error Updating");
  }
};

export const getShoppingList = async (id?: string) => {
  try {
    const response = await axiosInstance.get(`/shoppingLists`);
    return response.data;
  } catch (error: any) {
    console.log("Request Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg);
  }
};

export const getShoppingListById = async (id: string) => {
  try {
    const response = await axiosInstance.get(`/shoppingLists/${id}`);
    return response.data;
  } catch (error: any) {
    console.log("Request Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg);
  }
};

export const addMeals = async (payload: AddMealsPayload) => {
  try {
    const response = await axiosInstance.post(`/meals/add`, payload);
    return response.data;
  } catch (error: any) {
    console.log("Add meals Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.message || "Error adding meal");
  }
};

export const getMeals = async (id: string) => {
  try {
    const response = await axiosInstance.get(`/meals/${id}`);
    return response.data;
  } catch (error: any) {
    console.log("Get Meals Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg);
  }
};

export const addStock = async (payload: addStockPayload) => {
  try {
    const response = await axiosInstance.post(`/stocks/add`, payload);
    return response.data;
  } catch (error: any) {
    console.log("Request Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg || "Error Fetching Topics");
  }
};

export const updateStock = async (payload: UpdateStockPayload) => {
  try {
    const response = await axiosInstance.post(`/stocks/update`, payload);
    return response.data;
  } catch (error: any) {
    console.log("Request Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg || "Error Fetching Topics");
  }
};

export const getStock = async () => {
  try {
    const response = await axiosInstance.get(`/stocks`);
    return response.data;
  } catch (error: any) {
    console.log("Request Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg);
  }
};

export const getDynamicStock = async (route: string) => {
  try {
    const response = await axiosInstance.get(route);
    return response.data;
  } catch (error: any) {
    console.log("Request Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg);
  }
};

export const getStockById = async (id: string) => {
  try {
    const response = await axiosInstance.get(`/stocks/${id}`);
    return response.data;
  } catch (error: any) {
    console.log("Request Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg);
  }
};

export const addNote = async (payload: addNotesPayload) => {
  try {
    const response = await axiosInstance.post(`/notes/add`, payload);
    return response.data;
  } catch (error: any) {
    console.log(
      "Failed to add notes:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.message || "Error Adding Notes");
  }
};

export const updateNote = async (payload: addNotesPayload, id: string) => {
  try {
    const response = await axiosInstance.patch(`/notes/${id}`, payload);
    return response.data;
  } catch (error: any) {
    console.log("Request Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg || "Error Fetching Topics");
  }
};

export const getNotes = async (id: string) => {
  try {
    const response = await axiosInstance.get(`/notes/${id}`, {
      params: {
        folderId: id
      }
    });
    return response.data;
  } catch (error: any) {
    console.log("Request Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg);
  }
};

export const getCategories = async () => {
  try {
    const response = await axiosInstance.get("/categories");
    return response.data;
  } catch (error: any) {
    console.log("Request Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg);
  }
};

export const addCategory = async (payload: addCatPayload) => {
  try {
    const response = await axiosInstance.post(`/categories/add`, payload);
    return response.data;
  } catch (error: any) {
    console.log(
      "Failed to add category:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.message || "Error Adding Category");
  }
};

export const addSubCategory = async (payload: addSubCatPayload) => {
  console.log("SUB CATEGORY PAYLOAD::::::", payload);
  try {
    const response = await axiosInstance.post(`/subcategories/add`, payload);
    return response.data;
  } catch (error: any) {
    console.log(
      "Failed to add sub category:",
      error?.response?.data || error?.message
    );
    throw new Error(
      error?.response?.data?.message || "Error Adding sub category"
    );
  }
};
