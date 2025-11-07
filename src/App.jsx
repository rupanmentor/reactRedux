import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggletheme } from "./Redux/Features/themeSlice";

const App = () => {
  const theme = useSelector((state) => state.themes);
  const dispatch = useDispatch();
  
  
  const handleTheme = () => {
    dispatch(toggletheme());
  };

  return (
    <div>
      <button onClick={handleTheme} >
        Switch To {theme === "dark" ? "light" : "dark"}
      </button>
    </div>
  );
};

export default App;
