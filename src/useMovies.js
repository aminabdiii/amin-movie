import { useEffect, useState } from 'react';

async function requestMovies(search, signal) {
  const response = await fetch('/api/movies?' + search, { signal });
  const data = await response.json();
  if (!response.ok || data.Response !== 'True') throw new Error(data.error || 'unavailable');
  return data;
}

// The parent keys the results by request so a new URL starts with a clean state.
export default function useMovies(params) {
  const [result, setResult] = useState({ data: null, error: '', loading: true });
  const [attempt, setAttempt] = useState(0);
  const search = new URLSearchParams(params).toString();

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    requestMovies(search, signal)
      .then((data) => {
        if (!signal.aborted) setResult({ data, error: '', loading: false });
      })
      .catch((error) => {
        if (!signal.aborted) setResult({ data: null, error: error.message, loading: false });
      });
    return () => controller.abort();
  }, [search, attempt]);

  function retry() {
    setResult({ data: null, error: '', loading: true });
    setAttempt((count) => count + 1);
  }

  return { ...result, retry };
}
