import logo from './logo.svg';
import './App.css';
import Counter from './components/Counter';
import Valuse from './components/Valuse';
import Loops from './components/Loops';
import ChildrenConp from './components/ChildrenConp';
import ParentMsg from './components/ParentMsg';
import LifeCycle from './components/LifeCycle';
import Vip from './components/Vip';
import Colors from './components/Colors';
import { useState } from 'react';

function App(p) {
    const [btnColor,serBtnColor]= useState("white")
    const changeColor=(bcolor)=>{serBtnColor(bcolor)}
  return (
    <div className="App">
     <h1 style={{background:btnColor}}>ברוך הבא לחילוף הצבעים</h1> 
      <Colors changeColor ={changeColor}/>
     {/* <Vip/>
     <hr/>
     <LifeCycle/>
     <hr/>
     <ParentMsg/>
     <hr/>
     <ChildrenConp txt ="hello">
      <h3>text from aoo.js</h3>
     </ChildrenzConp >
     {/* <ChildrenConp>
      <h3>like inner html from app.js</h3>
     </ChildrenConp> */}
         {/* <hr></hr>
     <Loops/>
     <hr></hr>
     <Valuse/>
     <hr></hr>
      <Counter/> */} 
    </div>
  );
}

export default App;
