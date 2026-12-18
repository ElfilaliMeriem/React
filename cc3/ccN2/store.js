import { configureStore } from "@reduxjs/toolkit";
import OrdinateursSlice from "./ordinateurSlice";
const store = configureStore({
    reducer:OrdinateursSlice.reducer
})
export default store;