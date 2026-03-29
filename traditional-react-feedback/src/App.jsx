import { useMemo, useState } from "react";

const initialForm = {
  name: "",
  email: "",
  category: "ui",
  rating: "5",
  message: "",
};

const highlights = [
  "Controlled inputs with instant validation feedback",
  "Local submission state and submission summary",
  "Styled card layout with responsive spacing",
];

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const summary = useMemo(() => {
    if (!submitted) return null;

    return [
      `${submitted.name} rated the experience ${submitted.rating}/5`,
      `Category: ${submitted.category}`,
      `Contact: ${submitted.email}`,
    ];
  }, [submitted]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function validate(values) {
    const nextErrors = {};

    if (!values.name.trim()) nextErrors.name = "Name is required.";
    if (!values.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!values.message.trim()) {
      nextErrors.message = "Feedback message is required.";
    } else if (values.message.trim().length < 20) {
      nextErrors.message = "Use at least 20 characters.";
    }

    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(form);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitted({
      ...form,
      category: form.category.toUpperCase(),
    });
    setForm(initialForm);
    setErrors({});
  }

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <p className="eyebrow">Day 4 Task</p>
        <h1>Traditional React Feedback Form</h1>
        <p className="hero-copy">
          This version uses the standard React approach: controlled fields,
          client-side validation, and local component state for submission
          feedback.
        </p>

        <div className="feature-list">
          {highlights.map((item) => (
            <div className="feature-pill" key={item}>
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="form-card">
        <div className="form-card__header">
          <div>
            <p className="section-tag">Feedback Intake</p>
            <h2>Tell us what worked and what did not</h2>
          </div>
          <span className="rating-badge">Fast UI Review</span>
        </div>

        <form className="feedback-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input
              name="name"
              type="text"
              placeholder="Aarav Sharma"
              value={form.name}
              onChange={updateField}
            />
            {errors.name ? <span className="error-text">{errors.name}</span> : null}
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              placeholder="aarav@example.com"
              value={form.email}
              onChange={updateField}
            />
            {errors.email ? <span className="error-text">{errors.email}</span> : null}
          </label>

          <div className="grid-two">
            <label>
              Category
              <select name="category" value={form.category} onChange={updateField}>
                <option value="ui">UI Design</option>
                <option value="ux">User Experience</option>
                <option value="bugs">Bug Report</option>
                <option value="ideas">Feature Idea</option>
              </select>
            </label>

            <label>
              Rating
              <select name="rating" value={form.rating} onChange={updateField}>
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Good</option>
                <option value="3">3 - Average</option>
                <option value="2">2 - Needs Work</option>
                <option value="1">1 - Poor</option>
              </select>
            </label>
          </div>

          <label>
            Feedback
            <textarea
              name="message"
              rows="5"
              placeholder="The form looked strong on mobile, but the submit button could be more visible..."
              value={form.message}
              onChange={updateField}
            />
            {errors.message ? (
              <span className="error-text">{errors.message}</span>
            ) : (
              <span className="helper-text">Minimum 20 characters.</span>
            )}
          </label>

          <button className="submit-button" type="submit">
            Send Feedback
          </button>
        </form>

        {submitted ? (
          <aside className="success-panel">
            <p className="section-tag">Submission Saved</p>
            <h3>Thanks for the detailed feedback.</h3>
            <ul>
              {summary.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="success-quote">"{submitted.message}"</p>
          </aside>
        ) : null}
      </section>
    </main>
  );
}

