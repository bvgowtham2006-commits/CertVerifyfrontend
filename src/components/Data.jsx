import { useCallback, useEffect, useState } from 'react';
// Loading, error and empty states for every data view
export default function Data({ load, empty, children }) {
  const [state, setState] = useState({ loading: true });
  const reload = useCallback(() => load().then((data) => setState({ data }), (e) => setState({ error: e.message })), [load]);
  useEffect(() => { reload(); }, [reload]);
  if (state.loading) return <p>Loading…</p>;
  if (state.error) return <p className="error">Could not load: {state.error} <button onClick={reload}>Retry</button></p>;
  if (!state.data.length) return <p className="muted">{empty}</p>;
  return children(state.data, reload);
}
