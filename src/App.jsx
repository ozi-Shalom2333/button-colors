import { useState, useEffect } from "react";
import "./App.css";
import Button from "./Button";

const  App = () => {
  const colors = ["red", "blue", "green", "yellow", "purple", "orange", "pink", "cyan", "brown", "black"];
  const [bgColor, setBgColor] = useState("white");
  const [timer, setTimer] = useState(null);

  const handleColorChange = (color) => {
  if (timer) clearTimeout(timer);
  setBgColor(color);
  const newTimer = setTimeout(() => {
    setBgColor("white");
  }, 10000);
  setTimer(newTimer);
};


  // useEffect(() => {
  //   return () => {
  //     if (timer) clearTimeout(timer);
  //   };
  // }, [timer]);

  // useEffect(()=>{
  //   const call= ()=>{

  //   }

  //   call()
  // })

  return (
    <div className="app-container">
      <h1>Color button card</h1>

      <div className="button-container">
        {colors.map((color, index) => (
          <Button  color= {color}  index= {index} func = {handleColorChange}/>
        ))}
      </div>

      <div className="color-card" style={{ backgroundColor: bgColor }}>
        <p>Current Color: {bgColor}</p>
      </div>
    </div>
  );
}

export default App;