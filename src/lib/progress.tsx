import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { toggleCompleted, validCompleted } from './catalog';
import { recordMemberActivity } from './member-activity';
const KEY = 'dinamicas-jovens:concluidas:v1';
const Context = createContext<{ completed: string[]; ready: boolean; warning: string; toggle: (id: string) => void }>({ completed: [], ready: false, warning: '', toggle: () => {} });
export function ProgressProvider({ children }: { children: ReactNode }) {
 const [completed, setCompleted] = useState<string[]>([]);
 const [ready, setReady] = useState(false);
 const [warning, setWarning] = useState('');
 useEffect(() => {
  function read() { try { setCompleted(validCompleted(JSON.parse(localStorage.getItem(KEY) ?? '[]'))); } catch { setWarning('Não foi possível ler o progresso neste aparelho.'); } }
  read(); setReady(true);
  const sync = (event: StorageEvent) => { if (event.key === KEY) read(); };
  window.addEventListener('storage', sync); return () => window.removeEventListener('storage', sync);
 }, []);
 function toggle(id: string) {
  const wasCompleted = completed.includes(id);
  const next = toggleCompleted(completed, id);
  try { localStorage.setItem(KEY, JSON.stringify(next)); setWarning(''); } catch { setWarning('O progresso está atualizado nesta sessão, mas o aparelho não permitiu salvá-lo.'); }
  setCompleted(next);
  if (!wasCompleted && next.includes(id)) void recordMemberActivity('dynamic_completed', id);
 }
 return <Context.Provider value={{ completed, ready, warning, toggle }}>{children}</Context.Provider>;
}
export function useProgress() { return useContext(Context); }
