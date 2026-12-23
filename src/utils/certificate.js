import { makeQR } from './qr';
export async function renderCertificate(c) {
  const el = Object.assign(document.createElement('canvas'), { width: 1200, height: 850 });
  const x = el.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, 1200, 850);
  x.strokeStyle = '#173f5f'; x.lineWidth = 12; x.strokeRect(30, 30, 1140, 790);
  x.fillStyle = '#173f5f'; x.textAlign = 'center';
  const line = (t, y, size) => { x.font = `${size}px Georgia, serif`; x.fillText(t, 600, y, 1050); };
  line(c.college, 130, 48); line(c.title, 220, 36); line('This certifies that', 290, 24);
  line(c.name, 360, 56); line(`Roll number ${c.rollNumber}, ${c.department}`, 415, 26);
  line(c.description, 475, 26); line(`Certificate ID ${c.certificateId}. Issued ${c.date}`, 530, 22);
  const img = new Image();
  img.src = await makeQR(c);
  await img.decode();
  x.drawImage(img, 470, 550, 260, 260);
  return el.toDataURL('image/png');
}
