import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ReduxTypes } from "../types/reduxTypes";
import { KPI } from "../models/KPI";
import { Section } from "../models/Section";

const initialState: ReduxTypes = {
  isLoading: false,
  kpis: [],
  sections: [],
  token: null,
  fullname: "",
  role: "",
  isAuthenticated: false,
  redirection: "",
  networkErrorMsg: "",
  userId: "",
};

export const AppSlices = createSlice({
  name: "app",
  initialState,
  reducers: {
    set_loading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },

    set_token: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
    set_authenticated: (state, action: PayloadAction<boolean>) => {
      state.isAuthenticated = action.payload;
    },
    set_redirection: (state, action: PayloadAction<string>) => {
      state.redirection = action.payload;
    },
    set_role: (state, action: PayloadAction<string>) => {
      state.role = action.payload;
    },
    set_fullname: (state, action: PayloadAction<string>) => {
      state.fullname = action.payload;
    },
    set_userId: (state, action: PayloadAction<string>) => {
      state.userId = action.payload;
    },
    set_network_error: (state, action: PayloadAction<string>) => {
      state.networkErrorMsg = action.payload;
    },
    set_kpis: (state, action: PayloadAction<KPI[]>) => {
      state.kpis = action.payload;
    },
    set_sections: (state, action: PayloadAction<Section[]>) => {
      state.sections = action.payload;
    },
    set_test: (state, action: PayloadAction<number[]>) => {
      state.testArray = action.payload;
    },
  },
});

export const {
  set_loading,
  set_token,
  set_authenticated,
  set_redirection,
  set_role,
  set_fullname,
  set_network_error,
  set_userId,
  set_sections,
  set_kpis,
  set_test,
} = AppSlices.actions;
export default AppSlices.reducer;
