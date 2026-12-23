import { createContext, useContext, useState } from 'react';
const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('cv_session') || 'null'));
  const signIn = (u) => { localStorage.setItem('cv_session', JSON.stringify(u)); setUser(u); };
  const signOut = () => { localStorage.removeItem('cv_session'); setUser(null); };
  return <Ctx.Provider value={{ user, signIn, signOut }}>{children}</Ctx.Provider>;
}
