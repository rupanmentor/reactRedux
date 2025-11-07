import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggletheme } from "./Redux/Features/themeSlice";
import { addTodo } from "./Redux/Features/todoSlice";


const App = () => {
  const [text,setText] = useState("")
  const theme = useSelector((state) => state.themes);
  const todos = useSelector((state)=>state.todos);
  const dispatch = useDispatch();
  
  
  const handleTheme = () => {
    dispatch(toggletheme());
  };
   
  const handleSubmit =() =>{
      if(text.trim()){
        dispatch(addTodo(text))
        setText("");
      }
  }

  return (
    <div>
      <h1>Todo App</h1>
    <input
      type="text"
      value={text}
      onChange={(e)=>setText(e.target.value)}
      placeholder="Enter the todo"
     />
     <button onClick={handleSubmit}>Add Todo</button>
     {todos.map((ele)=>{
      return(
        <div key={ele.id} className="card">
              <h1>{ele.id}</h1>
              <h1>{ele.text}</h1>
              <h1>{ele.completed}</h1>
              <button>Delete</button>
        </div>
      )
     })}
      {/* <button onClick={handleTheme} >
        Switch To {theme === "dark" ? "light" : "dark"}
      </button> */}
    </div>
  );
};

export default App;
