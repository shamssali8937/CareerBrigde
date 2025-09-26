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
    }
});

export const {addAppliedJobs,resetJobs} =appliedJobSlice.actions;

export default appliedJobSlice.reducer;