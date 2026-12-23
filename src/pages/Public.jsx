import { Link, useNavigate, useParams } from 'react-router-dom';
import Form from '../components/Form';
import { useAuth } from '../context/AuthContext';
import { loginStudent, loginInstitution, registerStudent } from '../services/api';
import { DEPARTMENTS } from '../utils/constants';

export function Landing() {
  return (
    <section className="hero">
      <h1>Check a certificate is genuine</h1>
      <p>Scan its QR code or type its ID. No account needed.</p>
      <Link className="btn big" to="/verify">Verify certificate</Link>
      <p><Link to="/login/student">Student login</Link> <Link to="/login/institution">Institution login</Link></p>
    </section>
  );
}
const email = { name: 'email', label: 'Email', type: 'email' };
const dob = { name: 'password', label: 'Date of birth (DDMMYYYY)', type: 'password', dob: true };
export function Login() {
  const { role } = useParams();
  const { signIn } = useAuth();
  const go = useNavigate();
  const student = role === 'student';
  const fields = student ? [email, dob] : [{ name: 'college', label: 'College name' }, { name: 'code', label: 'College code' }, { name: 'password', label: 'Password', type: 'password' }];
  return (
    <>
      <h1>{student ? 'Student' : 'Institution'} login</h1>
      <Form key={role} fields={fields} submit="Log in" onSubmit={async (v) => {
        const u = await (student ? loginStudent : loginInstitution)(v);
        signIn(u); go(`/${u.role}`);
      }} />
      {student && <p><Link to="/register">Create a student account</Link></p>}
    </>
  );
}
export function Register() {
  const go = useNavigate();
  const fields = [{ name: 'name', label: 'Full name' }, email, { name: 'department', label: 'Department', options: DEPARTMENTS, initial: 'CSE' },
    { name: 'passoutYear', label: 'Passout year', year: true }, { name: 'rollNumber', label: 'Roll number' }, dob];
  return <><h1>Student registration</h1><Form fields={fields} submit="Register" onSubmit={async (v) => { await registerStudent(v); go('/login/student'); }} /></>;
}
