export function readWatchlist() {
  try {
    const ids = JSON.parse(localStorage.getItem('watched') ?? '[]');
    if (!Array.isArray(ids) || !ids.every((id) => /^tt\d{7,10}$/.test(id))) return null;
    return [...new Set(ids)];
  } catch {
    return null;
  }
}

export function updateWatchlist(id, save) {
  const current = readWatchlist();
  if (!current) return null;
  if (current.includes(id) === save) return current;

  const next = save ? [...current, id] : current.filter((entry) => entry !== id);
  try {
    localStorage.setItem('watched', JSON.stringify(next));
    return next;
  } catch {
    return null;
  }
}
