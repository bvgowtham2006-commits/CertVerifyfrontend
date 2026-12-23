import { useCallback } from 'react';
import Data from '../../components/Data';
import CertCard from '../../components/CertCard';
import { useAuth } from '../../context/AuthContext';
import { getCertificates } from '../../services/api';

export default function Certificates() {
  const { user } = useAuth();
  const load = useCallback(() => getCertificates(user.rollNumber), [user]);
  return <><h1>My certificates</h1><p className="sub">Preview and download your certificates.</p>
    <Data load={load} empty="No certificates issued to you yet.">{(l) => <div className="grid">{l.map((c) => <CertCard key={c.certificateId} cert={c} />)}</div>}</Data></>;
}
