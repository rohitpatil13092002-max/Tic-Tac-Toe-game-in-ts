
import {  useState } from 'react'
import './App.css'
 import Block from './components/Block'
function App() {
  
  const [state,setState] = useState(Array(9).fill(null))
  console.log("state", state)
  return (
    <>
    <div className='board'>
<div className='row'>
    <Block/>
    <Block/>
    <Block/>
   </div>
    <div className='row'>
      <Block/>
      <Block/>
      <Block/>
    </div>
     <div className='row'>
      <Block/>
      <Block/>
      <Block/>
     </div>
    </div>
   
       
    </>
  )
}

export default App
