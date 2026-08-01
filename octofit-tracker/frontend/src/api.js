const API_BASE_URL = import.meta.env.VITE_API_URL || '';

async function requestJson(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}/api${path}`, options);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
}

export async function fetchActivities() {
  const data = await requestJson('/activities');

  if (Array.isArray(data)) {
    return data;
  }

  if (data && Array.isArray(data.activities)) {
    return data.activities;
  }

  return [];
}

export async function createActivity(activity) {
  return requestJson('/activities', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(activity),
  });
}
