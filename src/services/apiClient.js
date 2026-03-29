const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://api-dev-stage.iserveu.online";

async function parseResponse(response) {
  const text = await response.text();
  let payload = null;

  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = { raw: text };
    }
  }

  if (!response.ok) {
    const message =
      payload?.statusDescription ||
      payload?.message ||
      `Request failed with status ${response.status}.`;

    throw new Error(message);
  }

  return {
    headers: Object.fromEntries(response.headers.entries()),
    payload,
    status: response.status,
  };
}

export async function apiGet(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "GET",
    ...options,
  });

  return parseResponse(response);
}

export async function apiPost(path, body, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
    body: JSON.stringify(body),
  });

  return parseResponse(response);
}

export function getApiConfigSummary() {
  return {
    apiBaseUrl: API_BASE_URL,
  };
}
