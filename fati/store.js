import { configureStore } from "@reduxjs/toolkit";
import  produitSlice  from "./slice.js";
export const store = configureStore({
    reducer: produitSlice.reducer
});