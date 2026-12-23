import Data from '../../components/Data';
import { getContacts } from '../../services/api';

export default function Contact() {
  return <><h1>Contact admin</h1><p className="sub">Reach your institution directly.</p>
    <Data load={getContacts} empty="No contacts listed.">{(l) => <div className="grid">{l.map((i) => <article className="panel" key={i.code}><h3>{i.college}</h3><p>{i.email}<br />{i.phone}</p></article>)}</div>}</Data></>;
}
