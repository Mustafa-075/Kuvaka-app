import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null, // { phone, country }
  otp: null,
  otpSent: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    sendOtp: (state, action) => {
      const otpCode = String(Math.floor(100000 + Math.random() * 900000));
      state.otp = otpCode;
      state.otpSent = true;
      console.log('Simulated OTP:', otpCode); // for demo
    },
    verifyOtp: (state, action) => {
      if (action.payload.otp === state.otp) {
        state.user = {
          phone: action.payload.phone,
          country: action.payload.country,
        };
        state.otp = null;
        state.otpSent = false;
      }
    },
    logout: (state) => {
      state.user = null;
      state.otp = null;
      state.otpSent = false;
    },
  },
});

export const { sendOtp, verifyOtp, logout } = authSlice.actions;
export default authSlice.reducer;
