import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getUserInfo, loginUser } from "../api/userApi";
import type { LoginPayload, User } from "../types/type";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  error: string | null;
  loading: boolean;
  accessToken: string | null;
  checkingAuth: boolean;
  checkAuthError: string | null;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  error: null,
  loading: false,
  accessToken: null,
  checkingAuth: true,
  checkAuthError: null,
};

export const login = createAsyncThunk(
  "auth/login",
  async (credentials: LoginPayload, { rejectWithValue }) => {
    try {
      const response = await loginUser(credentials);
      return response;
    } catch (error: any) {
      const message = error.response?.data || "Login failed";
      return rejectWithValue(message);
    }
  }
);

export const checkAuth = createAsyncThunk(
  "auth/checkAuth",
  async (_, { rejectWithValue }) => {
    const token = localStorage.getItem("accessToken");
    if (!token || token === 'undefined') return rejectWithValue("No Token!");
    try {
      const user = await getUserInfo();
      return { user, accessToken: token };
    } catch (err: any) {
      const message = err.response?.data || "Invalid token";

      return rejectWithValue(message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.accessToken = null;
      localStorage.removeItem("accessToken");
    },
    setAccessToken(state, action) {
      state.accessToken = action.payload;
      localStorage.setItem("accessToken", action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.accessToken = action.payload.token;
        localStorage.setItem("accessToken", action.payload.token);
        const user = action.payload;
        delete user.token;
        state.user = user;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as any) || "Error while logging in";
      })

      //checking auth when app loads
      .addCase(checkAuth.pending, (state) => {
        state.checkingAuth = true;
        state.error = null;
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.checkingAuth = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
      })
      .addCase(checkAuth.rejected, (state, action) => {
        state.checkingAuth = false;
        state.isAuthenticated = false;
        state.checkAuthError = (action.payload as any) || "Error while checking authentication";
      });
  },
});

export const { logout, setAccessToken } = authSlice.actions;
export default authSlice.reducer;
