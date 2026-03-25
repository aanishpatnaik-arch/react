import AutoFocusForm from "./components/AutoFocusForm.jsx";
import CounterPanel from "./components/CounterPanel.jsx";
import Dashboard from "./components/Dashboard.jsx";
import SearchBar from "./components/SearchBar.jsx";
import SecretMessage from "./components/SecretMessage.jsx";
import TodoList from "./components/TodoList.jsx";
import "./App.css";

function App() {
  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">React Day 2</p>
        <h1>State, Props, Events, and Refs</h1>
        <p className="intro">
          This dashboard implements each Day 2 exercise as a small React
          section so you can inspect every concept in one app.
        </p>
      </section>

      <section className="panel">
        <h3>1. Functional Components and Props</h3>
        <p className="section-copy">
          <code>Dashboard.jsx</code> renders three <code>UserProfile</code>
          cards with a string, number, and boolean prop.
        </p>
        <Dashboard />
      </section>

      <section className="panel">
        <h3>2. Managing State with useState</h3>
        <p className="section-copy">
          The counter supports increment, decrement, and reset, and it never
          goes below zero.
        </p>
        <CounterPanel />
      </section>

      <section className="panel">
        <h3>3. Event Handling</h3>
        <p className="section-copy">
          The label updates in real time using <code>onChange</code> and shows
          the current input in uppercase.
        </p>
        <SearchBar />
      </section>

      <section className="panel">
        <h3>4. Conditional Rendering</h3>
        <p className="section-copy">
          The secret message only appears when the checkbox is checked.
        </p>
        <SecretMessage />
      </section>

      <section className="panel">
        <h3>5. Lists and Keys</h3>
        <p className="section-copy">
          The todo list maps an array of four task objects into list items with
          placeholder delete buttons.
        </p>
        <TodoList />
      </section>

      <section className="panel">
        <h3>6. useRef Focus Example</h3>
        <p className="section-copy">
          The first field is automatically focused when the page loads.
        </p>
        <AutoFocusForm />
      </section>
    </main>
  );
}

export default App;
