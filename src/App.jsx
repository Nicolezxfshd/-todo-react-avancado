import { useState, useMemo } from "react";
import { useTodos } from "./context/TodoContext";
import TodoForm from "./components/TodoForm";
import TodoFilters from "./components/TodoFilters";
import TodoList from "./components/TodoList";

export default function App() {
  const { tasks, toggleTask, removeTask } = useTodos();
  const [filter, setFilter] = useState("all");

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      if (filter === "done") return task.done;
      if (filter === "todo") return !task.done;
      return true;
    });
  }, [tasks, filter]);

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#F8E1E7",
      padding: "20px"
    }}>
      <h1 style={{ marginBottom: "20px" }}>To-Do List</h1>
      <TodoForm />
      <TodoFilters filter={filter} setFilter={setFilter} />
      <TodoList tasks={filteredTasks} toggleTask={toggleTask} removeTask={removeTask} />
    </div>
  );
}

