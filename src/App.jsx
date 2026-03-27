import { useState } from "react";
import "./App.css";

const initialForm = {
  fullName: "",
  password: "",
};

function App() {
  const [formData, setFormData] = useState(initialForm);
  const [submittedData, setSubmittedData] = useState(null);
  const [validationError, setValidationError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValidationError("");

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    
    // Validation: Check if fields are filled
    if (!formData.fullName.trim()) {
      setValidationError("Full Name is required!");
      return;
    }
    if (!formData.password.trim()) {
      setValidationError("Password is required!");
      return;
    }
    
    setValidationError("");
    setSubmittedData(formData);
  };

  return (
    <main className="page-shell">
      <section className="form-panel">
        <div className="hero-copy">
          <p className="eyebrow">New React Repo</p>
          <h1>Styled Login Form</h1>
          <p>
            Fill out the form and submit it to see the exact values entered by
            the user.
          </p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {validationError && (
            <div className="validation-error">
              {validationError}
            </div>
          )}

          <label>
            Full Name
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </label>

          <button type="submit">Submit Form</button>
        </form>
      </section>

      <section className="result-panel">
        <h2>Submitted Data</h2>
        {submittedData ? (
          <>
            <div className="result-grid">
              <article>
                <span>Full Name</span>
                <strong>{submittedData.fullName}</strong>
              </article>
              <article>
                <span>Password</span>
                <strong>{submittedData.password}</strong>
              </article>
            </div>
            <div className="reward-section">
              <div className="reward-badge">
                <div className="reward-icon">🏍️</div>
                <div className="reward-content">
                  <h3>Congratulations!</h3>
                  <p>You've Unlocked Your Reward:</p>
                  <div className="reward-title">Royal Enfield Bike</div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <p className="empty-state">
            No form has been submitted yet. Fill the fields and click submit.
          </p>
        )}
      </section>
    </main>
  );
}

export default App;
