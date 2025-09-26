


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






    
  //@!todo

    //  import React, { useState } from 'react'
    //  function App() {
    //    const [name,setName] =useState("")
    //      const [list ,setLits]=useState([])
    //              function addhandler(){
    //               if(name.trim() !==''){
    //                 setLits([...list,name])
    //                 setName("")
    //               }
    //              }
    //    return (
    //      <div>
            
    //          <input type="text"  value={name}  onChange={(e)=> setName(e.target.value)}/>
    //          <button  onClick={addhandler}>add</button>

    //           <ul>
    //             {list.map((item,index)=>{
    //              return  <li key={index}> {item}</li>
    //             })}
    //           </ul>
    //      </div>
    //    ) 
    //  }
    //  export default App





   // !Todos

  // import React, { useState } from 'react'
         
        

  // function App() {
  //      const [name, setName]=    useState('')
  //        const [list,setList]=useState([])
  //   console.log(<button></button>)
  //            function addhandler(){
  //             if(  name.trim()!==""){
  //               setList([...list, name])
  //             setName(" ")
  //             }
  //            }

  //              function deletehandler(index){
  //                     let newlist=[...list]
  //                     newlist.splice(index,1)
  //                    setList(newlist)
  //              }

  //               function edit(){

  //               }
        

  //   return (
  //     <div>
  //         <input type="text"      value={name}    onChange={(e)=>setName (e.target.value)} />
  //         <button  onClick={addhandler}>Add</button>



  //         <ul>
  //            {
  //           list.map((item,index)=>(
  //             <li key={index}>{item}<button onClick={deletehandler}>delete</button></li>
  //           ))
              
            
          
  //            }
  //         </ul>
  //     </div>

      
  //   )
  // }
  
  // export default App
  










  //  @!Redcuer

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
  
