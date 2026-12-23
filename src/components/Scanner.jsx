import { useEffect, useRef, useState } from 'react';
import { readQr } from '../utils/readQr';

export default function Scanner({ onText }) {
  const video = useRef(null);
  const [on, setOn] = useState(true); // camera opens with the page
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!on) return undefined;
    let stream;
    let timer;
    let stopped = false;
    const tick = async () => {
      const v = video.current;
      let text;
      try { text = v.videoWidth && await readQr(v, v.videoWidth, v.videoHeight); } catch { setMessage('The QR reader failed. Reload the page.'); }
      if (stopped) return;
      if (text) { setOn(false); setMessage('QR code read.'); onText(text); return; }
      timer = setTimeout(tick, 100);
    };
    (async () => {
      try {
        const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } } });
        if (stopped) { s.getTracks().forEach((t) => t.stop()); return; }
        stream = s;
        video.current.srcObject = s;
        await video.current.play();
        if (!stopped) tick();
      } catch {
        if (!stopped) { setOn(false); setMessage('Camera could not start. Allow camera access or upload an image.'); }
      }
    })();
    return () => { stopped = true; clearTimeout(timer); stream?.getTracks().forEach((t) => t.stop()); };
  }, [on, onText]);

  async function upload(e) {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    setOn(false);
    try {
      const img = await createImageBitmap(file);
      const text = await readQr(img, img.width, img.height);
      setMessage(text ? 'QR code read.' : 'No QR code found. Try a sharper image.');
      if (text) onText(text);
    } catch {
      setMessage('That file is not a readable image.');
    }
  }

  return (
    <div className="panel">
      <button type="button" onClick={() => { setMessage(''); setOn(!on); }}>{on ? 'Stop camera' : 'Scan again'}</button>
      {on && <><video ref={video} muted playsInline style={{ width: '100%', borderRadius: 8 }} /><p>Looking for a QR code. Hold it steady and fill about half the view.</p></>}
      <label>Or upload a QR or certificate image<input type="file" accept="image/*" onChange={upload} /></label>
      <p role="status">{message}</p>
    </div>
  );
}
