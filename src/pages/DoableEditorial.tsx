import {useEffect,useRef,useState} from 'react';
import {Link} from '../router';
import './doableEditorial.css';

const base='/images/projects/doable-editorial/';
const features=[
 {id:'time',label:'Personalization',short:'Time',title:'Start with the time you have.',text:'Limited time and uncertainty about personal skills can make volunteering feel out of reach. We put four time choices and a skill picker before discovery, so people can start with what they already have.',why:'This reduces the effort of finding a suitable shift and helps people recognize that their existing talents can be useful.',screens:['time','skills']},
 {id:'discovery',label:'Discovery',short:'Discover',title:'Make the right opportunities easier to find.',text:'People may want to help without knowing where they are needed. Cause selection and personalized discovery bring relevant opportunities into one place, with duration, task and location visible before commitment.',why:'People spend less time searching and can make a more informed choice.',screens:['causes','discovery']},
 {id:'crew',label:'Community',short:'Together',title:'Make giving something you do together.',text:'Coordinating with friends or family adds another barrier. The Solo and Crew paths let people choose how to give; Crew voting helps a group agree on a shift, and opportunity details clarify the commitment.',why:'Volunteering becomes a shared plan, not another thing to coordinate alone.',screens:['crew','garden']},
 {id:'impact',label:'Impact',short:'Impact',title:'Show that a little time still matters.',text:'When someone can only give a little time, it may be difficult to see its value. The impact concept makes contributions visible and recognizes small acts of service.',why:'Even a short shift can feel like a meaningful contribution.',screens:['impact']},
];
const screenNames:Record<string,string>={time:'Choose your time',skills:'Share your skills',causes:'Choose your causes',discovery:'Discover opportunities',crew:'Vote with your crew',garden:'Opportunity details',impact:'See your impact'};
const colors=[['Orange','#FE963C'],['Yellow','#F5CB43'],['Pink','#F08DB1'],['Green','#82CB90'],['Ink','#22201F']];
const fonts=[{id:'fredoka',sample:'Solo.',name:'Fredoka Bold',use:'Expressive headlines & focal words'},{id:'jakarta',sample:'A little',name:'Plus Jakarta Sans',use:'Interface & supporting headlines'},{id:'patrick',sample:'on my own',name:'Patrick Hand',use:'Occasional handwritten accents'}];
const inlineQuery='(max-width:900px), (max-height:690px), (prefers-reduced-motion: reduce)';

function RevealWords({text}:{text:string}){
 return <span aria-label={text}>{text.split(' ').map((word,i)=><span className="doable-word" aria-hidden="true" key={i} style={{animationDelay:`${i*48}ms`}}>{word}{' '}</span>)}</span>
}
function Device({name,alt}:{name:string;alt:string}){
 return <img className="doable-device-image" src={base+'approved-device-'+name+'.webp'} width={675} height={1488} alt={alt} loading="eager" decoding="async"/>;
}
function DecisionsCopy({feature,index,id}:{feature:typeof features[number];index:number;id?:string}){
 return <div className="doable-decision-copy" data-doable-motion>
  <p className="doable-decision-label"><span>{String(index+1).padStart(2,'0')} / 04</span><span>{feature.label}</span></p>
  <h3 id={id}>{feature.title}</h3>
  <p className="doable-body">{feature.text}</p>
  <p className="doable-decision-why"><strong>Why it matters.</strong> {feature.why}</p>
 </div>
}
function DecisionScreens({screens}:{screens:string[]}){
 return <div className={'doable-decision-screens'+(screens.length===1?' is-single':'')}>
  {screens.map(name=><div className="doable-decision-screen" key={name}>
    <img src={base+'interface-'+name+'.webp'} alt={`Doable: ${screenNames[name]}`} width={name==='time'?1422:name==='discovery'?1009:1012} height={name==='time'?2878:2048} loading="lazy" decoding="async"/>
  </div>)}
 </div>
}
export function DoableEditorial(){
 const root=useRef<HTMLElement>(null),cover=useRef<HTMLDivElement>(null);
 const [selected,setSelected]=useState(0),[copied,setCopied]=useState(''),[copyError,setCopyError]=useState('');
 useEffect(()=>{document.title='Doable — case study · Bethany Finesse'},[]);
 useEffect(()=>{
  const tour=root.current?.querySelector('#doable-tour');if(!tour)return;
  const preloader=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){
   for(const name of new Set(features.flatMap(f=>f.screens))){const image=new Image();image.decoding='async';image.src=base+'interface-'+name+'.webp'}
   preloader.disconnect();
  }},{rootMargin:'600px 0px'});
  preloader.observe(tour);return()=>preloader.disconnect();
 },[]);
 useEffect(()=>{
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const inline=window.matchMedia(inlineQuery);
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('doable-arrived');observer.unobserve(e.target)}}),{threshold:.06,rootMargin:'0px 0px -24px 0px'});
  if(!reduced.matches)root.current?.querySelectorAll('[data-doable-reveal], [data-doable-motion]').forEach(e=>observer.observe(e));
  let frame=0;
  function update(){
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>{
    const nodes=root.current?.querySelectorAll<HTMLElement>('.doable-tour-step');
    let active=0;nodes?.forEach((node,i)=>{if(node.getBoundingClientRect().top<=window.innerHeight*.50)active=i});setSelected(active);
    if(cover.current&&!reduced.matches){
     const r=cover.current.getBoundingClientRect();
     const t=Math.max(0,Math.min(1,(window.innerHeight-r.top)/(window.innerHeight*.85)));
     cover.current.style.setProperty('--hero-scale',String(.90+.10*t));
     cover.current.style.setProperty('--hero-spread',`${t*18}px`);
    }
   });
  }
  window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);inline.addEventListener('change',update);update();
  return()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);inline.removeEventListener('change',update)};
 },[]);
 const jump=(i:number)=>{
  setSelected(i);document.getElementById(`doable-step-${i}`)?.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 };
 const copy=async(hex:string)=>{try{await navigator.clipboard.writeText(hex);setCopied(hex);setCopyError('')}catch{setCopied('');setCopyError('Copy unavailable. Select the hex code manually.')}};
 const current=features[selected];
 return <article ref={root} className="doable-case" aria-labelledby="doable-title">
  <header className="doable-chapter doable-hero"><div className="doable-inner">
   <div className="doable-intro" data-doable-reveal>
    <Link to="/#work" className="doable-back">← featured work</Link>
    <p className="doable-kicker">Product design · 2026 Givelify Intern Hackathon</p>
    <h1 id="doable-title">doable.</h1><p className="doable-tagline">Small time. <em>Big impact.</em></p>
    <p className="doable-body">Volunteering, as easy as giving. An app that helps you find volunteer shifts that fit your life.</p>
    <p className="doable-award">First place · Team lead · React &amp; Expo</p>
    <div className="doable-actions"><a href="#doable-tour" className="doable-pill">Explore the design <span aria-hidden="true">↓</span></a></div>
   </div>
   <div className="doable-hero-devices" data-doable-motion ref={cover} aria-label="Welcome, discovery and community garden app screens">
    <div className="doable-hero-side left"><Device name="discovery" alt="Doable discovery"/></div>
    <div className="doable-hero-main"><Device name="welcome" alt="Doable welcome with Dooey and Belle"/></div>
    <div className="doable-hero-side right"><Device name="garden" alt="Doable community garden"/></div>
   </div>
  </div></header>
  <section className="doable-chapter doable-story" aria-labelledby="doable-story-title"><div className="doable-inner">
   <div className="doable-split" data-doable-reveal>
    <div><p className="doable-kicker">02 / Where it started</p><h2 id="doable-story-title">Three days.<em>To make volunteering easier.</em></h2><p className="doable-body">At the 2026 Givelify Intern Hackathon, I led our team from research to a working solution built with React and Expo in three days. We wanted to rethink how people discover and commit to volunteering.</p></div>
    <figure className="doable-story-art doable-story-photo"><img src={base+'reflection-givelify.webp'} alt="Bethany wearing her More good together Givelify shirt" width={1440} height={960} loading="lazy" decoding="async"/></figure>
   </div>
   <div className="doable-prompt" data-doable-reveal>
    <p className="doable-kicker">03 / The assigned challenge</p><p className="doable-body">Givelify challenged our team to explore how donors could give beyond money, contributing their time, skills and expertise.</p>
    <h2><RevealWords text="How might we make volunteering"/> <em><RevealWords text="as simple as giving?"/></em></h2>
   </div>
  </div></section>
  <section className="doable-chapter doable-opportunity" aria-labelledby="doable-opportunity-title"><div className="doable-inner doable-split" data-doable-reveal>
   <div><p className="doable-kicker">04 / The opportunity</p><h2 id="doable-opportunity-title">Finding a way to help <em>shouldn’t be hard.</em></h2>
    <p className="doable-body">Givelify’s customer feedback pointed to four things that keep people from volunteering.</p>
    <p className="doable-body">People want to give more than money, but fragmented discovery, mismatched opportunities and complicated sign-ups can get in the way.</p>
   </div>
   <div className="doable-opportunity-visual"><img src={base+'approved-discovery.webp'} alt="Doable volunteering discovery screen" width={1009} height={2048} loading="lazy" decoding="async"/></div>
  </div><div className="doable-inner doable-insights" data-doable-reveal>
   <p className="doable-kicker">Voice of the Customer / Provided challenge material</p>
   <div className="doable-insight-grid">{[
    ['Time.','I only have a few hours each month.','Time-first onboarding and flexible shifts.'],
    ['Confidence.','I don’t know if my skills are valuable enough to make a difference.','Skill selection makes existing talents part of discovery.'],
    ['Discovery.','I want to help, but I don’t know where I’m needed.','Cause-based browsing and clear shift details.'],
    ['Connection.','I’d love to volunteer with my family or friends.','Solo and Crew pathways, with collaborative voting.']
   ].map(([title,quote,response],i)=><div className={'doable-insight insight-'+i} key={title}><h3>{title}</h3><blockquote>“{quote}”</blockquote><p><strong>Our response.</strong> {response}</p></div>)}</div>
   <div className="doable-process" data-doable-motion><p className="doable-kicker">05 / From insight to intention</p><h2>A little time. <em>A lot of good.</em></h2><p className="doable-body">Our solution was Doable: an app that starts with a person’s availability, skills and interests, then helps them discover a suitable opportunity, volunteer alone or with others, and see their contribution. Instead of asking people to organize their lives around volunteering, we designed volunteering around their lives.</p></div>
  </div></section>
  <section className="doable-chapter doable-personas" aria-labelledby="doable-personas-title"><div className="doable-inner">
   <div className="doable-persona-intro" data-doable-reveal><p className="doable-kicker">06 / Two ways to give</p><h2 id="doable-personas-title">Meet <em>Dooey &amp; Belle.</em></h2><p className="doable-body">Dooey and Belle bring two volunteering motivations to life: the freedom to give independently and the joy of giving together. They’re the two ways to use Doable: Solo and Crew.</p></div>
   <div className="doable-persona-spread" data-doable-reveal>
    <div className="doable-persona solo"><p className="doable-kicker">Meet Dooey.</p><h3>A little <strong>Solo.</strong></h3><p>For the independent giver who wants to help on their own terms.</p><p className="doable-persona-choice">Flexible shifts · Personal interests</p><img className="doable-persona-character" src={base+'dooey.png'} alt="Dooey" loading="lazy"/></div>
    <div className="doable-persona crew"><p className="doable-kicker">Meet Belle.</p><h3>Better as a <strong>Crew.</strong></h3><p>For the social giver who finds motivation in shared experiences.</p><p className="doable-persona-choice">Shared plans · Crew voting</p><img className="doable-persona-character" src={base+'belle.png'} alt="Belle" loading="lazy"/></div>
   </div>
   <p className="doable-persona-close" data-doable-reveal>Different ways to give. <strong>One shared purpose.</strong></p>
  </div></section>
  <section id="doable-tour" className={`doable-chapter doable-tour tour-theme-${selected}`} aria-labelledby="doable-tour-title"><div className="doable-inner">
   <div className="doable-section-intro" data-doable-reveal>
    <div><p className="doable-kicker">07 / Product decisions</p><h2 id="doable-tour-title">Designed around <em>real life.</em></h2></div>
    <p className="doable-body">Each product decision addresses a barrier to volunteering: finding time, recognizing useful skills, discovering relevant opportunities, or coordinating with others. My Impact shows how your hours add up.</p>
   </div>
   <nav className="doable-tour-index" data-doable-motion aria-label="Product decisions">{features.map((f,i)=><button key={f.id} aria-pressed={selected===i} onClick={()=>jump(i)}>{String(i+1).padStart(2,'0')} / {f.short}</button>)}</nav>
   <div className="doable-tour-grid">
    <div>{features.map((f,i)=><section id={`doable-step-${i}`} key={f.id} className={`doable-tour-step ${selected===i?'is-focused':''}`}><DecisionsCopy feature={f} index={i}/><div className="doable-tour-inline" data-doable-motion><DecisionScreens screens={f.screens}/></div></section>)}</div>
    <div className="doable-tour-stage"><div className="doable-tour-frame">{features.map((f,i)=><div key={f.id} className={`doable-tour-slide slide-${i} ${selected===i?'is-current':''}`} aria-hidden={selected!==i}><DecisionScreens screens={f.screens}/></div>)}</div><p>{String(selected+1).padStart(2,'0')} / {current.title}</p></div>
   </div>
  </div></section>
  <section className="doable-chapter doable-identity" aria-labelledby="doable-identity-title"><div className="doable-inner">
   <div className="doable-section-intro" data-doable-reveal>
    <div><p className="doable-kicker">08 / Visual identity</p><h2 id="doable-identity-title">A little more <em>human.</em></h2></div>
    <p className="doable-body">Bright two-tone palettes, rounded expressive typography, small handwritten accents and Dooey and Belle make giving feel inviting. Clear black strokes and familiar controls keep the experience easy to use.</p>
   </div>
   <div className="doable-brand-board" data-doable-reveal>
    <div className="doable-font-board">
     <p className="doable-board-label">01 / Type with personality</p>
     <div className="doable-font-grid">
      {fonts.map(f=><div key={f.id} className="doable-font-specimen"><span className={'doable-font-sample font-'+f.id} aria-hidden="true">{f.sample}</span><strong>{f.name}</strong><small>{f.use}</small></div>)}
     </div>
    </div>
    <div className="doable-palette-wrap"><p className="doable-board-label">02 / A little color</p><div className="doable-color-board" aria-label="Doable colors. Select a color to copy its hex code.">
     {colors.map(([name,hex])=><button key={hex} type="button" style={{backgroundColor:hex,color:name==='Ink'?'#fffdf8':'#22211f'}} aria-label={`Copy ${name} ${hex}`} onClick={()=>copy(hex)}><span className="doable-color-name">{name}</span><span className="doable-color-hex">{hex}</span><span className="doable-color-action">{copied===hex?'Copied!':'Copy hex'}</span></button>)}
    </div></div>
   </div>
   <p className="doable-copy-status" role="status">{copyError|| (copied?`${copied} copied.`:'Select a color to copy its hex code.')}</p>
  </div></section>
  <section className="doable-chapter doable-outcome" aria-labelledby="doable-reflection-title"><div className="doable-inner" data-doable-reveal>
   <h2 id="doable-reflection-title" className="doable-reflection-heading">09 / A final reflection</h2>
   <figure className="doable-reflection-quote">
    <blockquote>“Leadership isn’t about having every answer, it’s about <em>creating clarity</em>, listening to different perspectives, keeping the team aligned, and making space for everyone’s strengths to shine.”</blockquote>
    <figcaption className="doable-reflection-credit">
     <img src="/images/experience-headshot.webp" alt="" width={58} height={58} loading="lazy" decoding="async"/>
     <div><strong>Bethany Finesse</strong><span>From my LinkedIn announcement</span><a href="https://www.linkedin.com/in/bethanyfinesse" target="_blank" rel="noopener noreferrer">Find me on LinkedIn <span aria-hidden="true">↗︎</span></a></div>
    </figcaption>
   </figure>
   <div className="doable-project-links" data-doable-motion>
    <h3>Explore Doable.</h3><p className="doable-body">Doable won first place at the hackathon. It shows how volunteering can fit into everyday life. We haven’t measured whether it changes how often people volunteer.</p>
    <div className="doable-project-link-list">
     
     
     <a href="https://github.com/bethanyfinesse/Doable" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗︎</span></a>
    </div>
   </div>
  </div></section>
  <footer className="doable-chapter doable-footer"><div className="doable-inner" data-doable-motion><Link to="/#work">← all featured work</Link><Link to="/work/aimend">next · AiMEND →</Link></div></footer>
 </article>
}
