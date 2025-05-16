import axiosInstance from "./axiosInstance";

export const getNotifications = async () => {
  try {
    const response = await axiosInstance.get("/user/notifications");
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.message || "Couldn't get notifications");
  }
};
