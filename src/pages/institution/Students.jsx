import { useState } from 'react';
import { getStudents } from '../../services/api';
import Data from '../../components/Data';

function Students({ list }) {
  const [dept, setDept] = useState('All');
  const depts = [...new Set(list.map((s) => s.department))];
  const count = (d) => list.filter((s) => d === 'All' || s.department === d).length;
  return (
    <>
      {['All', ...depts].map((d) => <button key={d} className={d === dept ? '' : 'ghost'} onClick={() => setDept(d)}>{d} ({count(d)})</button>)}
      {depts.filter((d) => dept === 'All' || d === dept).map((d) => (
        <div key={d} className="scroll"><h2>{d}</h2><table><thead><tr><th>Name</th><th>Roll</th><th>Email</th><th>Passout</th><th>Certificate</th></tr></thead>
          <tbody>{list.filter((s) => s.department === d).map((s) => <tr key={s.rollNumber}><td>{s.name}</td><td>{s.rollNumber}</td><td>{s.email}</td><td>{s.passoutYear}</td><td>{s.status}</td></tr>)}</tbody></table></div>
      ))}
    </>
  );
}

export default function StudentsPage() {
  return <><h1>Students</h1><p className="sub">Registered students by department.</p>
    <Data load={getStudents} empty="No students registered yet.">{(l) => <Students list={l} />}</Data></>;
}
