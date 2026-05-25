
import { useState } from "react";

interface Todo {
    id: number;
    text: string;
    done: boolean;
}


const Todo = () => {

    const [todos, setTodos] = useState<Todo[]>([])
    const [input, setInput] = useState("")
    const [done,setDone] = useState(false)

    function changeInput(e: React.ChangeEvent<HTMLInputElement>) {
        
        setInput(e.target.value)
    }

    const addTodo = () => {
      const addedTodo = {text:input, id: Math.random(), done: done}
      setTodos ([...todos, addedTodo])

      setDone(false)
      setInput("")
    }

    

  return (
    <div>
      <input type="text" value={input} onChange={(e)=>changeInput(e)}/>
      <button className={done? "bg-green-300": "bg-red-300"} onClick={()=>setDone(!done)}>done</button>
      
      <button onClick={()=>addTodo()}>Add</button>
      {todos.map((todo)=> <p key={todo.id}>
        {todo.text} /
        {todo.done? "done":"not Done"}
      </p>
      )}


      
    </div>
  )
}

export default Todo