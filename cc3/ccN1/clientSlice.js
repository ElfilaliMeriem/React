import { createSlice } from "@reduxjs/toolkit";
import { Clients } from "./data";
const clientsSlice=createSlice({
    name:"client",
    initialState:{
        listClient:Clients,
        id:0,
        cachee:false
    },
    reducers:{
        RechClient:(state,action)=>{
            state.id=action.payload
        },
        voir:(state,action)=>{
            state.cachee=action.payload
        }
    }
})
export default clientsSlice;
export const {RechClient,voir}=clientsSlice.actions;