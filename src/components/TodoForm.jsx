import { useState } from "react";
import { useTodos } from "../context/TodoContext";

export default function TodoForm() {
  const [input, setInput] = useState("");
  const { addTask } = useTodos();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    addTask(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px", marginBottom: "20px", width: "100%", maxWidth: "400px" }}>
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Nova tarefa"
        style={{ flex: 1, padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
      />
      <button type="submit" style={{ padding: "10px 15px", borderRadius: "5px", border: "none", backgroundColor: "#D4F1F4", cursor: "pointer" }}>Adicionar</button>
    </form>
  );
}
  