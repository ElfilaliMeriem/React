import {createSlice} from "@reduxjs/toolkit";
import {reclamations} from "./data"
const ReclamationSlice=createSlice({
    name:"Reclamation",
    initialState:{
        listReclamations:reclamations,
        id:0,
        idM:0
    },
    reducers:{
        suppremer:(state,action)=>{
            state.listReclamations=state.listReclamations.filter(x=>x.code!=action.payload);
        },
        ajouter:(state,action)=>{
            state.listReclamations.push(action.payload);
        },
        delails:(state,action)=>{
            state.id=action.payload;
        },
        mod:(state,action)=>{
            state.idM=action.payload;
        },
        modifie:(state,action)=>{
            const f = state.listReclamations.find(x=>x.code==state.idM);
            f.sujet=action.payload.sujet;
            f.description=action.payload.description;
            f.service=action.payload.service;
            f.statut=action.payload.statut;
            state.idM=0;
        }
    }
});
export default ReclamationSlice;
export const {suppremer,ajouter,delails,mod,modifie}=ReclamationSlice.actions;