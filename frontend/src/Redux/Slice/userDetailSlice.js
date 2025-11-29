import { createSlice } from "@reduxjs/toolkit";

const userDetailSlice=createSlice({
    name:"userDetail",
    initialState:{
        user:{},
        provider:{},
        seeker:{}
    },
    reducers:{
        setUser:(state,action)=>{
            state.user=action.payload
        },
        setProviderDetail:(state,action)=>{
            state.provider=action.payload
        },
        setSeekerDetail:(state,action)=>{
            state.seeker=action.payload
        },
        resetUserDetail: (state) => {
         state.user = {};
         state.provider = {};
         state.seeker = {};
       }
    }
});

export const { setUser, setProviderDetail, setSeekerDetail, resetUserDetail} = userDetailSlice.actions;
export default userDetailSlice.reducer;