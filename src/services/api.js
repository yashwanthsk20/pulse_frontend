import axios from 'axios';
import { useCallback, useEffect, useState } from 'react';

export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('phc_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const errorText = (e) => e.response?.data?.message || 'Cannot reach the server. Check that the backend is running.';

export function useFetch(url, initial = []) {
  const [data, setData] = useState(initial);
  const [loading, setLoading] = useState(!!url);
  const [error, setError] = useState('');
  const reload = useCallback(() => {
    if (!url) return Promise.resolve();
    return api.get(url)
      .then((r) => { setData(r.data); setError(''); })
      .catch((e) => setError(errorText(e)))
      .finally(() => setLoading(false));
  }, [url]);
  useEffect(() => { reload(); }, [reload]);
  return { data, loading, error, reload };
}

export const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());

export const fileToDataUrl = (file, maxMb = 1) => new Promise((resolve, reject) => {
  if (file.size > maxMb * 1024 * 1024) { reject(new Error(`File must be smaller than ${maxMb} MB`)); return; }
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = () => reject(new Error('Could not read the file'));
  reader.readAsDataURL(file);
});
