import { useState } from "react";
import { useTodoStore } from "./zustand/todo";


function App() {
  const [text, setText] = useState("");
  const {
    todos,
    addTodo,
    deleteTodo,
    toggleTodo
  } = useTodoStore();

  const add = () => {

    if(text.trim() === ""){
      return;
    }
    addTodo(text);
    setText("");
  };

  return (
    <div>
      <h1>Todo List</h1>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={add}>
        Добавить
      </button>
      {
        todos.map((item) => (
          <div key={item.id}>
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => toggleTodo(item.id)}
            />

            <span>
              {
                item.completed
                  ? <del>{item.text}</del>
                  : item.text
              }
            </span>
            <button
              onClick={() => deleteTodo(item.id)}
            >
              Удалить
            </button>
          </div>
        ))
      }
    </div>
  );
}

export default App;