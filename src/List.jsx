
// // List.jsx
// import React, { useState } from 'react'

// export default function List({ todos, setTodos,  setEditIndex, editIndex }) {

//   const [deletedTodos, setDeletedTodos] = useState([])
//   const [isShow, setIsShow] = useState(false)

//     function deleteHandler(index) {
//         let newTodos = [...todos]
//         let deletedTodo = newTodos[index]   // direct ek element nikal liya
//         newTodos.splice(index, 1)           // remove todo

//         setTodos(newTodos)
//         setDeletedTodos([...deletedTodos, deletedTodo])
//     }

//   function restoreHandler(index) {
//     let newDeletedTodos = [...deletedTodos]
//     let restoreTodo = newDeletedTodos[index]  // jo restore karna hai
//     newDeletedTodos.splice(index, 1)          // delete list se hata diya

//     setDeletedTodos(newDeletedTodos)
//     setTodos([...todos, restoreTodo])         // wapas active todos me daal diya

    
//   }
//                   function  restoreAll(){
//                         setTodos([...todos, ...deletedTodos])
//                         setDeletedTodos([])
//                   }

      
//   return (     
//     <div>
//       {
//         todos.length > 0 ?
//           todos.map((todo, index) => {
//             return (
//               <li key={index}>
//                 {todo}
//                 <button onClick={() => deleteHandler(index)}>Delete</button>
//               </li>
//             )
//           })
//           : <p>no todo added</p>
//       }

//       <button onClick={() => setIsShow(!isShow)}>
//         {isShow ? "Hide Deleted" : "Show Deleted"}
//       </button>

//         <button onClick={restoreAll}>Restore All</button>
//       {
//         isShow && deletedTodos.length > 0 &&
//         <ul>
//           {
//             deletedTodos.map((d, i) =>
//               <li key={i}>
//                 {d}
//                 <button onClick={() => restoreHandler(i)}>Restore</button>
//               </li>
//             )
//           }
//         </ul>
//       }
//     </div>
//   )
// }
