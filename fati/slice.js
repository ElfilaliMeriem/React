
import { createSlice } from '@reduxjs/toolkit';
import { marques, Ordinateurs, salles } from './data.jsx';

const produitSlice = createSlice({
    name: 'x',

    initialState: {
        liste : Ordinateurs,
        marque: marques[0],
        salle : salles[0],
        ms: {marque:'',salle:""},
        champ:'',
        resultats: []


    },

    reducers: {
        setmarque: (state, action) => {
            state.marque = action.payload;
        }
        ,
        setsalle: (state, action) => {
            state.salle = action.payload;
        },
        setrech:(state,action)=>{
            state.ms=action.payload;

        },
        setresultats: (state, action) => {
            state.resultats = action.payload;}
        ,
        rechercher: (state) => {
    state.resultats = state.liste.filter((x) =>
        x.Marque === state.marque &&
        x.Salle === state.salle
    )
}}}
);

export const { setmarque, setsalle, setresultats, rechercher } = produitSlice.actions;

export default produitSlice;
