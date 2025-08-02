import React, { useReducer, useState } from 'react'
import TodoList from './Components/TodoList/TodoList'
import dummyTodoList from './Components/utils/helper'
import AddTodo from './Components/AddTodo/AddTodo'
import TodoContext from './context/TodoContext'
import TodoReducer from './reducers/TodoReducer'



function App() {
  // const[todos, setTodos] = useState(dummyTodoList)

    const[todos, dispatch]  = useReducer(TodoReducer,[])
  return (
    <div>
      {/* <TodoContext.Provider value ={{todos, setTodos}}> */}
            <TodoContext.Provider value ={{todos, dispatch}}>

       <AddTodo/>
      <TodoList/>
      </TodoContext.Provider>
    
    </div>
  )
}

export default App