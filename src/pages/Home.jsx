import { useState } from "react";
import { Link } from "react-router-dom";
import { getApiConfigSummary } from "../services/apiClient";
import { submitReportQuery } from "../services/reportApi";

const initialForm = {
  startDate: "01/01/2026",
  endDate: "13/02/2026",
  vpa_id: "sahil1.iserveu@idbi",
  mode: "both",
};

export default function Home() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const config = getApiConfigSummary();

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  function validate(values) {
    const nextErrors = {};
    const datePattern = /^\d{2}\/\d{2}\/\d{4}$/;

    if (!values.startDate.trim()) nextErrors.startDate = "Start date is required.";
    else if (!datePattern.test(values.startDate)) nextErrors.startDate = "Use DD/MM/YYYY.";

    if (!values.endDate.trim()) nextErrors.endDate = "End date is required.";
    else if (!datePattern.test(values.endDate)) nextErrors.endDate = "Use DD/MM/YYYY.";

    if (!values.vpa_id.trim()) nextErrors.vpa_id = "VPA ID is required.";
    if (!values.mode.trim()) nextErrors.mode = "Mode is required.";

    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(form);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setResult(null);

    try {
      const response = await submitReportQuery(form);
      setResult({ kind: "success", ...response });
    } catch (error) {
      setResult({
        kind: "error",
        message: error instanceof Error ? error.message : "Request failed.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="page-grid">
      <section className="hero-card">
        <p className="eyebrow">Documented Endpoint</p>
        <h2>Submit IDBI merchant report queries.</h2>
        <p className="hero-copy">
          This screen is focused only on what your docs actually define: request
          payload, response shapes, supported modes, and follow-up query tracking.
        </p>

        <div className="hero-stats">
          <div>
            <span>Endpoint</span>
            <strong>POST</strong>
            <small>/idbi/sb/reports/querysubmit_user</small>
          </div>
          <div>
            <span>Base URL</span>
            <strong>API</strong>
            <small>{config.apiBaseUrl}</small>
          </div>
        </div>

        <div className="config-panel">
          <p className="section-label">Supported Modes</p>
          <ul className="detail-list">
            <li>
              <span>both</span>
              <strong>Returns streamed-style report data in the response body.</strong>
            </li>
            <li>
              <span>excel</span>
              <strong>Returns a query ID you can track from the status screen.</strong>
            </li>
            <li>
              <span>stream</span>
              <strong>Use when backend provides direct report rows instead of queued file generation.</strong>
            </li>
          </ul>
          <Link className="back-link" to="/status">
            Go to status lookup
          </Link>
        </div>
      </section>

      <section className="content-card">
        <div className="panel-header">
          <div>
            <p className="section-label">Report Submission</p>
            <h3>Generate today, date-range, or monthly reports</h3>
          </div>
          <span className="mode-badge">Response varies by mode</span>
        </div>

        <form className="report-form" onSubmit={handleSubmit}>
          <label>
            Start Date
            <input
              name="startDate"
              value={form.startDate}
              onChange={updateField}
              placeholder="DD/MM/YYYY"
            />
            {errors.startDate ? <span className="error-text">{errors.startDate}</span> : null}
          </label>

          <label>
            End Date
            <input
              name="endDate"
              value={form.endDate}
              onChange={updateField}
              placeholder="DD/MM/YYYY"
            />
            {errors.endDate ? <span className="error-text">{errors.endDate}</span> : null}
          </label>

          <label>
            VPA ID
            <input
              name="vpa_id"
              value={form.vpa_id}
              onChange={updateField}
              placeholder="merchant@idbi"
            />
            {errors.vpa_id ? <span className="error-text">{errors.vpa_id}</span> : null}
          </label>

          <label>
            Mode
            <select name="mode" value={form.mode} onChange={updateField}>
              <option value="both">both</option>
              <option value="excel">excel</option>
              <option value="stream">stream</option>
            </select>
            {errors.mode ? <span className="error-text">{errors.mode}</span> : null}
          </label>

          <div className="preset-row">
            <button type="button" className="ghost-button" onClick={() => setForm({ ...form, mode: "both" })}>
              Today preset
            </button>
            <button type="button" className="ghost-button" onClick={() => setForm({ ...form, mode: "excel" })}>
              Date range preset
            </button>
          </div>

          <button className="submit-button" type="submit" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Query"}
          </button>
        </form>

        <section className="result-panel">
          <p className="section-label">API Result</p>
          {!result ? (
            <p className="muted-copy">Submit the form to inspect the API response and headers.</p>
          ) : null}

          {result?.kind === "error" ? (
            <div className="status-box status-box--error">
              <h4>Request failed</h4>
              <p>{result.message}</p>
            </div>
          ) : null}

          {result?.kind === "success" ? (
            <div className="status-box status-box--success">
              <h4>Request completed</h4>
              <p>HTTP {result.status}</p>
              <pre className="code-block">{JSON.stringify(result.payload, null, 2)}</pre>
              {result.payload?.query_id ? (
                <Link className="profile-link" to={`/status/${result.payload.query_id}`}>
                  Track query {result.payload.query_id}
                </Link>
              ) : null}
              {result.headers ? (
                <details className="details-block">
                  <summary>Response headers</summary>
                  <pre className="code-block">{JSON.stringify(result.headers, null, 2)}</pre>
                </details>
              ) : null}
            </div>
          ) : null}
        </section>
      </section>
    </main>
  );
}
