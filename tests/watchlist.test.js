import test from 'node:test';
import assert from 'node:assert/strict';
import { readWatchlist, updateWatchlist } from '../src/watchlist.js';

const first = 'tt0816692';
const second = 'tt15239678';

function storage(value = null) {
  const store = {
    getItem: (key) => key === 'watched' ? value : null,
    setItem(key, next) {
      assert.equal(key, 'watched');
      value = next;
    },
  };
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: store });
}

test('adding twice in one session keeps both titles and prevents duplicates', () => {
  storage();
  assert.deepEqual(readWatchlist(), []);
  updateWatchlist(first, true);
  updateWatchlist(second, true);
  updateWatchlist(first, true);
  assert.deepEqual(readWatchlist(), [first, second]);
  updateWatchlist(first, false);
  assert.deepEqual(readWatchlist(), [second]);
});

test('each write respects the latest watched array, including other tabs', () => {
  storage(JSON.stringify([first, first]));
  assert.deepEqual(readWatchlist(), [first]);
  localStorage.setItem('watched', JSON.stringify([second]));
  assert.deepEqual(updateWatchlist(first, true), [second, first]);
});

test('unknown or damaged storage is never overwritten', () => {
  for (const raw of ['{', '{}', '["invalid"]']) {
    storage(raw);
    assert.equal(updateWatchlist(first, true), null);
    assert.equal(localStorage.getItem('watched'), raw);
  }
});

test('failed writes are reported instead of pretending the movie was saved', () => {
  storage();
  localStorage.setItem = () => { throw new Error('Storage full'); };
  assert.equal(updateWatchlist(first, true), null);
  assert.deepEqual(readWatchlist(), []);
});
