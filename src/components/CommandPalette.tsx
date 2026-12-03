import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Command as CommandIcon,CornerDownLeft,Radio,Search,X} from 'lucide-react';
import {searchCommands,type Command} from '../data/explore';

export default function CommandPalette({commands}:{commands:Command[]}){
  const dialog=useRef<HTMLDialogElement>(null),input=useRef<HTMLInputElement>(null),trigger=useRef<HTMLButtonElement>(null),returnFocus=useRef<HTMLElement|null>(null),list=useRef<HTMLUListElement>(null);
  const [query,setQuery]=useState(''),[secret,setSecret]=useState(false);
  const matches=searchCommands(commands,query);
  function open(){
    if(!dialog.current||dialog.current.open)return;
    returnFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
    setQuery('');setSecret(false);dialog.current.showModal();requestAnimationFrame(()=>input.current?.focus());
  }
  useEffect(()=>{
    const handle=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(dialog.current?.open)dialog.current.close();else open();}};
    window.addEventListener('keydown',handle);return()=>window.removeEventListener('keydown',handle);
  },[]);
  function keyControl(e:React.KeyboardEvent<HTMLDialogElement>){
    if(secret)return;
    const result=[...(list.current?.querySelectorAll<HTMLElement>('[data-result]')||[])];
    const index=result.indexOf(document.activeElement as HTMLElement);
    if(e.key==='ArrowDown'&&result.length){e.preventDefault();result[(index+1)%result.length].focus();}
    if(e.key==='ArrowUp'&&result.length){e.preventDefault();if(index===0)input.current?.focus();else result[index===-1?result.length-1:index-1].focus();}
    if(e.key==='Enter'&&document.activeElement===input.current&&result.length){e.preventDefault();result[0].click();}
  }
  return <>
    <button ref={trigger} type="button" className="command-trigger" onClick={open} aria-keyshortcuts="Control+K Meta+K"><CommandIcon size={17}/><span className="sr-only">Open command palette </span><kbd>Ctrl K</kbd></button>
    <dialog ref={dialog} aria-labelledby="cmd-title" className="command-dialog" onKeyDown={keyControl} onClose={()=>{(returnFocus.current||trigger.current)?.focus();}}>
      <div className="cmd-head"><h2 id="cmd-title">Command palette</h2><form method="dialog"><button className="icon" aria-label="Close command palette"><X size={21}/></button></form></div>
      {secret?<div className="secret"><Radio size={28}/><h3>Signal decoded.</h3><p>Curiosity detected. You found the hidden transmission.</p><button type="button" className="button secondary" onClick={()=>{setSecret(false);requestAnimationFrame(()=>input.current?.focus());}}>Back to commands</button></div>:<>
        <label className="cmd-search"><Search size={20}/><span className="sr-only">Search commands</span><input type="search" ref={input} value={query} placeholder="Search projects, pages, technologies…" onChange={e=>setQuery(e.target.value)}/></label>
        <p className="sr-only" role="status">{matches.length} commands</p>
        {matches.length?<ul ref={list} className="command-list">{matches.map(c=><li key={c.group+':'+c.title}>{c.group==='Extras'?<button type="button" data-result onClick={()=>{setSecret(true);requestAnimationFrame(()=>dialog.current?.querySelector<HTMLButtonElement>('.secret button')?.focus());}}><span>{c.title}<small>{c.description}</small></span><span>{c.group}</span></button>:<a href={c.href} data-result onClick={()=>dialog.current?.close()}><span>{c.title}<small>{c.description}</small></span><span>{c.group}<ArrowUpRight size={15}/></span></a>}</li>)}</ul>:<p className="cmd-empty">No results. Try a shorter search.</p>}
        <div className="cmd-foot"><span>↑ ↓ Navigate</span><span><CornerDownLeft size={14}/> Select</span><span>Esc Close</span></div>
      </>}
    </dialog>
  </>;
}
