import axiosInstance from "./axiosInstance";

interface NotificationSettingPayload {
  allNotification: boolean;
  pushNotification: boolean;
  inviteNotification: boolean;
  taskNotification: boolean;
}

export const getNotifications = async () => {
  try {
    const response = await axiosInstance.get("/user/notifications");
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.msg || "Couldn't get notifications");
  }
};

export const getNotificationSettings = async () => {
  try {
    const response = await axiosInstance.get("/user/notification-setting");
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.msg || "Couldn't get notifications");
  }
};

export const setNotificationSettings = async (payload:NotificationSettingPayload) => {
  console.log("NOTIFICATION PAYLOAD::::::", payload)
  try {
    const response = await axiosInstance.post("/user/notification-setting", payload);
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.msg || "Couldn't get notifications");
  }
};
