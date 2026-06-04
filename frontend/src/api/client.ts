export async function api(
  path: string,
  options: RequestInit = {}
): Promise<Response> {

  let token = localStorage.getItem("access_token");

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  let response = await fetch(
    `${import.meta.env.VITE_API_URL}${path}`,
    {
      ...options,
      headers
    }
  );

  if (response.status !== 401) {
    return response;
  }

  const refreshToken = localStorage.getItem("refresh_token");

  if (!refreshToken) {
    logoutAndRedirect();
    throw new Error("Session expired");
  }

  const refreshResponse = await fetch(
    `${import.meta.env.VITE_API_URL}/auth/refresh`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        refresh_token: refreshToken
      })
    }
  );

  if (!refreshResponse.ok) {
    logoutAndRedirect();
    throw new Error("Session expired");
  }

  const refreshData = await refreshResponse.json();

  localStorage.setItem(
    "access_token",
    refreshData.access_token
  );

  token = refreshData.access_token;

  headers["Authorization"] = `Bearer ${token}`;

  return fetch(
    `${import.meta.env.VITE_API_URL}${path}`,
    {
      ...options,
      headers
    }
  );
}

function logoutAndRedirect() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("user");

  window.location.href = "/login";
}
