import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, BookOpen, HeartHandshake, CircleCheck } from 'lucide-react';
import { activities, categories, metadata } from '@/lib/catalog';
export const Route = createFileRoute('/')({ head: () => metadata('Seja muito bem-vindo(a)!', '36 dinâmicas práticas para criar conexões, fortalecer a fé e transformar seus encontros de jovens.'), component: Welcome });
function Welcome() {
 return <><div className="welcome-art" aria-hidden="true"><span className="orbit orbit-one" /><span className="orbit orbit-two" /><span className="art-star star-one">✦</span><span className="art-star star-two">✧</span><span className="art-dot" /><span className="art-book"><BookOpen size={52} strokeWidth={1.5} /><span className="book-star">✦</span></span><span className="art-heart"><HeartHandshake size={25} strokeWidth={1.7} /></span></div>
 <div className="welcome-copy"><span className="eyebrow">BONS ENCONTROS COMEÇAM AQUI</span><h1>Seja muito<br />bem-vindo(a)!</h1><p>Mais conexão. Mais propósito.<br />Momentos que fazem a diferença.</p></div>
 <div className="welcome-stats"><div><strong>{activities.length}</strong><span>dinâmicas</span></div><span className="stat-divider" /><div><strong>{categories.length}</strong><span>categorias</span></div></div>
 <Link to="/inicio" className="primary-button start-button">🚀 COMEÇAR AGORA <ArrowRight size={18} aria-hidden="true" /></Link>
 <p className="welcome-caption">Um encontro de cada vez. Uma vida de cada vez.</p>
 <div className="welcome-benefits"><div><CircleCheck size={17} aria-hidden="true" /><span>Passo a passo para conduzir com confiança</span></div><div><CircleCheck size={17} aria-hidden="true" /><span>Atividades com opções sem custo</span></div><div><CircleCheck size={17} aria-hidden="true" /><span>Seu progresso salvo neste aparelho</span></div></div>
 <footer className="welcome-footer"><span aria-hidden="true">✦</span> FEITO PARA CONECTAR E INSPIRAR</footer></>;
}
