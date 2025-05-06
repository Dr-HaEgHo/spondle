import axiosInstance from "@/constants/axiosInstance";
import navigationService from "@/constants/navigationService";
import { useAuthStore } from "@/store/auth";
import axios from "axios";
import * as SecureStore from "expo-secure-store";
import Toast from "react-native-toast-message";

interface RegisterUserPayload {
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  range: string;
  password: string;
}

interface LoginUserPayload {
  email: string;
  password: string;
}

interface ResendOtpPayload {
  email: string;
}

interface EmailVerifyPayload {
  code: any;
  email: string;
}

interface UpdatePasswordPayload {
  userId: any;
  password: string;
}

interface RegisterFamilyPayload {
  adminId: string;
  name: string;
  setup: string;
  topics: string[];
}

interface RegisterUserResponse {
  message: string;
  userId: string;
  [key: string]: any; // if API returns more fields
}

export const registerUser = async (payload: RegisterUserPayload) => {
  try {
    const response = await axiosInstance.post("/register", payload);

    if (response.status === 200 || response.status === 201) {
      const userEmail = response?.data?.user?.email;

      // if (userEmail) {
      //   await SecureStore.setItemAsync("user-email", userEmail);
      // }

      navigationService.navigate("/(auth)/confirm-email");
    }

    return response.data;
  } catch (error: any) {
    const errorMessage =
      error?.response?.data?.message || "Registration failed";
    console.error(
      "Registration failed:",
      error?.response?.data || error.message
    );
    throw new Error(errorMessage);
  }
};

export const loginUser = async (payload: LoginUserPayload) => {
  // await SecureStore.setItemAsync("user-email", payload.email);
  try {
    const response = await axiosInstance.post("/login", payload);

    if (response.status === 200 || response.status === 201) {
      const token = response?.data?.token;

      if (token) {
        console.log("this is the new token to be committed: ", token);
        await SecureStore.setItemAsync("parentco-token", token);
        // navigationService.replace("(dashboard)/home/home");
      }

      if (response?.data?.user?.emailVerified === false) {
        // await SecureStore.setItemAsync(
        //   "user-email",
        //   response?.data?.user?.email
        // );
        navigationService.navigate("/(auth)/confirm-email");
      }
    }

    return response.data;
  } catch (error: any) {
    const errorMessage = error?.response?.data?.message || "Login failed";

    if (error?.response?.data?.msg === "Email address is not verified") {
      navigationService.navigate("/(auth)/signup/confirm-email");
      console.log(":::::::no email verify:::::::");
      
    }

    console.error("Login failed:", error.response.data.msg);
    throw new Error(error?.response?.data?.msg);
    // return error.response
    // Email address is not verified
  }
};

export const verifyOtp = async (payload: EmailVerifyPayload) => {
  try {
    const response = await axiosInstance.post("/verify-otp", payload);
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.message || "Verification Failed");
  }
};


export const updatePassword = async (payload: UpdatePasswordPayload) => {
  try {
    const response = await axiosInstance.post("/update-password", payload);
    return response.data;
  } catch (error: any) {
    console.log(
      "Reset Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.message || "Verification Failed");
  }
};

export const forgotPassword = async (payload: ResendOtpPayload) => {
  // await SecureStore.setItemAsync("user-email", payload.email);
  console.log("user-email::::::", payload.email);

  try {
    const response = await axiosInstance.post("/forgot-password", payload);

    if (response) {
      // navigationService.navigate("/(auth)/forgot-password/confirm-email");
    }

    return response.data;
  } catch (error: any) {
    console.log("Reset Failed:", error?.response?.data || error?.message);
    throw new Error(error?.response?.data?.msg || "Reset Failed");
  }
};

export const resendOtp = async (payload: ResendOtpPayload) => {
  try {
    const response = await axiosInstance.post("/resent-otp", payload);
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.message || "Verification Failed");
  }
};

export const registerFamily = async (payload: RegisterFamilyPayload) => {
  try {
    const response = await axiosInstance.post("/family/register", payload);
    if (response) {
      navigationService.navigate("/(auth)/signup/invite-spouse");
    }
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.message || "Verification Failed");
  }
};

export const inviteSpouse = async (payload: RegisterFamilyPayload) => {
  try {
    const response = await axiosInstance.post("/invite-spouse", payload);
    if (response) {
      navigationService.navigate("/(auth)/signup/invite-spouse");
    }
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.message || "Verification Failed");
  }
};

export const getTopicsNoAuth = async () => {
  try {
    const response = await axiosInstance.get("/onboard/topics");
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.message || "Verification Failed");
  }
};


export const getUserProfile = async () => {
  try {
    const response = await axiosInstance.get("/user/get-profile");
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.message || "Verification Failed");
  }
};



// TASKS ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::

export const getUserTasks = async () => {
  try {
    const response = await axiosInstance.get("/prompt/daily");
    return response.data;
  } catch (error: any) {
    console.log(
      "Verification Failed:",
      error?.response?.data || error?.message
    );
    throw new Error(error?.response?.data?.message || "Error Fetching Prompts");
  }
};