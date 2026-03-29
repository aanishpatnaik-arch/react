import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fetchReportStatus } from "../services/reportApi";

export default function ReportStatus() {
  const { queryId: routeQueryId } = useParams();
  const navigate = useNavigate();
  const [queryId, setQueryId] = useState(routeQueryId || "");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!routeQueryId) return;
    setQueryId(routeQueryId);
  }, [routeQueryId]);

  useEffect(() => {
    if (!routeQueryId) return;
    void lookupStatus(routeQueryId);
  }, [routeQueryId]);

  const statusText = useMemo(() => {
    if (!result?.payload?.data?.status) return "No report loaded";
    return result.payload.data.status;
  }, [result]);

  async function lookupStatus(explicitQueryId) {
    const id = (explicitQueryId || queryId).trim();
    if (!id) {
      setResult({ kind: "error", message: "Query ID is required." });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetchReportStatus(id);
      setResult({ kind: "success", ...response });
    } catch (error) {
      setResult({
        kind: "error",
        message: error instanceof Error ? error.message : "Failed to fetch report status.",
      });
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const id = queryId.trim();
    if (!id) {
      setResult({ kind: "error", message: "Query ID is required." });
      return;
    }

    navigate(`/status/${id}`);
  }

  return (
    <main className="status-layout">
      <section className="hero-card hero-card--compact">
        <p className="eyebrow">Documented Endpoint</p>
        <h2>Check report generation status by query ID.</h2>
        <p className="hero-copy">
          Use the query ID returned by the report submission API. When the report
          is ready, the response includes file metadata and a signed download URL.
        </p>
        <div className="hero-stats single-stat">
          <div>
            <span>Endpoint</span>
            <strong>GET</strong>
            <small>/idbi/sb/reports/get_report_status/:queryId</small>
          </div>
        </div>
        <Link className="back-link" to="/">
          Back to submission
        </Link>
      </section>

      <section className="content-card">
        <div className="panel-header">
          <div>
            <p className="section-label">Report Status</p>
            <h3>Lookup by query ID</h3>
          </div>
          <span className="mode-badge mode-badge--alt">{statusText}</span>
        </div>

        <form className="status-form" onSubmit={handleSubmit}>
          <label>
            Query ID
            <input
              value={queryId}
              onChange={(event) => setQueryId(event.target.value)}
              placeholder="3a91bc20-7f24-4f68-9d11-2b88ef901234"
            />
          </label>
          <button className="submit-button" type="submit" disabled={loading}>
            {loading ? "Checking..." : "Get Status"}
          </button>
        </form>

        {result?.kind === "error" ? (
          <div className="status-box status-box--error">
            <h4>Status lookup failed</h4>
            <p>{result.message}</p>
          </div>
        ) : null}

        {result?.kind === "success" ? (
          <div className="status-box status-box--success">
            <h4>Report status loaded</h4>
            <pre className="code-block">{JSON.stringify(result.payload, null, 2)}</pre>
            {result.payload?.data?.signed_url ? (
              <a className="profile-link" href={result.payload.data.signed_url} target="_blank" rel="noreferrer">
                Open signed URL
              </a>
            ) : null}
          </div>
        ) : null}
      </section>
    </main>
  );
}
