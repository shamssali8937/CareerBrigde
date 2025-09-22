// src/Redux/Store.js
import { configureStore } from "@reduxjs/toolkit";
import signupReducer from "./Slice/signupSlice";   // ✅ import reducer

const store = configureStore({
  reducer: {
    signup: signupReducer,
  },
});

export default store;
