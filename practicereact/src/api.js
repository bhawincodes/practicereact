// Vite dev server is a different origin from the API. The container serves
// the built app and proxies /backend to employee-rbac-api on the same host.
const apiBase = import.meta.env.DEV
  ? `${window.location.protocol}//${window.location.hostname}:3000`
  : ''

export async function getJson(path) {
  const response = await fetch(`${apiBase}${path}`)
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`)
  }
  return response.json()
}

export const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})
