import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { duration, localSearch, movies, series } from '../src/movies.js';
import handler from '../api/movies.js';

test('collection has unique IMDb IDs, types and packaged posters', () => {
  const titles = [...movies, ...series];
  assert.equal(new Set(titles.map((title) => title.imdbID)).size, titles.length);
  for (const movie of titles) {
    assert.match(movie.imdbID, /^tt\d{7,10}$/);
    assert.ok(existsSync('public' + movie.Poster));
  }
  assert.equal(localSearch('dUNe', 'movie').length, 2);
  assert.equal(localSearch('dune', 'series').length, 0);
});

test('metadata handles missing runtimes, whole hours and seasons', () => {
  assert.equal(duration({ Runtime: 'N/A' }), null);
  assert.equal(duration({ Runtime: '120 min' }), '2h');
  assert.equal(duration({ Runtime: '166 min' }), '2h 46m');
  assert.equal(duration({ Type: 'series', totalSeasons: '1' }), '1 season');
});

async function request(search, key = 'fixture') {
  const result = { status: 0, body: null };
  await handler({ method: 'GET', url: '/api/movies?' + search }, {
    writeHead(status) { result.status = status; },
    end(body) { result.body = JSON.parse(body); },
  }, key);
  return result;
}

test('invalid input and missing configuration never call upstream', async (t) => {
  const fetchMock = t.mock.method(globalThis, 'fetch', () => assert.fail());
  for (const query of ['query=%20', 'id=wrong', 'query=film&page=0']) {
    assert.equal((await request(query)).status, 400);
  }
  assert.equal((await request('query=film', '')).status, 503);
  assert.equal(fetchMock.mock.callCount(), 0);
});

test('the proxy preserves Unicode and ampersands and forwards only supported fields', async (t) => {
  let target = new URL('http://localhost');
  t.mock.method(globalThis, 'fetch', async (url) => {
    target = url;
    return Response.json({ Response: 'True', Search: [] });
  });
  const result = await request('query=گل%20%26%20film&page=2&type=movie&extra=bad');
  assert.equal(result.status, 200);
  assert.equal(target.origin, 'https://www.omdbapi.com');
  assert.equal(target.searchParams.get('s'), 'گل & film');
  assert.equal(target.searchParams.get('page'), '2');
  assert.equal(target.searchParams.get('type'), 'movie');
  assert.ok(!target.searchParams.has('extra'));
});

test('missing titles, broad searches and upstream errors stay distinct', async (t) => {
  const mocked = t.mock.method(globalThis, 'fetch', async () =>
    Response.json({ Response: 'False', Error: 'Movie not found!' }));
  assert.equal((await request('id=tt1234567')).status, 404);
  mocked.mock.mockImplementation(async () => Response.json({ Response: 'False', Error: 'Too many results.' }));
  assert.equal((await request('query=abc')).status, 422);
  mocked.mock.mockImplementation(async () => { throw new Error('private upstream details'); });
  assert.deepEqual(await request('query=abc'), { status: 502, body: { error: 'unavailable' } });
});
