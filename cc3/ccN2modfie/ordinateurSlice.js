import { createSlice } from "@reduxjs/toolkit";
import { Ordinateurs } from "./data";
const OrdinateursSlice=createSlice({
    name:"Ordinateurs",
    initialState:{
        listOrdinateurs:Ordinateurs,
        Marque:"",
        Salle:"",
        choix:[] 
    },
    reducers:{
        RechMarqSalle:(state,action)=>{
            state.Marque=action.payload.marque;
            state.Salle=action.payload.salle;
        },
        rechIntitule:(state,action)=>{
            state.choix.push(action.payload)
        },
        addOrdinateur:(state,action)=>{
            state.listOrdinateurs.push(action.payload)
        }
    }
})
export default OrdinateursSlice;
export const {RechMarqSalle,rechIntitule,addOrdinateur}=OrdinateursSlice.actions