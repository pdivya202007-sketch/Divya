import './App.css';
import React, { useState } from 'react';
import { useTodo } from './todoProvider';
// import { router,routes,link} from React;

function Home() {
  const [text,SetText]=useState("");
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodo();
  
  const submitHandler=(e)=>{
    e.preventDefault();
    if(!text.trim()) return;
    addTodo(text);
    SetText("");
  };

  return (
    <div style={{padding:"20px"}}>
      <h3>ToDo List</h3>
      <form onSubmit={submitHandler}>
        <label>Enter task</label>
        <br/>
        <input 
        type="text"
        value={text}
        onChange={(e)=>SetText(e.target.value)}
        />
        <br/>
        <button >Add</button>
        </form>
        <ul>
        {todos.map((todo) => (
          <li key={todo.id} >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span>
              {todo.text}
            </span>
                 <button  onClick={()=>deleteTodo(todo.id)}>X</button>
            </li>
        ))
          }
        </ul>
   </div>
  );
}

export default Home;

// function App()
// {
//     return(
//         <nav> 
//         <link to = "/" ></link>
//         </nav>
        
//         <Routes>
//             <Route path="/" element={<Ammu/>}/>
//             </Routes>
//             </>
    
//     );
// }