/**
 * Stripe adapter (Vercel function). With STRIPE_SECRET_KEY set (use a test-mode key, sk_test_…),
 * creates a Stripe Checkout Session and returns its URL. Without it, returns { mode: "demo" }
 * and the app simulates a test-mode payment. Prices are looked up server-side, never trusted from the client.
 */
import { providers } from '../src/lib/data'

export async function POST(request: Request): Promise<Response> {
  const key = process.env.STRIPE_SECRET_KEY
  let body: { provider?: string; service?: string; bookingId?: string } = {}
  try {
    body = await request.json()
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 })
  }
  const p = providers.find((x) => x.id === body.provider)
  const s = p?.services.find((x) => x.id === body.service)
  if (!p || !s || !body.bookingId || !/^bk-[a-z0-9]+$/.test(body.bookingId)) return Response.json({ error: 'Unknown service' }, { status: 400 })
  if (!key) return Response.json({ mode: 'demo' })

  const origin = new URL(request.url).origin
  const form = new URLSearchParams({
    mode: 'payment',
    'line_items[0][quantity]': '1',
    'line_items[0][price_data][currency]': 'usd',
    'line_items[0][price_data][unit_amount]': String(s.price * 100),
    'line_items[0][price_data][product_data][name]': `${s.name} · ${p.name}`,
    success_url: `${origin}/tracking?id=${body.bookingId}&paid=stripe`,
    cancel_url: `${origin}/provider/${p.id}`,
    'metadata[booking_id]': body.bookingId,
  })
  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', { method: 'POST', headers: { authorization: `Bearer ${key}`, 'content-type': 'application/x-www-form-urlencoded' }, body: form, signal: AbortSignal.timeout(10000) })
  const data = (await res.json()) as { url?: string; error?: { message: string } }
  if (!res.ok || !data.url) return Response.json({ error: data.error?.message ?? 'Stripe error' }, { status: 502 })
  return Response.json({ mode: 'stripe', url: data.url })
}
