import React, { useContext } from "react";
import Todo from "../Todo/Todo";
import TodoContext from "../../context/TodoContext";

function TodoList() {

    // const {todos , setTodos} = useContext(TodoContext)
    const {todos , dispatch} = useContext(TodoContext)

     const EditTodo =(id, newTodo) =>{
        // const newList = todos.map((todo) =>{
        //     return todo.id == id ? {
        //         ...todo,
        //         text :newTodo
        //     } :todo
        // })
        // setTodos(newList)
        dispatch({type:'edit_todo',payload :{id, newTodo}})
     }


     const Finished =(id,state) =>{
        // const newList = todos.map((todo) =>
        //     {
        //         return todo.id == id ?{
        //             ...todo,
        //             isFinished : state
        //         } :todo
        //     })
        //     setTodos(newList)
        dispatch({type:'finish_todo', payload:{id,state}})
     }

     const deleteTodo =(id) =>{
    //    setTodos (todos.filter((todo) => todo.id !==id))
    dispatch({type:'delete_todo', payload:{id}})
     }
  return (
    <div>
      {todos &&
        todos.map((todo) => (
          <Todo 
          key={todo.id}
          text={todo.text} 
          isFinished={todo.isFinished}
          Finished={(state) =>Finished(todo.id, state)}
          deleteTodo ={() =>deleteTodo(todo.id)}
          EditTodo ={(newTodo) =>EditTodo(todo.id,newTodo )}
           />
        ))}
    </div>
  );
}

export default TodoList;
