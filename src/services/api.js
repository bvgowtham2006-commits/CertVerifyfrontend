// MOCK database. Replace each export with fetch() calls; keep names and return shapes.
import { seed } from './mockData';
import { storeHash, getHash } from './blockchain';
import { hashCertificate } from '../utils/hash';

const KEY = 'cv_db';
const save = (db) => localStorage.setItem(KEY, JSON.stringify(db));
const clean = (s) => s.trim().replace(/\s+/g, ' ').toLowerCase();
const safe = ({ password, ...user }) => user;
let ready;
async function load() {
  ready ??= (async () => {
    if (localStorage.getItem(KEY)) return;
    const db = structuredClone(seed);
    for (const certificateId of ['CERT-1001', 'CERT-1002']) {
      const s = db.students[0];
      const c = { certificateId, name: s.name, rollNumber: s.rollNumber, department: s.department, college: db.institutions[0].college, title: 'Course Completion', description: 'Completed the programme successfully.', date: '2026-01-15' };
      c.hash = await hashCertificate(c);
      await storeHash(c.hash, certificateId);
      // CERT-1002 is altered after anchoring, to demonstrate TAMPERED
      if (certificateId === 'CERT-1002') c.name = 'bvgowtham k';
      db.certificates.push(c);
    }
    save(db);
  })();
  await ready;
  return JSON.parse(localStorage.getItem(KEY));
}

export async function loginStudent({ email, password }) {
  const u = (await load()).students.find((s) => s.email === email.toLowerCase());
  if (!u) throw new Error('No account exists for this email.');
  if (u.password !== password) throw new Error('Wrong date of birth.');
  return { ...safe(u), role: 'student' };
}
export async function loginInstitution({ college, code, password }) {
  const u = (await load()).institutions.find((i) => i.college.toLowerCase() === college.trim().toLowerCase() && i.code === code && i.password === password);
  if (!u) throw new Error('College name, code or password is wrong.');
  return { ...safe(u), role: 'institution' };
}
export async function registerStudent(data) {
  const db = await load();
  const email = data.email.toLowerCase();
  if (db.students.some((s) => s.email === email || s.rollNumber === data.rollNumber)) throw new Error('This email or roll number is already registered.');
  db.students.push({ ...data, email, name: data.name.trim(), department: data.department || 'CSE', passoutYear: Number(data.passoutYear) });
  save(db);
}
export async function getStudents() {
  const db = await load();
  return db.students.map((s) => ({ ...safe(s), status: db.certificates.some((c) => c.rollNumber === s.rollNumber) ? 'Issued' : 'Pending' }));
}
export async function getCertificates(rollNumber) {
  const list = (await load()).certificates;
  return rollNumber ? list.filter((c) => c.rollNumber === rollNumber) : list;
}
export async function issueCertificates(students, { title, description }, college) {
  for (const s of students) {
    const c = { certificateId: `CERT-${crypto.randomUUID().slice(0, 8).toUpperCase()}`, name: s.name, rollNumber: s.rollNumber, department: s.department, college, title, description, date: new Date().toISOString().slice(0, 10) };
    c.hash = await hashCertificate(c);
    await storeHash(c.hash, c.certificateId); // anchor first, so no unanchored record is saved
    const db = await load();
    db.certificates.push(c);
    save(db);
  }
}
export async function verifyCertificate({ certificateId, name, rollNumber }) {
  const record = (await load()).certificates.find((c) => c.certificateId.toUpperCase() === certificateId.trim().toUpperCase());
  const same = record && clean(record.name) === clean(name) && (!rollNumber || record.rollNumber === rollNumber);
  if (!same) return { status: 'INVALID' };
  const ok = (await hashCertificate(record)) === (await getHash(record.certificateId));
  return { status: ok ? 'VALID' : 'TAMPERED', record };
}
export async function getTickets() { return (await load()).tickets; }
export async function createTicket(data, user) {
  const db = await load();
  db.tickets.push({ ...data, id: crypto.randomUUID(), from: `${user.name} (${user.rollNumber})`, status: 'Open', reply: '' });
  save(db);
}
export async function updateTicket(id, changes) {
  const db = await load();
  db.tickets = db.tickets.map((t) => (t.id === id ? { ...t, ...changes } : t));
  save(db);
}
export async function getContacts() { return (await load()).institutions.map(safe); }
