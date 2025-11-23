import { createSlice } from "@reduxjs/toolkit";

const userDetailSlice=createSlice({
    name:"userDetail",
    initialState:{
        user:{}
    },
    reducers:{
        setUser:(state,action)=>{
            state.user=action.payload
        }
    }
});

export const { setUser } = userDetailSlice.actions;
export default userDetailSlice.reducer;