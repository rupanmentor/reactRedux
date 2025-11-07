import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: [], //starting state of slice
  reducers: {
    //reducer define how to update the state stored in our redux store.
    // syntax: type: (state,action) => {state.value = state.payload}
    // state: data or information that the store holds.(initialstate[])
    //action: it is an object that contains information about what needs to be done with the state.
    //payload: conatins the data necessary for updating the state.
    addTodo: (state, action) => {
      state.push({ id: Date.now(), text: action.payload, completed: false });
    },
    deleteTodo: (state,action)=>{
        return state.filter((ele)=>ele.id !== action.payload);
    }
  },
});

export const {addTodo,deleteTodo} = todoSlice.actions;
export default todoSlice.reducer;