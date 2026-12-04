import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  role_loader: false,
  product_loader: false,
  auth_loader: false,
};
const loaderSlice = createSlice({
  name: "loader",
  initialState,
  reducers: {
    setRoleLoader: (state, action) => {
      state.role_loader = action.payload;
    },
    setProductLoader: (state, action) => {
      state.product_loader = action.payload;
    },
    setAuthLoader: (state, action) => {
      state.auth_loader = action.payload;
    },
    clearLoader: (state) => {
      state.auth_loader = false;
      state.role_loader = false;
      state.product_loader = false;
    },
  },
});

export const { setAuthLoader, setRoleLoader, setProductLoader, clearLoader } =
  loaderSlice.actions;
export default loaderSlice.reducer;
