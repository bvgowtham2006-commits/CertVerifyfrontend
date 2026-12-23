import { Link } from 'react-router-dom';
import { MODULES } from '../utils/modules';

export default function Overview({ role }) {
  return <><h1>Overview</h1><p className="sub">Choose a module.</p>
    <div className="grid">{MODULES[role].map(([path, label, text]) => <Link className="tile" key={path} to={`/${role}/${path}`}><strong>{label}</strong><span>{text}</span></Link>)}</div></>;
}
