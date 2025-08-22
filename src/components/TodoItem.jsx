export default function TodoItem({ task, toggleTask, removeTask }) {
  return (
    <li style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px",
      marginBottom: "10px",
      borderRadius: "5px",
      backgroundColor: "#fff",
      width: "100%",
      maxWidth: "400px",
      textDecoration: task.done ? "line-through" : "none"
    }}>
      <span>{task.text}</span>
      <div style={{ display: "flex", gap: "5px" }}>
        <button onClick={() => toggleTask(task.id)}>✅</button>
        <button onClick={() => removeTask(task.id)}>❌</button>
      </div>
    </li>
  );
}

