import { createSlice } from "@reduxjs/toolkit";
import { produits } from "./data";
const ProduitSlice=createSlice({
    name:"Gestion des produit",
    initialState:{
        listPr:produits,
        rechNom:"",
        id:0,
    },
    reducers:{
        rechProduit:(state,action)=>{
            state.rechNom=action.payload;
        },
        AjouterProduit:(state,action)=>{
            state.listPr.push(action.payload);
        },
        suppProduite:(state,action)=>{
            state.listPr=state.listPr.filter(x=>x.code!=action.payload);
        },
        mdId:(state,action)=>{
            state.id=action.payload;
        },
        modifieProduit:(state,action)=>{
            state.listPr=state.listPr.map(x=>(x.code==state.id)?{...x,nom:action.payload.nom,prix:action.payload.prix}:x)
        }
    }
})
export default ProduitSlice;
export const {rechProduit,AjouterProduit,suppProduite,mdId,modifieProduit}=ProduitSlice.actions;
