// src/Redux/Store.js
import { configureStore } from "@reduxjs/toolkit";
import signupReducer from "./Slice/signupSlice";   // ✅ import reducer
import appliedJobsReducer from "./Slice/appliedJobSlice"
import userDetailReducer from "./Slice/userDetailSlice"
const store = configureStore({
  reducer: {
    signup: signupReducer,
    appliedJobs:appliedJobsReducer,
    userDetail:userDetailReducer
  },
});

export default store;
