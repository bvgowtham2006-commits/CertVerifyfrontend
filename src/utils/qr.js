import QRCode from 'qrcode';
export const makeQR = ({ rollNumber, certificateId, name, hash }) =>
  QRCode.toDataURL(JSON.stringify({ rollNumber, certificateId, name, hash }), { width: 520, margin: 4, errorCorrectionLevel: 'L' });
