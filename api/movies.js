const endpoint = 'https://www.omdbapi.com/';

export default async function movies(req, res, key = process.env.OMDB_API_KEY) {
  function send(status, data) {
    res.writeHead(status, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': status === 200 ? 'public, max-age=300, s-maxage=3600' : 'no-store',
    });
    res.end(JSON.stringify(data));
  }

  if (req.method !== 'GET') return send(405, { error: 'method' });
  const params = new URL(req.url, 'http://localhost').searchParams;
  const id = params.get('id');
  const query = params.get('query')?.trim();
  const page = params.get('page') ?? '1';
  const type = params.get('type');

  const url = new URL(endpoint);
  if (id && /^tt\d{7,10}$/.test(id)) {
    url.searchParams.set('i', id);
  } else if (!id && query && query.length <= 120 && /^[1-9]\d{0,2}$/.test(page)) {
    url.searchParams.set('s', query);
    url.searchParams.set('page', page);
    if (type === 'movie' || type === 'series') url.searchParams.set('type', type);
  } else {
    return send(400, { error: 'invalid' });
  }

  if (!key) return send(503, { error: 'unconfigured' });
  url.searchParams.set('apikey', key);
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(9000), redirect: 'error' });
    if (response.ok) {
      const data = await response.json();
      if (data.Response === 'True') return send(200, data);
      if (/not found|incorrect imdb/i.test(data.Error)) return send(404, { error: 'missing' });
      if (/too many results/i.test(data.Error)) return send(422, { error: 'broad' });
    }
  } catch {
    // Network errors may include the upstream URL. Keep it server-side.
  }
  send(502, { error: 'unavailable' });
}
