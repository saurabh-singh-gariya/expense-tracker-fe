import type { LoginPayload } from "../types/type";
import { API_ENDPOINTS } from "./apiConstants";
import axiosInstance from "./axiosConfig";

export async function signupUser(formData: FormData) {
  const response = await axiosInstance.post(API_ENDPOINTS.SIGNUP, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
}

export async function loginUser(credentials: LoginPayload) {
  const response = await axiosInstance.post(API_ENDPOINTS.LOGIN, credentials);
  return response.data;
}

export async function uploadImage(formData: FormData) {
  const response = await axiosInstance.post(API_ENDPOINTS.UPLOAD_IMAGE, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
}

export async function getRefreshToken() {
  const response = await axiosInstance.get(API_ENDPOINTS.REFRESH_TOKEN);
  return response.data;
}

export async function getUserInfo(){
    const response = await axiosInstance.get(API_ENDPOINTS.GET_USER_INFO);
    return response.data;
}