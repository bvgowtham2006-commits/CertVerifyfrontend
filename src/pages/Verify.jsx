import { useCallback, useState } from 'react';
import Scanner from '../components/Scanner';
import Form from '../components/Form';
import { verifyCertificate } from '../services/api';

export default function Verify() {
  const [mode, setMode] = useState('scan');
  const [result, setResult] = useState(null);
  const run = useCallback(async (input) => {
    setResult({ status: 'CHECKING' });
    try { setResult(await verifyCertificate(input)); } catch { setResult({ status: 'ERROR' }); }
  }, []);
  const scanned = useCallback((text) => {
    try {
      const d = JSON.parse(text);
      if (typeof d.name !== 'string' || typeof d.certificateId !== 'string') throw new Error();
      run(d);
    } catch { setResult({ status: 'INVALID', raw: text }); }
  }, [run]);
  const r = result?.record;
  return (
    <>
      <h1>Verify certificate</h1>
      {['scan', 'manual'].map((m) => <button key={m} className={mode === m ? '' : 'ghost'} onClick={() => { setMode(m); setResult(null); }}>{m === 'scan' ? 'Scan or upload QR' : 'Enter details'}</button>)}
      {mode === 'scan' ? <Scanner onText={scanned} /> : <Form fields={[{ name: 'certificateId', label: 'Certificate ID' }, { name: 'name', label: 'Name' }]} submit="Verify" onSubmit={run} />}
      {result && (
        <div className={`result ${result.status}`} role="status">
          <h2>{result.status}</h2>
          <p>{{ VALID: 'Matches the record and the ledger hash.', TAMPERED: 'The record no longer matches the ledger hash.', INVALID: 'No record matches these details.', CHECKING: 'Checking…', ERROR: 'Verification could not run. Try again.' }[result.status]}</p>
          {result.raw && <p style={{ overflowWrap: 'anywhere' }}>Captured: {result.raw}</p>}
          {r && <p>{r.name}, {r.rollNumber}<br />{r.title}, {r.college}<br />{r.certificateId}, issued {r.date}</p>}
        </div>
      )}
    </>
  );
}
