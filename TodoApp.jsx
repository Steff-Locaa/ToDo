import React, { useState, useEffect } from "react";

function TodoApp() {
  // 🔹 Carica dal localStorage
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("todo-items");
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | completed

  const handleChange = (e) => setText(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim().length === 0) return;

    const newItem = {
      id: Date.now(),
      text,
      completed: false,
    };

    setItems((prev) => [...prev, newItem]);
    setText("");
  };

  // 🔹 Salva nel localStorage ogni volta che cambia la lista
  useEffect(() => {
    localStorage.setItem("todo-items", JSON.stringify(items));
  }, [items]);

  // 🔹 Elimina un elemento
  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  // 🔹 Contrassegna completato/non completato
  const handleToggle = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  // 🔹 Filtra la lista in base al filtro selezionato
  const filteredItems = items.filter((item) => {
    if (filter === "active") return !item.completed;
    if (filter === "completed") return item.completed;
    return true; // all
  });

  return (
    <div>
      <h3>TODO</h3>

      {/* 🔸 Filtro */}
      <div style={{ marginBottom: "10px" }}>
        <button
          onClick={() => setFilter("all")}
          style={{ fontWeight: filter === "all" ? "bold" : "normal" }}
        >
          Tutti
        </button>
        <button
          onClick={() => setFilter("active")}
          style={{
            marginLeft: "10px",
            fontWeight: filter === "active" ? "bold" : "normal",
          }}
        >
          Attivi
        </button>
        <button
          onClick={() => setFilter("completed")}
          style={{
            marginLeft: "10px",
            fontWeight: filter === "completed" ? "bold" : "normal",
          }}
        >
          Completati
        </button>
      </div>

      {/* 🔸 Lista filtrata */}
      <TodoList
        items={filteredItems}
        onDelete={handleDelete}
        onToggle={handleToggle}
      />

      {/* 🔸 Form per aggiungere nuove attività */}
      <form onSubmit={handleSubmit}>
        <label htmlFor="new-todo">Cosa bisogna fare?</label>
        <input
          id="new-todo"
          onChange={handleChange}
          value={text}
          placeholder="Scrivi un'attività..."
        />
        <button>Aggiungi #{items.length + 1}</button>
      </form>
    </div>
  );
}

function TodoList({ items, onDelete, onToggle }) {
  return (
    <ul>
      {items.length === 0 && <p>Nessuna attività da mostrare</p>}
      {items.map((item) => (
        <li
          key={item.id}
          style={{
            textDecoration: item.completed ? "line-through" : "none",
          }}
        >
          <input
            type="checkbox"
            checked={item.completed}
            onChange={() => onToggle(item.id)}
          />{" "}
          {item.text}
          <button
            onClick={() => onDelete(item.id)}
            style={{ marginLeft: "10px" }}
          >
            ❌
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TodoApp;
