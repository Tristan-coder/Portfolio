import { useState } from 'react';
import { ArrowRight, Orbit } from 'lucide-react';
import { techGroups } from '../data/site';
import { techHref,type ProjectCard } from '../data/explore';
const nodes=[
  [16,24],[46,14],[72,29],[88,17],[89,55],[72,70],[89,84],[65,89],[38,82],[21,64],[18,45],[10,87]
] as const;
const list=techGroups.flatMap(g=>g.items);
export default function Constellation({projects}:{projects:ProjectCard[]}){
  const [tech,setTech]=useState<string>('React');
  const matches=projects.filter(p=>p.stack.includes(tech));
  const points=nodes.map(([x,y])=>x+','+y).join(' ');
  return <div className="stack-grid">
    <div className="constellation panel" aria-label="Technology constellation">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="const-lines" aria-hidden="true"><ellipse cx="50" cy="51" rx="37" ry="42"/><ellipse cx="50" cy="51" rx="25" ry="30"/><polyline points={points}/>{nodes.map(([x,y],i)=><line key={i} x1="50" y1="51" x2={x} y2={y}/>)}</svg>
      <span className="const-center"><Orbit size={25}/>TECH<br/>UNIVERSE</span>
      {list.map((name,i)=><button key={name} style={{left:nodes[i][0]+'%',top:nodes[i][1]+'%'}} className="node" aria-pressed={tech===name} type="button" onClick={()=>setTech(name)}>{name}</button>)}
      <span className="const-caption">FIG. 01 <b>SKILL ORBITS</b></span>
    </div>
    <div className="stack-panel panel">
      <p className="eyebrow">SELECTED TECHNOLOGY</p><h3>{tech}</h3>
      <p role="status">{matches.length?matches.length+' '+(matches.length===1?'case study uses':'case studies use')+' '+tech+'.':'No published case study uses '+tech+' yet.'}</p>
      {matches.length>0&&<ul className="stack-results">{matches.slice(0,3).map(p=><li key={p.id}><a href={'/projects/'+p.id+'/'}>{p.title}<ArrowRight size={16}/></a></li>)}</ul>}
      <a className="text-link" href={techHref(tech)}>Open filtered archive <ArrowRight size={17}/></a>
      <div className="tech-list" aria-label="Technology list">{techGroups.map(g=><div key={g.name}><h4>{g.name}</h4><div className="filter-chips">{g.items.map(name=><button key={name} className="chip" aria-pressed={tech===name} type="button" onClick={()=>setTech(name)}>{name}</button>)}</div></div>)}</div>
    </div>
  </div>;
}
