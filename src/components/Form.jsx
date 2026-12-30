import { useState } from 'react';
import { fileToDataUrl } from '../services/api.js';
import { useToast } from './Toast.jsx';

// fields: [{ name, label, type, options, required, ...inputProps }]
export default function Form({ fields, initial = {}, submit = 'Submit', onSubmit, onChange, reset = false }) {
  const blank = () => Object.fromEntries(fields.map((f) => [f.name, initial[f.name] ?? (f.type === 'multi' ? [] : f.type === 'checkbox' ? true : '')]));
  const [values, setValues] = useState(blank);
  const [busy, setBusy] = useState(false);
  const toast = useToast();

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    onChange?.(name, value);
  };
  const send = async (e) => {
    e.preventDefault();
    setBusy(true);
    const ok = await onSubmit(values);
    setBusy(false);
    if (ok && reset) setValues(blank());
  };
  const pickFile = async (f, file) => {
    if (!file) return;
    try { set(f.name, await fileToDataUrl(file, f.maxMb || 1)); } catch (e) { toast(e.message, true); }
  };
  const options = (list) => list.map((o) => (typeof o === 'object' ? o : { value: o, label: o }));

  return (
    <form className="form" onSubmit={send}>
      {fields.map(({ type = 'text', label, options: list = [], maxMb, wide, ...f }) => {
        const common = { id: f.name, name: f.name, required: f.required, value: values[f.name] ?? '', onChange: (e) => set(f.name, e.target.value) };
        return (
          <div key={f.name} className={`field ${wide || type === 'textarea' || type === 'multi' ? 'wide' : ''}`}>
            <label htmlFor={f.name}>{label}{f.required && ' *'}</label>
            {type === 'textarea' && <textarea rows="3" {...common} />}
            {type === 'select' && (
              <select {...common}>
                <option value="">Select</option>
                {options(list).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            )}
            {type === 'multi' && (
              <div className="checks">
                {options(list).map((o) => (
                  <label key={o.value}>
                    <input type="checkbox" checked={values[f.name].includes(o.value)} onChange={(e) => set(f.name, e.target.checked ? [...values[f.name], o.value] : values[f.name].filter((x) => x !== o.value))} />
                    {o.label}
                  </label>
                ))}
              </div>
            )}
            {type === 'checkbox' && <input id={f.name} type="checkbox" checked={!!values[f.name]} onChange={(e) => set(f.name, e.target.checked)} />}
            {type === 'file' && <input id={f.name} type="file" accept={f.accept || 'image/png,image/jpeg,image/webp'} required={f.required && !values[f.name]} onChange={(e) => pickFile({ ...f, maxMb }, e.target.files[0])} />}
            {!['textarea', 'select', 'multi', 'checkbox', 'file'].includes(type) && <input type={type} {...f} {...common} />}
          </div>
        );
      })}
      <div className="field wide"><button className="btn" disabled={busy}>{busy ? 'Please wait...' : submit}</button></div>
    </form>
  );
}

export const mobileProps = { type: 'tel', pattern: '[0-9]{10}', maxLength: 10, title: '10 digit mobile number', required: true };
