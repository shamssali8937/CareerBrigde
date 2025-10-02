import { createSlice } from "@reduxjs/toolkit";


const appliedJobSlice=createSlice({
    name:"appliedJobs",
    initialState:{
        applications:[],
    },
    reducers:{
        addAppliedJobs:(state,action)=>{
          state.applications.push(action.payload);
        },
        resetJobs:(state)=>{
          state.applications=[];
        },
        hideJob: (state, action) => {
         const idx = state.applications.findIndex(app => app.appliedID === action.payload);
         if (idx > -1) {
           state.applications[idx].ishide = true;
         }
       }
    }
});

export const {addAppliedJobs,resetJobs,hideJob} =appliedJobSlice.actions;

export default appliedJobSlice.reducer;