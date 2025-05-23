import axiosInstance from "./axiosInstance";

interface UpdateFamily {
  name: string;
  setup: string;
  topics: string[];
  frequency: string;
}

interface ChangePassword {
  currentPassword: string;
  newPassword: string;
}




export const getFamily = async () => {
  try {
    const response = await axiosInstance.get(`/family/members`);
    return response.data;
  } catch (error: any) {
    console.log("invite failed", error?.response?.data || error?.msg);
    throw new Error(error?.response?.data?.msg);
  }
};

export const updateFamily = async (payload: UpdateFamily) => {
  console.log("FAMILY IDEEEEEE:::::::", payload);
  try {
    const response = await axiosInstance.post(`/user/update-family`, payload);
    return response.data;
  } catch (error: any) {
    console.log("invite failed", error?.response?.data || error?.msg);
    throw new Error(error?.response?.data?.msg);
  }
};

export const changePassword = async (payload: ChangePassword) => {
  console.log("FAMILY IDEEEEEE:::::::", payload);
  try {
    const response = await axiosInstance.post(`/user/change-password`, payload);
    return response.data;
  } catch (error: any) {
    console.log("invite failed", error?.response?.data || error?.msg);
    throw new Error(error?.response?.data?.msg);
  }
};
