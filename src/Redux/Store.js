import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./Features/themeSlice"

export const Store = configureStore({
    reducer:{
        themes: themeReducer
    }
})