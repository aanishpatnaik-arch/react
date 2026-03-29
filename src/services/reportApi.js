import { apiGet, apiPost } from "./apiClient";

export async function submitReportQuery(payload) {
  return apiPost("/idbi/sb/reports/querysubmit_user", payload);
}

export async function fetchReportStatus(queryId) {
  return apiGet(`/idbi/sb/reports/get_report_status/${queryId}`);
}
