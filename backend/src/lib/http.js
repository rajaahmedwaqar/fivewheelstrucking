// Fetch an external page with a hard timeout and a size cap (external sources are never trusted to be small or fast).
export async function fetchText(url, { timeoutMs = 20000, maxBytes = 5_000_000, accept = '*/*' } = {}) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(timeoutMs),
    redirect: 'follow',
    headers: { 'User-Agent': 'FiveWheelsSync/1.0', Accept: accept },
  })
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${new URL(url).host}`)
  const declared = Number(res.headers.get('content-length') || 0)
  if (declared > maxBytes) throw new Error(`Response from ${new URL(url).host} is too large`)
  const buf = await res.arrayBuffer()
  if (buf.byteLength > maxBytes) throw new Error(`Response from ${new URL(url).host} is too large`)
  return new TextDecoder('utf-8').decode(buf)
}
