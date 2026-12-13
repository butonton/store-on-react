import { useState, useEffect } from 'react';

function useFetch(url) {
  const [result, setResult] = useState({ url: null, data: null, error: null });

  useEffect(() => {
    let ignore = false;
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Помилка ${res.status}`);
        return res.json();
      })
      .then((data) => { if (!ignore) setResult({ url, data, error: null }); })
      .catch((err) => { if (!ignore) setResult({ url, data: null, error: err.message }); });

    return () => { ignore = true; };
  }, [url]);

  const isLoading = result.url !== url; // відповідь ще не для цього url
  return { data: result.data, error: result.error, isLoading };
}

export default useFetch;
