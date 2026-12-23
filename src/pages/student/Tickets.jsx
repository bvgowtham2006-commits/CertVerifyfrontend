import { useCallback, useState } from 'react';
import Data from '../../components/Data';
import Form from '../../components/Form';
import { useAuth } from '../../context/AuthContext';
import { createTicket, getTickets } from '../../services/api';

export default function Tickets() {
  const { user } = useAuth();
  const [sent, setSent] = useState(0);
  const load = useCallback(async () => (await getTickets()).filter((t) => t.from.endsWith(`(${user.rollNumber})`)), [user]);
  return <><h1>Raise a ticket</h1><p className="sub">Send a request to your institution and track its status.</p>
    <Form fields={[{ name: 'subject', label: 'Subject' }, { name: 'category', label: 'Category', options: ['Certificate', 'Profile', 'Other'], initial: 'Certificate' }, { name: 'description', label: 'Description' }]}
      submit="Send ticket" onSubmit={async (v) => { await createTicket(v, user); setSent((n) => n + 1); }} />
    <h2>Your tickets</h2>
    <Data key={sent} load={load} empty="You have no tickets.">{(l) => l.map((t) => <article className="panel" key={t.id}><span className="badge">{t.status}</span><h3>{t.subject}</h3><p>{t.description}</p>{t.reply && <p><b>Reply:</b> {t.reply}</p>}</article>)}</Data></>;
}
