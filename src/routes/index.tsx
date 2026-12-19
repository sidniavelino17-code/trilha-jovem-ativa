import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, BookOpen, HeartHandshake } from 'lucide-react';
import { activities, categories, metadata } from '@/lib/catalog';

export const Route = createFileRoute('/')({
 head: () => metadata('Seja muito bem-vindo(a)!', 'FJU — mais conexão, mais propósito e 372 dinâmicas em 12 categorias para encontros de jovens.'),
 component: Welcome
});

function Welcome() {
 return <div className="fju-welcome">
  <div className="fju-ribbons" aria-hidden="true"><span /><span /><span /></div>
  <div className="fju-brand">
   <div className="fju-wordmark"><span className="fju-flame" aria-hidden="true">〰</span><strong>FJU</strong></div>
   <p className="fju-verse">“Porque para Deus nada<br />é impossível.”</p>
   <span className="fju-reference"><i />Lucas 1:37<i /></span>
  </div>
  <div className="fju-emblem" aria-hidden="true">
   <span className="fju-orbit orbit-a" /><span className="fju-orbit orbit-b" />
   <span className="fju-emblem-book"><BookOpen size={76} strokeWidth={1.6} /></span>
   <span className="fju-emblem-heart"><HeartHandshake size={36} strokeWidth={1.8} /></span>
   <span className="fju-spark spark-a">✦</span><span className="fju-spark spark-b">✧</span><span className="fju-spark spark-c">✦</span>
  </div>
  <div className="fju-welcome-copy">
   <span className="fju-kicker"><i />BONS ENCONTROS COMEÇAM AQUI<i /></span>
   <h1>Seja muito<br />bem-vindo(a)!</h1>
   <span className="fju-underline" />
   <p>Mais conexão. Mais propósito.<br />Momentos que fazem a diferença.</p>
  </div>
  <div className="fju-counts">
   <div><strong>{activities.length}</strong><span>dinâmicas</span></div>
   <i />
   <div><strong>{categories.length}</strong><span>categorias</span></div>
  </div>
  <Link to="/inicio" className="fju-start">COMEÇAR AGORA <ArrowRight size={20} aria-hidden="true" /></Link>
  <p className="fju-footer">MAIS CONEXÃO. MAIS PROPÓSITO. <span>✦</span></p>
 </div>;
}
