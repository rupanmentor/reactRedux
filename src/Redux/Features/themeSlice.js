import { createSlice } from "@reduxjs/toolkit";

const themeSlice = createSlice({
    name: "theme",
    initialState: "light", //default theme
    reducers:{
        toggletheme : (state) =>(state ==="light" ? "dark" : "light")
    }
})

export const {toggletheme} = themeSlice.actions;
export default themeSlice.reducer;