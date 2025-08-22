import { createContext, useContext, useState } from "react";

const TodoContext = createContext();
export const useTodos = () => useContext(TodoContext);

export function TodoProvider({ children }) {
  const [tasks, setTasks] = useState([]);

  const addTask = (text) => setTasks([...tasks, { id: Date.now(), text, done: false }]);
  const toggleTask = (id) =>
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const removeTask = (id) => setTasks(tasks.filter(t => t.id !== id));

  return (
    <TodoContext.Provider value={{ tasks, addTask, toggleTask, removeTask }}>
      {children}
    </TodoContext.Provider>
  );
}
