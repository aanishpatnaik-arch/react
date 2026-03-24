import Card from "./components/Card.jsx";
import "./App.css";

function App() {
  const name = "Aanish";
  const fruits = ["Apple", "Banana", "Mango"];

  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">React + Vite Exercise</p>
        <h1>My AI Journey Begins</h1>
        <h2>Hello {name}</h2>
        <p className="intro">
          This app combines the starter Vite change, JSX variables, array
          mapping, and reusable React components in one page.
        </p>
      </section>

      <section className="panel">
        <h3>JSX Fruit List</h3>
        <ul className="fruit-list">
          {fruits.map((fruit) => (
            <li key={fruit}>{fruit}</li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h3>React Features</h3>
        <div className="card-grid">
          <Card
            title="Component-Based"
            description="Build small UI pieces once, then compose them into larger screens."
          />
          <Card
            title="Declarative"
            description="Describe the UI you want and let React update the DOM when data changes."
          />
          <Card
            title="Fast Feedback"
            description="Vite provides quick startup and hot updates while you develop."
          />
        </div>
      </section>
    </main>
  );
}

export default App;
