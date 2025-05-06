import axiosInstance from "@/constants/axiosInstance";
import navigationService from "@/constants/navigationService";
import { useAuthStore } from "@/store/auth";
import axios from "axios";
import * as SecureStore from "expo-secure-store";
import Toast from "react-native-toast-message";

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

export const getPrompts = async () => {
  try {
    const response = await axiosInstance.get("/prompts");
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
