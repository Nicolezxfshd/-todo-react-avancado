import TodoItem from "./TodoItem";

export default function TodoList({ tasks, toggleTask, removeTask }) {
  return (
    <ul style={{ listStyle: "none", padding: 0, margin: 0, width: "100%", maxWidth: "400px" }}>
      {tasks.map(task => (
        <TodoItem key={task.id} task={task} toggleTask={toggleTask} removeTask={removeTask} />
      ))}
    </ul>
  );
}
