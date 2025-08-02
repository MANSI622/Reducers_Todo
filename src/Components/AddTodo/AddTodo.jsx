

import React, { useContext, useState } from 'react'
import TodoContext from '../../context/TodoContext'

function AddTodo() {
//   const  {todos, setTodos} = useContext(TodoContext)
  const  {todos, dispatch} = useContext(TodoContext)

  const[text, setText] = useState("")

  const AddTodo =(text) =>{
    // let nextId = todos ? (todos[todos.length -1].id +1):0;
    // setTodos((prev) =>[...prev, {
    //     id:nextId,
    //     text:text,
    //     isFinished:false,
    // }])
  dispatch({type :"add_todo", payload:{text}})
    setText("");

  }


  return (
    <div className='flex gap-2 py-6 px-6'>

        <input 
        placeholder='add next todo'
        className='w-full px-2 py-2 border focus:outline-none'
        name ="text"
        value={text}
        onChange={(e) =>setText(e.target.value)}
        />

        <button
        onClick={() =>AddTodo(text)}
         className='px-2 py-2 bg-yellow-500 rounded-xl'>Submit</button>
    </div>
  )
}

export default AddTodo