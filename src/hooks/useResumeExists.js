import { useEffect, useState } from 'react';

/**
 * Checks whether a local static PDF resume actually exists.
 * Rejects HTML responses so SPA fallback rewrites (/* -> /index.html)
 * never expose a broken "Download Resume" button.
 */
export function useResumeExists(url) {
  const [status, setStatus] = useState(() => (url ? 'checking' : 'missing'));

  useEffect(() => {
    const trimmed = typeof url === 'string' ? url.trim() : '';
    if (!trimmed) {
      setStatus('missing');
      return undefined;
    }

    const controller = new AbortController();
    let active = true;

    async function verify() {
      try {
        const res = await fetch(trimmed, {
          method: 'HEAD',
          signal: controller.signal,
          cache: 'no-store',
        });

        if (!active) return;

        if (!res.ok) {
          setStatus('missing');
          return;
        }

        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        const isPdf =
          contentType.includes('application/pdf') ||
          contentType.includes('application/octet-stream');

        setStatus(isPdf && !contentType.includes('text/html') ? 'available' : 'missing');
      } catch (err) {
        if (err?.name === 'AbortError' || !active) return;
        setStatus('missing');
      }
    }

    verify();

    return () => {
      active = false;
      controller.abort();
    };
  }, [url]);

  return {
    available: status === 'available',
    checking: status === 'checking',
  };
}

