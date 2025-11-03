const baseURL = import.meta.env.VITE_API_BASE || 'http://localhost:5000'

let authToken = null

export const api = {
  setToken: (token) => { authToken = token },
  async request(path, opts = {}) {
    const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) }
    if (authToken) headers['Authorization'] = `Bearer ${authToken}`
    const res = await fetch(`${baseURL}${path}`, { ...opts, headers })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data?.message || 'Request failed')
    return data
  },
  get: (path) => api.request(path),
  post: (path, body) => api.request(path, { method: 'POST', body: JSON.stringify(body) })
}


