const tasks = [
  { id: 1, task: "Learn React props" },
  { id: 2, task: "Practice useState" },
  { id: 3, task: "Build a search component" },
  { id: 4, task: "Understand useRef" },
];

function TodoList() {
  return (
    <ul className="todo-list">
      {tasks.map((item) => (
        <li key={item.id} className="todo-item">
          <span>{item.task}</span>
          <button type="button" className="button-muted">
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
