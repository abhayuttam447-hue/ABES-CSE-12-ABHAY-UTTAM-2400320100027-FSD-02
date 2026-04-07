import React from "react";
import Student from "./students.jsx";
function App(){
  return(
    <div style={{textAlign:"center"}}>
      <h1>props examples</h1>
      <Student name="rahul" age= "20"/>
      <Student name="amit" age= "19"/>
      
    </div>
  );
}
export default App; 