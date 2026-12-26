// Felles familiepassord. Settes som miljøvariabelen FAMILIEPASSORD i Vercel. Brukernavnet kan være hva som helst.
// Mangler passordet, vises ikke siden.
export const config = { runtime: 'nodejs' };

export default function middleware(request) {
  const fasit = process.env.FAMILIEPASSORD;
  if (!fasit) return new Response('Siden er ikke klar ennå.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  const [type, kode] = (request.headers.get('authorization') || '').split(' ');
  if (type === 'Basic' && kode) {
    try {
      const tekst = Buffer.from(kode, 'base64').toString('utf8');
      if (tekst.slice(tekst.indexOf(':') + 1) === fasit) return;
    } catch {}
  }
  return new Response('Du trenger familiepassordet for å se slektstreet.', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Slektstre", charset="UTF-8"', 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
