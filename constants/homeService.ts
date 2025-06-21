import axiosInstance from "./axiosInstance";

export const getTasks = async () => {
  try {
    const response = await axiosInstance.get(`/tasks`);
    return response.data;
  } catch (error: any) {
    console.log("Request Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg);
  }
};