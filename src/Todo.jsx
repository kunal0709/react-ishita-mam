

//   // Todo.jsx
// import React, { useEffect, useState } from "react";
// export default function Todo({ todos, setTodos }) {
//   const [text, setText] = useState("")


//     useEffect(()=>{
//       if(editIndex !=-1){
//         setText([...todos, text])
//       }

//     }, [editIndex])
//   function addHandler() {
//     if (text.trim() !== '' && !todos.includes(text)) {
//       setTodos([...todos, text])
//     }
//     else {
//       if (text.trim() === '') {
//         alert("kuch to likh ")
//       }
//       else {
//         alert("bhai same todo mt likh")
//       }
//     }
//     setText('')
//   }

//   return (
//     <div>
//       <input
//         type="text"
//         onChange={(e) => setText(e.target.value)}
//         value={text}
//       />
//       <button onClick={addHandler}>add todo</button>
//     </div>
//   )
// }




    