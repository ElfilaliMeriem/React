import { configureStore } from "@reduxjs/toolkit";
import formationSlice from "./formslice";

const store=configureStore({
    reducer:formationSlice.reducer
})
export default store;