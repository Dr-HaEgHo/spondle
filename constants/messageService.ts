import axiosInstance from "./axiosInstance";

export const getMessages = async () => {
  try {
    const response = await axiosInstance.get("/chat/messages");
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.message || "Verification Failed");
  }
};

export const getChatrooms = async () => {
  try {
    const response = await axiosInstance.get("/chat/rooms");
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.message || "Verification Failed");
  }
};
