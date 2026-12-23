import { useEffect, useState } from 'react';
import { renderCertificate } from '../utils/certificate';
export default function CertCard({ cert }) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  useEffect(() => { renderCertificate(cert).then(setUrl, () => setError('Preview failed.')); }, [cert]);
  if (error) return <p className="error">{error}</p>;
  if (!url) return <p>Preparing preview…</p>;
  return (
    <figure>
      <img src={url} alt={`${cert.title} certificate for ${cert.name}`} />
      {cert.certificateId !== 'PREVIEW' && <a className="btn" href={url} download={`${cert.certificateId}.png`}>Download PNG</a>}
    </figure>
  );
}
