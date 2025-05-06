import axiosInstance from "@/constants/axiosInstance";
import navigationService from "@/constants/navigationService";
import { useAuthStore } from "@/store/auth";
import axios from "axios";
import * as SecureStore from "expo-secure-store";
import Toast from "react-native-toast-message";


// TASKS ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::

export const getUserTasks = async () => {
  try {
    const response = await axiosInstance.get("/user/tasks");
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.message || "Error Fetching Prompts");
  }
};