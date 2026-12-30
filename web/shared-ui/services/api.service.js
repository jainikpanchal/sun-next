import { appConfig } from '../config/app.config.js';

const buildApiUrl = (endpoint) => {
  if (/^https?:\/\//i.test(endpoint)) {
    return endpoint;
  }
  const base = appConfig.apiBaseUrl.replace(/\/+$/, '');
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return path === base || path.startsWith(`${base}/`) ? path : `${base}${path}`;
};

/**
 * Sends a JSON HTTP request using the native Fetch API and centralized
 * appConfig settings, throwing a structured Error on non-2xx responses.
 */
export const apiRequest = async (endpoint, options = {}) => {
  const { headers = {}, ...restOptions } = options;

  const response = await fetch(buildApiUrl(endpoint), {
    credentials: appConfig.requestCredentials,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    ...restOptions,
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(data?.message || `Request failed with status ${response.status}`);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
};
