import axiosInstance from "./axiosInstance";

export const getMessages = async (roomId: string) => {
  try {
    const response = await axiosInstance.get(`/chat/messages`, {
      params: {
        roomId
      }
    });
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.msg || "Error Fetching Topics");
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

export const getChatroomsById = async (id: string) => {
  if(!id) return;
  try {
    const response = await axiosInstance.get(`chat/rooms/${id}`);
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data.msg || error?.msg
    );
    throw new Error(error?.response?.data?.msg || "Verification Failed");
  }
};

export const creatOrGetRoom = async (id: string) => {
  if(!id) return;
  try {
    const response = await axiosInstance.post(`chat/create/`, {
      userId: id
    });
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data.msg || error?.msg
    );
    throw new Error(error?.response?.data?.msg || "Verification Failed");
  }
};
