import {createSlice} from '@reduxjs/toolkit';
import {formations,domaines,niveaux} from "./data"
const formationSlice = createSlice({
    name:"Formation",
    initialState:{
        listFormation : formations,
        domaine:domaines[0],
        niveaux:niveaux[0],
        choix:[]
    },
    reducers:{
        rechercheFormation:(state,action)=>{
            state.domaine=action.payload.domaine;
            state.niveaux=action.payload.niveaux
        },
        addFormation:(state,action)=>{
            state.listFormation.push(action.payload)
        },
        info:(state,action)=>{
            state.choix.push(action.payload)
        }
    }
})
export default formationSlice;
export const {rechercheFormation,addFormation,info}=formationSlice.actions;