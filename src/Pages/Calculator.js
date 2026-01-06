import React from "react";
import { useState } from "react";
function Calculator() {
  const [button, setButton] = useState("");
  const [value, setValue] = useState("");

  let handleSubmit = (event) => {
    event.preventDefault();
  };
  let handleChange = (e) => {
    e.preventDefault();
  };

  return (
    <div>
      <div className="font-bold flex justify-center align-center">
        <form>
         <div className="pt-28">
            <input type="text" className=" h-10 w-full"/>  
         </div>
         <div className=" "> 
          <div className="bg-stone-200 p-11 grid grid-cols-4 md:grid-cols-4 w-96 h-96">
            <button className="flex  p-2 rounded-lg "> AC </button>
            <button className="flex p-1 rounded-lg"> / </button>
            <button className="flex p-1 rounded-lg"> % </button>
            <button className="flex p-1 rounded-lg"> ÷ </button>
            <button className="flex p-1 rounded-lg"> 7 </button>
            <button className="flex p-1 rounded-lg"> 8 </button> 
            <button className="flex p-1 rounded-lg"> 9 </button>
            <button className="flex p-1 rounded-lg"> × </button>
            <button className="flex p-1 rounded-lg"> 4 </button>
            <button className="flex p-1 rounded-lg"> 5 </button>
            <button className="flex p-1 rounded-lg"> 6 </button>
            <button className="flex p-1 rounded-lg"> - </button>
            <button className="flex p-1 rounded-lg"> 1 </button>
            <button className="flex p-1 rounded-lg"> 2 </button>
            <button className="flex p-1 rouned-lg"> 3 </button>
            <button className="flex p-1 rouned-lg"> + </button>
            <button className="flex p-1 rounded-lg">  </button>
            <button className="flex p-1 rounded-lg"> 0 </button>
            <button className="flex p-1 rounded-lg"> . </button>
            <button className="flex p-1 rounded-lg"> = </button> 
            
            
          </div>
          </div>
        </form>
        
      </div>
      
      </div>
      
    
  );
}

export default Calculator;
