import { createSlice } from "@reduxjs/toolkit";

const userDetailSlice=createSlice({
    name:"userDetail",
    initialState:{
        user:{},
        provider:{}
    },
    reducers:{
        setUser:(state,action)=>{
            state.user=action.payload
        },
        setProviderDetail:(state,action)=>{
            state.provider=action.payload
        }
    }
});

export const { setUser, setProviderDetail } = userDetailSlice.actions;
export default userDetailSlice.reducer;