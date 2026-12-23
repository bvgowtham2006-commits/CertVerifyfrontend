import { useState } from 'react';
import CertCard from '../../components/CertCard';
import { getCertificates } from '../../services/api';
import Data from '../../components/Data';

function History({ list }) {
  const [open, setOpen] = useState(null);
  return (
    <>
      <div className="scroll"><table><thead><tr><th>Date</th><th>Student</th><th>ID</th><th>Status</th><th>Copy</th></tr></thead>
        <tbody>{list.map((c) => <tr key={c.certificateId}><td>{c.date}</td><td>{c.name}</td><td>{c.certificateId}</td><td>Issued</td><td><button onClick={() => setOpen(c)}>Open</button></td></tr>)}</tbody></table></div>
      {open && <CertCard key={open.certificateId} cert={open} />}
    </>
  );
}

export default function HistoryPage() {
  return <><h1>Issued history</h1><p className="sub">Every certificate you have issued.</p>
    <Data load={getCertificates} empty="No certificates issued yet.">{(l) => <History list={l} />}</Data></>;
}
