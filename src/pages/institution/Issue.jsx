import { useState } from 'react';
import Form from '../../components/Form';
import CertCard from '../../components/CertCard';
import { useAuth } from '../../context/AuthContext';
import { getStudents, issueCertificates } from '../../services/api';
import Data from '../../components/Data';

function Issue({ students }) {
  const { user } = useAuth();
  const [picked, setPicked] = useState([]);
  const [draft, setDraft] = useState(null);
  const [done, setDone] = useState('');
  const chosen = students.filter((s) => picked.includes(s.rollNumber));
  const toggle = (r) => { setDone(''); setPicked(picked.includes(r) ? picked.filter((x) => x !== r) : [...picked, r]); };
  return (
    <>
      <fieldset><legend>Select students</legend>{students.map((s) => <label key={s.rollNumber} className="check"><input type="checkbox" checked={picked.includes(s.rollNumber)} onChange={() => toggle(s.rollNumber)} />{s.name}, {s.rollNumber}</label>)}</fieldset>
      <Form fields={[{ name: 'title', label: 'Certificate title' }, { name: 'description', label: 'Description' }]} submit="Preview" onSubmit={async (v) => {
        if (!chosen.length) throw new Error('Select at least one student.');
        setDone(''); setDraft(v);
      }} />
      {draft && chosen[0] && <>
        <p>Sample for {chosen[0].name}. The final ID and hash are set on issue.</p>
        <CertCard key={JSON.stringify([draft, picked])} cert={{ ...chosen[0], ...draft, college: user.college, certificateId: 'PREVIEW', hash: 'preview', date: 'on issue' }} />
        <button onClick={async () => {
          const d = draft; setDraft(null); setDone('Issuing…');
          try { await issueCertificates(chosen, d, user.college); setPicked([]); setDone(`Issued ${chosen.length} certificate(s).`); }
          catch (e) { setDone(`Issuing failed: ${e.message}`); }
        }}>Issue {chosen.length} certificate(s)</button>
      </>}
      <p role="status">{done}</p>
    </>
  );
}

export default function IssuePage() {
  return <><h1>Issue certificate</h1><p className="sub">Select students, preview, then issue.</p>
    <Data load={getStudents} empty="Register a student first.">{(l) => <Issue students={l} />}</Data></>;
}
