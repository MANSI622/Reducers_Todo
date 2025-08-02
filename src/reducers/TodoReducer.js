


function TodoReducer(state, action) {
    
    if(action.type =='add_todo'){
      let nextId = state.length +1;
      return [...state, {
        id:nextId,
        text:action.payload.text,
        isFinished:false,
      }]
    }
    else if(action.type =='edit_todo'){

        const newTodo = state.map(todo =>{
            return todo.id == action.payload.id ? {...todo, text:action.payload.newTodo} :todo
        })

        return newTodo
    }
     else if(action.type =='delete_todo'){
          const newTodo = state.filter(todo =>{
            return todo.id !== action.payload.id 
        })

        return newTodo


    }
     else if(action.type =='finish_todo'){
         const newTodo = state.map(todo =>{
            return todo.id == action.payload.id ? {...todo, isFinished:action.payload.state} :todo
        })
        return newTodo
    }

    return state
}

export default TodoReducer