// src/Redux/Store.js
import { configureStore } from "@reduxjs/toolkit";
import signupReducer from "./Slice/signupSlice";   // ✅ import reducer
import appliedJobsReducer from "./Slice/appliedJobSlice"
const store = configureStore({
  reducer: {
    signup: signupReducer,
    appliedJobs:appliedJobsReducer
  },
});

export default store;
