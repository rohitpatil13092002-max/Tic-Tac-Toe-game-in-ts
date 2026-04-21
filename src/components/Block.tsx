import React from "react";
 interface Blockprops {
  value:string | null ;
  onclick:()=>void;
 }

const Block: React.FC<Blockprops> = ({value, onclick} ) =>{
 
 return(
  <>
  <div className="block" onClick={onclick}>{value}</div>
  </>
 )
 
}
export default Block; 