import { ArrowUpRight } from 'lucide-react';
import type { ProjectCard } from '../data/explore';

export function Cards({items}:{items:ProjectCard[]}){
  return <div className="project-grid">{items.map(p=><article className="project-card" key={p.id} data-project={p.id}>
    <a className="project-thumb" href={'/projects/'+p.id+'/'} aria-label={'Case study: '+p.title}>
      <img src={p.cardImage??p.image} width="610" height="360" alt="" loading="lazy" decoding="async"/>
      <span className="thumb-arrow" aria-hidden="true"><ArrowUpRight size={18}/></span>
    </a>
    <div className="project-body">
      <p className="card-meta"><span>{p.category}</span><span>{p.year}</span></p>
      <h3><a href={'/projects/'+p.id+'/'}>{p.title}</a></h3><p className="project-summary">{p.summary}</p>
      <ul className="tags" aria-label="Technologies">{p.stack.slice(0,4).map(t=><li key={t}>{t}</li>)}</ul>
      <span className="card-status"><i></i>{p.status}</span>
    </div>
  </article>)}</div>;
}
