import { configureStore } from "@reduxjs/toolkit";
import ProduitSlice from "./prodSlice";
const store=configureStore({
    reducer:ProduitSlice.reducer
})
export default store;