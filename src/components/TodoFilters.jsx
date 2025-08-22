export default function TodoFilters({ filter, setFilter }) {
  return (
    <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "20px" }}>
      <button onClick={() => setFilter("all")} disabled={filter === "all"} style={buttonStyle}>Todas</button>
      <button onClick={() => setFilter("todo")} disabled={filter === "todo"} style={buttonStyle}>Ativas</button>
      <button onClick={() => setFilter("done")} disabled={filter === "done"} style={buttonStyle}>Completas</button>
    </div>
  );
}

const buttonStyle = {
  padding: "8px 12px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  backgroundColor: "#fff",
  cursor: "pointer",
  transition: "all 0.2s"
};
