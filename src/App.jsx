import { NavLink, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import ReportStatus from "./pages/ReportStatus";

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/">
          <span className="brand-mark">IDBI</span>
          <div>
            <p className="brand-label">Merchant Application</p>
            <h1>Report Dashboard</h1>
          </div>
        </NavLink>

        <nav className="topbar-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-chip nav-chip--active" : "nav-chip"
            }
          >
            Submit Report
          </NavLink>
          <NavLink
            to="/status"
            className={({ isActive }) =>
              isActive ? "nav-chip nav-chip--active" : "nav-chip"
            }
          >
            Check Status
          </NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/status" element={<ReportStatus />} />
        <Route path="/status/:queryId" element={<ReportStatus />} />
      </Routes>
    </div>
  );
}
