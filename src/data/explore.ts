export type ProjectCard={id:string;title:string;subtitle:string;category:string;status:string;year:number;role:string;stack:string[];summary:string;image:string;cardImage?:string;alt:string;mediaType:string;rank:number;featured:boolean;repository?:string;demo?:string};
export const byRank=(a:ProjectCard,b:ProjectCard)=>a.rank-b.rank;
export const normalize=(input:string)=>input.trim().toLowerCase();
export const techHref=(tech:string)=>'/projects/?tech='+encodeURIComponent(tech);
export function filterArchive(projects:ProjectCard[],filters:{category:string;tech:string;query:string}){
  const {category,tech,query}=filters;
  const tokens=normalize(query).split(/\s+/).filter(Boolean);
  return projects.filter(p=>{
    const haystack=normalize([p.title,p.subtitle,p.summary,p.category,p.role,...p.stack].join(' '));
    return (!category||p.category===category)&&(!tech||p.stack.includes(tech))&&tokens.every(t=>haystack.includes(t));
  }).sort(byRank);
}
export type Command={title:string;description:string;href:string;group:'Pages'|'Projects'|'Technologies'|'Extras';keywords?:string};
export function searchCommands(commands:Command[],query:string){
  const tokens=normalize(query).split(/\s+/).filter(Boolean);
  return commands.filter(c=>tokens.every(t=>normalize([c.title,c.description,c.group,c.keywords].join(' ')).includes(t)));
}
