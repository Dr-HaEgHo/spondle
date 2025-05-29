import { InviteFamily } from "./authService";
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
interface AddRole {
  name: string;
}

interface UpdateProfile {
  firstName: string;
  lastName: string;
  country: string;
  photoUrl: string;
  email?: string;
  // phone: string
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

export const getFamilyRoles = async () => {
  try {
    const response = await axiosInstance.get(`/role/all`);
    return response.data;
  } catch (error: any) {
    console.log("failed to get roles", error?.response?.data || error?.msg);
    throw new Error(error?.response?.data?.msg);
  }
};

export const addFamilyRole = async (payload: AddRole) => {
  try {
    const response = await axiosInstance.post(`/role`, payload);
    return response.data;
  } catch (error: any) {
    console.log("failed to add role", error?.response?.data || error?.msg);
    throw new Error(error?.response?.data?.msg);
  }
};

export const inviteFamilyMember = async (payload: InviteFamily, id: string) => {
  console.log("FAMILY IDEEEEEE:::::::", id, payload);
  try {
    const response = await axiosInstance.post(`/family/invite/${id}`, payload);
    return response.data;
  } catch (error: any) {
    console.log("invite failed", error?.response?.data || error?.msg);
    throw new Error(error?.response?.data?.msg);
  }
};

export const updateProfile = async (payload: UpdateProfile) => {
  console.log("USER IDEEEEEE:::::::", payload);
  try {
    const response = await axiosInstance.post(`/user/update-profile`, payload);
    return response.data;
  } catch (error: any) {
    console.log("update failed", error?.response?.data[0].msg || error?.msg);
    throw new Error(error?.response?.data[0].msg);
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
