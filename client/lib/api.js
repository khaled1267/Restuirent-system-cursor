const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export function buildApiUrl(path) {
  const base = BASE_URL.replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized.startsWith("/api") ? `${base}${normalized}` : `${base}/api${normalized}`;
}

async function parseResponse(res) {
  let data = null;

  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    const message =
      (data && data.error) || res.statusText || "Request failed";
    throw new Error(message);
  }

  return data;
}

async function request(path, options = {}) {
  const res = await fetch(buildApiUrl(path), {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  return parseResponse(res);
}

export function apiGet(path, options) {
  return request(path, { ...options, method: "GET" });
}

export function apiPost(path, body, options) {
  return request(path, {
    ...options,
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function apiPut(path, body, options) {
  return request(path, {
    ...options,
    method: "PUT",
    body: JSON.stringify(body),
  });
}

export function apiPatch(path, body, options) {
  return request(path, {
    ...options,
    method: "PATCH",
    body: JSON.stringify(body),
  });
}

export function apiDelete(path, options) {
  return request(path, { ...options, method: "DELETE" });
}
