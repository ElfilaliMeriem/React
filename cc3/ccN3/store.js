import { configureStore } from "@reduxjs/toolkit";
import ReclamationSlice from "./slice"
const store = configureStore({
    reducer:ReclamationSlice.reducer
});
export default store;