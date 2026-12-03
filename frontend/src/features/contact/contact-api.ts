import type { ContactInput } from './contact-schema'

export async function submitContact(input: ContactInput) {
  const base = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')
  const response = await fetch(base + '/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(45000),
  })
  if (response.status === 429) throw new Error('Too many inquiries. Please try again later.')
  if (response.status === 400) throw new Error('Please check your inquiry fields.')
  if (!response.ok) throw new Error('Unable to send your inquiry. Please try again or contact us directly.')
  const body: unknown = await response.json()
  if (typeof body !== 'object' || body === null || !('success' in body) || body.success !== true) {
    throw new Error('Unable to confirm submission. Please contact us directly.')
  }
}
