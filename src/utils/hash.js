export async function hashCertificate({ rollNumber, certificateId, name }) {
  // Fixed key order gives canonical JSON
  const json = JSON.stringify({ certificateId, name: name.trim(), rollNumber });
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(json));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
