import React, { useContext, useState } from "react";
import TodoContext from "../../context/TodoContext";

function Todo({ text, isFinished, EditTodo, Finished ,deleteTodo}) {
  const [finished, setFinished] = useState(false);
  const [newtext, setNewText] = useState(text);
  const { todos, setTodo } = useContext(TodoContext);
  const [editing, setIsEditing] = useState(false);
  return (
    <div className="flex gap-2 items-center py-4 px-6">
      
       <input
        type="checkbox"
        checked={isFinished}
        onChange={() => Finished(!isFinished)}
      />

      <span>
        {editing ? (
          <input
            type="text"
            value={newtext}
            className="border px-4 py-2 w-full"
            onChange={(e) => setNewText(e.target.value)}
          />
        ) : (
           newtext
        )}
      </span>
      <div className="flex gap-2 my-2">
        <button
          onClick={() => {{
            setIsEditing(!editing)
               EditTodo(newtext)
          }}
           }
          className="px-4 py-2 text-white rounded-xl  bg-green-200"
        >
          {editing ? "Save" : "Edit"}
        </button>
        <button 
        onClick={deleteTodo}
        className="px-4 py-2 text-white  rounded-xl bg-red-400">
          Delete
        </button>
      </div>
    </div>
  );
}

export default Todo;
