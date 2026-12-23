import { useState } from 'react';
import Form from '../../components/Form';
import { getTickets, updateTicket } from '../../services/api';
import Data from '../../components/Data';

const STATUSES = ['Open', 'In Progress', 'Resolved'];

function Ticket({ t, reload }) {
  const [error, setError] = useState('');
  const set = async (changes) => { try { await updateTicket(t.id, changes); await reload(); } catch (e) { setError(e.message); } };
  return (
    <article className="panel"><h3>{t.subject}</h3><p>{t.category}, from {t.from}, {t.status}</p><p>{t.description}</p>
      {t.reply && <p><b>Reply:</b> {t.reply}</p>}
      {t.status !== 'Resolved' && <><Form fields={[{ name: 'reply', label: 'Reply' }]} submit="Send reply" onSubmit={({ reply }) => set({ reply, status: 'In Progress' })} />
        <button onClick={() => set({ status: 'Resolved' })}>Resolve</button></>}
      <p className="error">{error}</p></article>
  );
}
function Tickets({ list, reload }) {
  const [status, setStatus] = useState('Open');
  const shown = list.filter((t) => t.status === status);
  return <>{STATUSES.map((s) => <button key={s} className={s === status ? '' : 'ghost'} onClick={() => setStatus(s)}>{s}</button>)}
    {shown.length ? shown.map((t) => <Ticket key={t.id} t={t} reload={reload} />) : <p>No {status.toLowerCase()} tickets.</p>}</>;
}

export default function TicketsPage() {
  return <><h1>Ticket inbox</h1><p className="sub">Reply to and resolve student requests.</p>
    <Data load={getTickets} empty="No tickets yet.">{(l, r) => <Tickets list={l} reload={r} />}</Data></>;
}
