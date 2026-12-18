import { configureStore } from "@reduxjs/toolkit";
import clientsSlice from "./clientSlice"
export const store = configureStore({
    reducer:clientsSlice.reducer
})
