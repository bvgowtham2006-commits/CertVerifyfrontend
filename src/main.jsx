import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Landing, Login, Register } from './pages/Public';
import Verify from './pages/Verify';
import Dashboard from './components/Dashboard';
import Overview from './pages/Overview';
import Certificates from './pages/student/Certificates';
import RaiseTicket from './pages/student/Tickets';
import Contact from './pages/student/Contact';
import Students from './pages/institution/Students';
import Issue from './pages/institution/Issue';
import History from './pages/institution/History';
import Inbox from './pages/institution/Tickets';
import './styles.css';

function Guard({ role, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to={`/login/${role}`} replace />;
  return user.role === role ? children : <Navigate to={`/${user.role}`} replace />;
}
function Header() {
  const { user, signOut } = useAuth();
  return <header><Link to="/">CertVerify</Link><Link to="/verify">Verify</Link>{user && <><Link to={`/${user.role}`}>Dashboard</Link><button onClick={signOut}>Log out</button></>}</header>;
}
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/verify" element={<Verify />} />
          <Route path="/login/:role" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/student" element={<Guard role="student"><Dashboard role="student" /></Guard>}>
            <Route index element={<Overview role="student" />} />
            <Route path="certificates" element={<Certificates />} />
            <Route path="tickets" element={<RaiseTicket />} />
            <Route path="contact" element={<Contact />} />
          </Route>
          <Route path="/institution" element={<Guard role="institution"><Dashboard role="institution" /></Guard>}>
            <Route index element={<Overview role="institution" />} />
            <Route path="students" element={<Students />} />
            <Route path="issue" element={<Issue />} />
            <Route path="history" element={<History />} />
            <Route path="tickets" element={<Inbox />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </AuthProvider>
  </BrowserRouter>
);
