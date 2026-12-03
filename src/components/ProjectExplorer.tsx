import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { filterArchive, type ProjectCard } from '../data/explore';
import { Cards } from './ProjectCards';

const blank={category:'',tech:'',query:''};
export default function ProjectExplorer({projects,technologies}:{projects:ProjectCard[];technologies:string[]}){
  const [filters,setFilters]=useState(blank);
  const categories=['School','Personal','Client demo','Thesis'];
  const read=()=>{
    const p=new URLSearchParams(location.search);
    return {category:p.get('category')||'',tech:p.get('tech')||'',query:p.get('q')||''};
  };
  useEffect(()=>{const sync=()=>setFilters(read());sync();window.addEventListener('popstate',sync);return()=>window.removeEventListener('popstate',sync);},[]);
  function apply(next:typeof filters){
    setFilters(next);
    const url=new URL(location.href);
    for(const [key,value] of [['category',next.category],['tech',next.tech],['q',next.query]])value?url.searchParams.set(key,value):url.searchParams.delete(key);
    history.replaceState(null,'',url);
  }
  const shown=filterArchive(projects,filters);
  const thesis=filters.category==='Thesis'&&!filters.tech&&!filters.query;
  return <section aria-label="Project explorer">
    <div className="archive-controls panel">
      <div className="filter-top"><label><span>Search projects</span><span className="search-wrap"><Search size={18}/><input type="search" value={filters.query} placeholder="Project, role, or technology" onChange={e=>apply({...filters,query:e.target.value})}/></span></label>
      <label><span>Technology</span><select value={filters.tech} onChange={e=>apply({...filters,tech:e.target.value})}><option value="">All technologies</option>{technologies.map(t=><option key={t}>{t}</option>)}</select></label></div>
      <div className="filter-chips" aria-label="Project categories" role="group">{['',...categories].map(category=><button className="chip" type="button" aria-pressed={filters.category===category} key={category} onClick={()=>apply({...filters,category})}>{category||'All work'}</button>)}</div>
    </div>
    <div className="results"><p role="status">{thesis?'1 research entry':shown.length+' '+(shown.length===1?'case study':'case studies')}</p><button type="button" className="text-link" onClick={()=>apply(blank)}>Reset filters</button></div>
    {thesis?<article className="panel empty"><p className="eyebrow">RESEARCH LOG · IN PROGRESS</p><h2>Thesis research</h2><p>No title or findings have been published.</p><a href="/thesis/" className="button primary">Open thesis log</a></article>:shown.length?<Cards items={shown}/>:<div className="panel empty"><h2>No published matches.</h2><p>Try another filter. Some technologies in the constellation don’t have a related case study yet.</p><button className="button primary" type="button" onClick={()=>apply(blank)}>Clear filters</button></div>}
  </section>;
}
