import { useEffect, useState } from 'react';
export function HomeMotion(){
 const [paused,setPaused]=useState(false);
 useEffect(()=>{
  const root=document.querySelector('.rd-home'); if(!root)return;
  const targets=root.querySelectorAll('.an-about,.rd-wid__head,.rd-row,.rd-feat .rd-lockup,.rd-proj,.rd-talk .rd-lockup,.rd-form,.rd-alt,.rd-signoff');
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('polish-arrived');observer.unobserve(e.target)}}),{threshold:.08});
  targets.forEach(t=>observer.observe(t));
  const hero=root.querySelector('.landing--cover');
  const ambient=new IntersectionObserver(entries=>root.classList.toggle('polish-offscreen',!entries[0].isIntersecting));
  if(hero)ambient.observe(hero);
  return()=>{observer.disconnect();ambient.disconnect();root.classList.remove('polish-offscreen')};
 },[]);
 useEffect(()=>{const root=document.querySelector('.rd-home');root?.classList.toggle('polish-paused',paused);return()=>root?.classList.remove('polish-paused')},[paused]);
 return <button type="button" className="polish-motion-toggle" aria-pressed={paused} onClick={()=>setPaused(v=>!v)}>{paused?'resume motion':'pause motion'}</button>;
}
