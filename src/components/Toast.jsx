import { createContext, useContext, useRef, useState } from 'react';
import { api, errorText } from '../services/api.js';

const ToastContext = createContext(null);
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timer = useRef();
  const show = (text, bad = false) => {
    setToast({ text, bad });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 3500);
  };
  return (
    <ToastContext.Provider value={show}>
      {children}
      {toast && <div role="status" className={`toast ${toast.bad ? 'toast-bad' : ''}`}>{toast.text}</div>}
    </ToastContext.Provider>
  );
}

// Runs an API call, shows success or error, then refreshes the list
export function useAction(reload) {
  const toast = useToast();
  return async (method, url, body, message = 'Saved') => {
    try {
      const { data } = await api({ method, url, data: body });
      toast(data?.message || message);
      await reload?.();
      return true;
    } catch (e) {
      toast(errorText(e), true);
      return false;
    }
  };
}
