import React,{useState} from "react";
function App(){
  const[status, setStatus]= useState(0);
  return(
    <div style = {{textAlign:'center', marginTop:'50px'}}>
      <h1>mutiple conditions</h1>
      <button onClick={()=> setStatus(1)}> show student</button>
      <button onClick={()=> setStatus(2)}> show teacher</button>
      <button onClick={()=> setStatus(3)}> show admin</button>
      <hr/>

      {status ==1 ? (
        <h2>welcome student</h2>
      ) :status ==2 ? (
        <h2>welcome teacher</h2>
      ):status ==3 ? (
        <h2>welcome admin</h2>
      ):(
        <h2>please select role</h2>
      )}

    </div>
  );
}
export default App; 