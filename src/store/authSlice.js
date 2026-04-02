import { createSlice } from '@reduxjs/toolkit';
const initialState = {
  admin: JSON.parse(localStorage.getItem('admin')) || null,
  isAuthenticated: !!localStorage.getItem('admin'),
};
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginAdmin: (state, action) => {
      state.admin = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem('admin', JSON.stringify(action.payload));
    },
    logoutAdmin: (state) => {
      state.admin = null;
      state.isAuthenticated = false;
      localStorage.removeItem('admin');
    },
  },
});
export const { loginAdmin, logoutAdmin } = authSlice.actions;
export default authSlice.reducer;
