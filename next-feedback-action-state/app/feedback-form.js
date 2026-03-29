"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitFeedback } from "./actions";

const initialState = {
  status: "idle",
  message: "",
  errors: {},
  values: {
    name: "",
    email: "",
    productArea: "Dashboard",
    sentiment: "Loved it",
    message: "",
  },
  receipt: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button className="next-submit" type="submit" disabled={pending}>
      {pending ? "Submitting..." : "Submit with Action State"}
    </button>
  );
}

export default function FeedbackForm() {
  const [state, formAction] = useActionState(submitFeedback, initialState);

  return (
    <section className="next-card">
      <div className="next-card__intro">
        <div>
          <p className="next-tag">Next.js App Router</p>
          <h2>Feedback form using `useActionState`</h2>
        </div>
        <p className="next-copy">
          Validation and submission feedback come back from a server action,
          while the client component reacts to the returned state.
        </p>
      </div>

      <form className="next-form" action={formAction}>
        <label>
          Name
          <input
            type="text"
            name="name"
            defaultValue={state.values.name}
            placeholder="Ishita Verma"
          />
          {state.errors.name ? <span className="field-error">{state.errors.name}</span> : null}
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            defaultValue={state.values.email}
            placeholder="ishita@example.com"
          />
          {state.errors.email ? (
            <span className="field-error">{state.errors.email}</span>
          ) : null}
        </label>

        <div className="next-grid">
          <label>
            Product Area
            <select name="productArea" defaultValue={state.values.productArea}>
              <option>Dashboard</option>
              <option>Checkout</option>
              <option>Onboarding</option>
              <option>Analytics</option>
            </select>
          </label>

          <label>
            Sentiment
            <select name="sentiment" defaultValue={state.values.sentiment}>
              <option>Loved it</option>
              <option>Mostly good</option>
              <option>Needs work</option>
              <option>Frustrating</option>
            </select>
          </label>
        </div>

        <label>
          Feedback
          <textarea
            name="message"
            rows="5"
            defaultValue={state.values.message}
            placeholder="The action-state flow feels cleaner because the submission result comes back with validated field state..."
          />
          {state.errors.message ? (
            <span className="field-error">{state.errors.message}</span>
          ) : (
            <span className="field-help">Server action validates and returns the next UI state.</span>
          )}
        </label>

        <SubmitButton />
      </form>

      <div
        className={`status-panel ${
          state.status === "success" ? "status-panel--success" : "status-panel--idle"
        }`}
      >
        <p className="next-tag">Submission State</p>
        <h3>
          {state.status === "success"
            ? "Submission accepted"
            : "Waiting for feedback"}
        </h3>
        <p>{state.message || "Fill in the form and submit to trigger the action."}</p>

        {state.receipt ? (
          <dl className="receipt-grid">
            <div>
              <dt>Name</dt>
              <dd>{state.receipt.name}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{state.receipt.email}</dd>
            </div>
            <div>
              <dt>Area</dt>
              <dd>{state.receipt.productArea}</dd>
            </div>
            <div>
              <dt>Sentiment</dt>
              <dd>{state.receipt.sentiment}</dd>
            </div>
          </dl>
        ) : null}
      </div>
    </section>
  );
}
