// import Nav, { Button } from "./Nav";

// import React, { useEffect, useState } from "react";

// import { useEffect, useState } from "react";

//    export default function App() {
//     function getData(...val){
//         console.log(val);

//     }
// return (
//     <div>
// <Nav    name="kk"  getData={getData}/>
// <Nav name="kunal"   getData={getData}/>
// <Button/>
// </div>
// )
// }

// export default function App(){
// return (
// <div>
// <button  name="about"/>
// <button  name="home"/>
// <button  name="heelo"/>
// </div>
// )
// }

// //Render=> code ko browser par chlana

//////////////////////////////////////////////////////////////////////

//hooks

//   export default function App(){
//     const [count,setCount]= useState(1)
//     console.log(count);

//           function decrement(){
//                 setCount(()=>count-1)
//           }

//                  function reset(){
//                 setCount(0)
//           }

//                 function increment(){

//                   setCount(()=>count+1)

//                     //   console.log(count);
//                     //   setCount( ()=>count+30)
//                     //    console.log(count);
//                     //    setCount(()=>count+4)  //last wala hi update hoga isko bolte hai update batching
//                     //     console.log(count);
//                 }
//      return(
//         <div>
//             {count}
//            <button onClick={increment}>increment</button>
//            <button onClick={reset}>reset</button>
//            <button onClick={decrement}> decrement</button>
//         </div>
//      )
// }
///////////////////////////////////////////////////////

//hooks

//  import {useState} from 'react'

//  export  default function App(){
//     const [text,setText]=useState('')
//     console.log(text);
//     function ShowAlert(){
//         if(text.trim().length !=""){
//             alert(`welcome ${text}`)
//             setText("")
//         }  else{
//             alert("space not allowed")
//         }
//     }
//     return(
//         <div>
//             <input type="text"  onChange={(e)=>setText(e.target.value) }/>
//             <button onClick={ShowAlert}>set</button>
//         </div>
//     )
//  }

///////////////////////////////////////////////////////////

//    function App(){
//     let user="kunal"
//      console.log(user);

//            let ChangeUser=()=>{
//             let user="kuku"
//             console.log(user);
//        }
//     return   (

//         <div>
//                <div> hello user {user}</div>
//              <button onClick={ChangeUser}>click </button>
//          </div>
//     )
//    }
//  export default App

// hooks

// Q@ += useState ka use component ke andar data ko store aur update karne ke liye hota hai.
// Har baar jab state change hoti hai, component re-render hota hai.

// import react, { useState } from "react"

//   function set(){

// const  [a, setA]=useState(1)
//    return (
//     <div>
//          <button onClick={ (()=> (setA+2))}>click</button>
//          <p>value of is {a}</p>
//     </div>
//    );

//   }
//   export default set

// //Q2
//  import { useState } from "react";

// export default function Button(){
//   const [name,setName]=useState()

//    return (<div>
//        <input type="text" value={name} onChange={(e)=>setName(e.target.value)} />

//        <button onClick={function (){
//          alert(`welcome${name}`)
//         } }>set name</button>
//        </div>)
// }

// Q!useEffect

// Side effects matlab aisi cheezein jo component ke normal
// render cycle ke bahar hoti hain, jaise:
// API call karna (data fetch karna)
// DOM manipulate karna (document title badalna,
// event listener lagana)
// Timer chalana (setTimeout, setInterval)
// LocalStorage se data lena/daalna
// Ye sab direct render ke sath nahi hote,
//  isiliye React ne inke liye useEffect hook banaya.

// export default function App(){
//     useEffect(()=>{
//       console.log("useEffect work");
//     },[])  //[] (empty dependency array) ka matlab: ye code sirf ek baar
//           //  chalega, jab component pehli baar render hoga.

//      const [count,setCount]=useState(0) //1 Pehla value = variable ka current value.
//                                          //2 Dusra value = function jo value ko update karta hai.
//     const [setCounts,setCounting]=useState(10)
//     const [text,setText]=useState("")
//      console.log(count);

//     return(
//         <div>app
//           <button onClick={()=>setCount(count+1)}>inc</button>
//            <button onClick={()=>setCounting(setCounts+1)}>increment</button>
//             <button onClick={()=>setText(text+1)}>click me </button>
//           {/* {page re render ke liye} */}
//           {count} {/* Screen {pe count} ka value dikhata hai. */}

//           {/* Jab tum inc button click karoge, ye value update ho
//           jayegi (aur page re-render hoga).  */}
//           </div>
// )
// }

// import react, {useEffect} from "react"

// export default function App(){
//      useEffect(()=>{
//      console.log("heelo");
//      },[])
//      return(
//      <div>app</div>
//      )
// }

//Q @
// import React, { useEffect, useState } from 'react'

// export default function App() {

//      useEffect(()=>{
//           console.log("heelo riya");

//      },[])
//         const [ set, setCount]=useState(0)
//   return (
//     <div>
//        {set}
//      <button onClick={()=>setCount(set+1)}>increce</button>

//     </div>
//   )
// }

// Q! useffect

// import React, { useEffect, useState } from 'react'

// function App() {

//        const [count,setCount]=  useState(0)
//          const [total,setTotal]=useState(1)

//           useEffect(()=>{
//                 alert("varsha rawat plase wait ")
//                console.log("heeelo");
//           },[count] )
//           function Hand(){
//            setCount( count+1)
//                }
//                  function Total(){
//                     setTotal( total+1)
//                  }
//      return (
//        <div>
//              <button onClick={Hand}>click</button>
//               {count}
//                <button onClick={Total}>Dawo</button>
//                {total}
//        </div>
//      )
//    }

//    export default App

//useReducer

// import React, { useReducer } from 'react'

//   function redcuer(state,action){
//        switch(action.type){
//         case "inc":
//           return {count:state.count+1}

//             case "dec":
//               return{count:state.count-1}

//               case "reset":
//                 return{count:0}

//                 default : return state
//        }
//   }
// function App() {

//    const [state,dispatch]=useReducer(redcuer,{count:0})
//   return (
//     <div>
//          <h2>count: {state.count}</h2>
//          <button onClick={()=>dispatch({type:"inc"})}> inc</button>
//          <button onClick={()=> dispatch({type:"dec"})}>dec</button>
//             <button onClick={()=>dispatch({type:"reset"})}>reset</button>
//     </div>
//   )
// }

// export default App

//Q! cleanup function

// import React,  {useState, useEffect}from 'react'

// function App() {
//         const [count, setCount]=useState()
//           useEffect(()=>{
//                let intervalID=setInterval(() => {
//                       console.log("heelo");
//                },3000);
//                return()=>{
//                 clearInterval(intervalID)
//                }
//           })
//   return (
//     <div>
//         <button onClick={()=>setCount(count)}>click</button>
//     </div>
//   )
// }
// export default App

//Todo app

// import React, { useState } from 'react'

// import Todo from './Todo'
// import List from './List'

// const App = () => {
//     const [todos,setTodos]=useState([])
//   return (
//     <div>
//       <Todo todos={todos} setTodos={setTodos}/>
//       <Todo  todos={todos} setTodos={setTodos}/>
//          <List todos={todos}/>
//     </div>
//   )
// }
// export default App

// chatGpt

// // App.jsx
// import React, { useState } from 'react'
// import Todo from './Todo'
// import List from './List'

// const App = () => {
//   const [todos, setTodos] = useState([])  //Yaha todos ek state hai jo array ke form me sabhi todo items store karega.
//                                            //👉 setTodos usko update karne ka function hai.
//                                           // Initially empty array hai → [].

//     const [editIndex,setEditIndex]= useState(-1)
//   return (
//     <div>
//       <Todo todos={todos} setTodos={setTodos} />
//       <List todos={todos} setTodos={setTodos} />
//     </div>
//    // App component ke andar dono child components (Todo, List) render ho rahe hain.
//   // Dono ko todos aur setTodos props ke form me bhej diye taki wo parent ki state ke saath kaam karein.
//   )
// }

// export default App

// import React, { useReducer } from 'react'
//      import reducerFn from "./reducer"
//      import initialState from "/.initialState"
// function App() {

//     const [state,dispatch]= useReducer(reducerFn,initialState)
//   return (
//     <div>
//             {state.count}
//                <button  onClick={()=>{
//                 setToggle(!toggle)
//                }}> switch</button>
//                <Card toggle={toggle}/>
//     </div>
//   )
// }

// export default App

//    //useContext

//   import React, { useContext, useState } from 'react'
// import Cards from './components/cards'
// import Mycontext from './Context/MyContext'
// import Nav from './Nav'

//   function App() {
//     const [toggle ,setToggle]=useContext(Mycontext)

//     return (

//       <div>

//             <Nav/>
//             <div className={toggle ?"day":"night"}> hello world</div>

//  </div>
//     )
//   }

//   export default App

//Router-Dom

//import React, { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import RoutesNav from "./Routes/RoutesNav";
import Home from "./Routes/Home";
import Contact from "./Routes/Contact";
import About from "./Routes/About";
import Men from "./Routes/Men";
import Kids from "./Routes/kids";
import KidsSeaction from "./Routes/KidsSeaction";
import WomenSection from "./Routes/WomenSection";
import Women from "./Routes/Women";
import Products from "./Routes/Products";
import { createContext } from "react";
import { useState, useEffect } from "react";
import Adtocart from "./Routes/CartCom";

function App() {
  const ProductsCreate = createContext();
  const [productsList, setproductslist] = useState([]);

  useEffect(() => {
    async function GetData() {
      let res = await fetch("/productsData.json");
      let data = await res.json();
      console.log(data);
    }
    GetData();
  }, []);

  const productscontext = createContext();
  return (
    <div>
      <RoutesNav />
      <productscontext.Provider value={productsList}>
        <Routes>
          <Route path="/Home" element={<Home />} />
          <Route path="/Men" element={<Men />} />
          <Route path="/Men/:category" element={<Men />} />

          <Route path="/kids" element={<Kids />} />
          <Route path="/kids/:seaction" element={<KidsSeaction />} />
          <Route path="kids/:section/id" element={<Products />} />

          <Route path="/Women" element={<Women />} />
          <Route path="/Women/:section" element={<WomenSection />} />

          <Route path="/Contact" element={<Contact />} />
          <Route path="/About" element={<About />} />
          <Route path="/CartCom" element={<Adtocart/>}/>
        </Routes>
      </productscontext.Provider>

      {/* </Context.provider> */}
    </div>
  );
}

export default App;
