import axiosInstance from "@/constants/axiosInstance";

// TYPES ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::

interface SendMessagePayload {
    roomId: string;
    content: string;
}

// PROMPTS ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::

export const getDailyPrompt = async () => {
  try {
    const response = await axiosInstance.get("/prompt/daily");
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.msg);
  }
};

export const getPrompts = async (topicId: string) => {
  try {
    const response = await axiosInstance.get("/prompts", {
      params: {
        topicId
      }
    });
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.msg);
  }
};


export const getPromptById = async (id:string) => {
  try {
    const response = await axiosInstance.get(`/prompts/${id}`);
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.msg || "Error Fetching Prompt");
  }
};

export const getTopics = async () => {
  try {
    const response = await axiosInstance.get(`/topics`);
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.msg || "Error Fetching Topics");
  }
};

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

export const sendMessage = async (payload: SendMessagePayload) => {
  try {
    const response = await axiosInstance.post(`/chat/send`, payload);
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.msg || "Error Fetching Topics");
  }
};

export const nudgePartner = async (id: string) => {
  try {
    const response = await axiosInstance.post(`/chat/nudge/${id}`);
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.msg
    );
    throw new Error(error?.response?.data?.msg || "Error Fetching Topics");
  }
};
