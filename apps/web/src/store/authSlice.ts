import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../types";
import type { SchoolInfo } from "../lib/api";

interface AuthState {
  user: User | null;
  token: string | null;
  school: SchoolInfo | null;
}

const initialState: AuthState = { user: null, token: null, school: null };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loggedIn(state, action: PayloadAction<{ user: User; token: string; school: SchoolInfo }>) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.school = action.payload.school;
    },
    loggedOut(state) {
      state.user = null;
      state.token = null;
      state.school = null;
    },
  },
});

export const { loggedIn, loggedOut } = authSlice.actions;
export default authSlice.reducer;
