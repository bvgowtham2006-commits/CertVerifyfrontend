import { useState } from 'react';
const check = (f, v) => {
  if (!v.trim()) return 'Required';
  if (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(v)) return 'Enter a valid email';
  if (f.dob) {
    const m = v.match(/^(\d{2})(\d{2})(\d{4})$/);
    const d = m && new Date(+m[3], m[2] - 1, +m[1]);
    if (!d || d.getDate() !== +m[1] || d.getMonth() !== m[2] - 1 || d > new Date()) return 'Use a real date as DDMMYYYY';
  }
  if (f.year && !(Number.isInteger(+v) && +v >= 2000 && +v <= 2040)) return 'Year must be 2000 to 2040';
  return '';
};
export default function Form({ fields, submit, onSubmit, children }) {
  const blank = () => Object.fromEntries(fields.map((f) => [f.name, f.initial ?? '']));
  const [v, setV] = useState(blank);
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  async function send(e) {
    e.preventDefault();
    const errs = Object.fromEntries(fields.map((f) => [f.name, check(f, v[f.name])]));
    setErrors(errs); setMsg('');
    if (Object.values(errs).some(Boolean)) return;
    setBusy(true);
    try { await onSubmit(v); setV(blank()); } catch (err) { setMsg(err.message); }
    setBusy(false);
  }
  return (
    <form className="panel" onSubmit={send} noValidate>
      {fields.map(({ name, label, options, type = 'text' }) => {
        const props = { name, value: v[name], onChange: (e) => setV({ ...v, [name]: e.target.value }) };
        return (
          <label key={name}>{label}
            {options ? <select {...props}>{options.map((o) => <option key={o}>{o}</option>)}</select> : <input type={type} {...props} />}
            {errors[name] && <span className="error">{errors[name]}</span>}
          </label>
        );
      })}
      {children}
      {msg && <p className="error" role="alert">{msg}</p>}
      <button disabled={busy}>{busy ? 'Please wait…' : submit}</button>
    </form>
  );
}
