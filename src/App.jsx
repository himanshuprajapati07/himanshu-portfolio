// import {useEffect,useRef,useState} from 'react'
// import {motion} from 'framer-motion'
// import {Github,Linkedin,Mail,Download,Menu,X,Star} from 'lucide-react'
// import {me,skills,projects,education,achievements} from './data'
// import Contact from './Contact'
// import {Section,ThemeToggle,Effects} from './fx'

// const nav='Home About Skills Experience Projects Education Achievements Contact'.split(' ')
// const Ext=p=><a target="_blank" rel="noreferrer" {...p}/>
// const Chips=({list})=>list.split(', ').map(x=><span className="chip" key={x}>{x}</span>)
// const Resume=({primary})=><a className={'btn '+(primary?'primary arrow':'secondary')} href={me.resume} download><Download size={18}/>Download resume</a>
// const Social=()=><div className="flex gap-3"><Ext className="btn icon" href={me.github} aria-label="GitHub"><Github/></Ext><Ext className="btn icon" href={me.linkedin} aria-label="LinkedIn"><Linkedin/></Ext>{me.email&&<a className="btn icon" href={'mailto:'+me.email} aria-label="Email"><Mail/></a>}</div>

// function Nav(){
//   const [open,setOpen]=useState(false),[on,setOn]=useState('Home')
//   useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setOn(e.target.id)),{rootMargin:'-30% 0px -65% 0px'});nav.forEach(n=>o.observe(document.getElementById(n)));return()=>o.disconnect()},[])
//   return <header className="bar sticky top-0 z-10"><nav className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between gap-4">
//     <a href="#Home" className="flex items-center gap-2 font-semibold"><img src="/images/logo.png" alt="" className="w-9 h-9 rounded-lg"/>Himanshu</a>
//     <ThemeToggle className="xl:hidden! ml-auto"/><button className="btn icon xl:hidden!" onClick={()=>setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open?<X/>:<Menu/>}</button>
//     <div className={(open?'flex':'hidden')+' menu xl:flex absolute xl:static top-full inset-x-0 flex-col xl:flex-row gap-4 p-5 xl:p-0 text-sm items-start xl:items-center'}>
//       {nav.map(n=><a key={n} href={'#'+n} onClick={()=>setOpen(false)} className={'link'+(on===n?' on':'')}>{n}</a>)}
//       <Resume/><a href="#Contact" className="btn primary" onClick={()=>setOpen(false)}>Let’s talk</a><ThemeToggle className="hidden! xl:inline-flex!"/></div></nav></header>
// }

// function Projects(){
//   const [f,setF]=useState('All'),[sel,setSel]=useState(null),d=useRef(null)
//   useEffect(()=>{sel&&d.current.showModal()},[sel])
//   const Links=({p})=><div className="flex flex-wrap gap-2 mt-4">{p.repo&&<Ext className="btn" href={p.repo}><Github size={18}/>GitHub</Ext>}{p.demo&&<Ext className="btn primary arrow" href={p.demo}>Live demo</Ext>}</div>
//   return <Section id="Projects"><h2>Featured projects</h2>
//     <div className="flex flex-wrap gap-2 mb-6">{['All','Frontend','Backend','Full Stack'].map(x=><button key={x} aria-pressed={f===x} onClick={()=>setF(x)} className={'btn '+(f===x?'primary':'')}>{x}</button>)}</div>
//     <div className="grid3">{projects.filter(p=>f==='All'||p.tags.includes(f)).map(p=><motion.article layout key={p.title} whileHover={{y:-4}} className="card flex flex-col">
//       {p.image?<div className="thumb"><img loading="lazy" src={p.image} alt={p.title+' screenshot'}/></div>:<div aria-hidden className="thumb"><span className="grid place-items-center text-4xl font-bold">{p.title.split(' ').map(w=>w[0]).join('')}</span></div>}
//       <h3>{p.title}</h3><p className="muted grow">{p.desc}</p><div><Chips list={p.tech}/></div><Links p={p}/><button className="btn secondary mt-2" onClick={()=>setSel(p)}>View details</button></motion.article>)}</div>
//     <dialog ref={d} onClose={()=>setSel(null)}>{sel&&<><h3>{sel.title}</h3><p>{sel.desc}</p><ul className="list-disc pl-5 my-3">{sel.features.split(', ').map(x=><li key={x}>{x}</li>)}</ul><Links p={sel}/><button className="btn mt-3" onClick={()=>d.current.close()}>Close</button></>}</dialog></Section>
// }

// function GitHubRepos(){
//   const [s,setS]=useState({load:true,repos:[],user:null,err:''})
//   const load=()=>{setS(v=>({...v,load:true,err:''}));const get=u=>fetch('https://api.github.com/users/'+me.user+u).then(r=>{if(!r.ok)throw Error(r.status===403||r.status===429?'GitHub rate limit reached. Try again later.':'GitHub could not be loaded.');return r.json()})
//     Promise.all([get(''),get('/repos?per_page=100&sort=pushed')]).then(([user,all])=>{const main=r=>projects.some(p=>p.repo.endsWith('/'+r.name))||/true.?guidance/i.test(r.name)
//       setS({load:false,err:'',user,repos:all.filter(r=>!r.fork&&!r.archived).sort((a,b)=>main(b)-main(a)||b.stargazers_count-a.stargazers_count).slice(0,6)})}).catch(e=>setS({load:false,repos:[],user:null,err:e.message}))}
//   useEffect(load,[])
//   return <Section id="GitHub"><h2>Building in public</h2>
//     <div className="card flex items-center gap-4 mb-4">{s.user?<img src={s.user.avatar_url} alt="" className="w-14 h-14 rounded-full"/>:<Github/>}<div><Ext href={me.github} className="font-semibold underline">@{me.user}</Ext>{s.user&&<p className="muted">{s.user.public_repos} public repositories</p>}</div></div>
//     {s.load?<p role="status">Loading repositories…</p>:s.err?<p role="alert">{s.err} <button className="btn" onClick={load}>Retry</button></p>:!s.repos.length?<p>No public repositories to show yet.</p>:
//     <div className="grid3">{s.repos.map(r=><Ext key={r.id} href={r.html_url} className="card"><h3 className="break-words">{r.name}</h3><p className="muted">{r.description||'No description provided.'}</p><p className="flex gap-4 mt-3 text-sm">{r.language}<span className="flex gap-1 items-center"><Star size={14}/>{r.stargazers_count}</span></p></Ext>)}</div>}</Section>
// }

// export default function App(){
//   return <><Nav/><main>
//     <section id="Home" className="grid md:grid-cols-[1.3fr_1fr] gap-12 items-center md:min-h-[calc(100svh-4.5rem)]">
//       <div className="hero-copy min-w-0"><p className="accent mb-2">Hello, I’m</p><h1 className="text-5xl lg:text-7xl font-bold">{me.name}</h1><p className="role text-2xl my-3">Full Stack Developer</p>
//         <p className="muted max-w-xl">I build responsive, scalable and user-focused web applications using modern frontend and backend technologies. I enjoy transforming ideas into functional digital products and solving real-world development challenges.</p>
//         <div className="my-4"><Chips list="MCA Student at GLS University, MERN Stack Developer, Based in Ahmedabad, Open to Full Stack Developer roles"/></div>
//         <div className="flex flex-wrap gap-3 mb-4"><a className="btn primary arrow" href="#Projects">Explore my work</a><Resume/><a className="btn" href="#Contact">Contact me</a></div><Social/></div>
//       <div className="float max-w-sm w-full mx-auto"><motion.div whileHover={{scale:1.02}} className="portrait"><img src="/images/himanshu.webp" alt="Himanshu Prajapati" width="580" height="710" className="w-full h-auto bg-white rounded-[10rem_10rem_1.4rem_1.4rem]"/></motion.div></div><span aria-hidden className="scroll-cue"/></section>
//     <Section id="About"><h2>About me</h2><div className="max-w-3xl grid gap-4 mb-8 muted text-lg"><p>I’m Himanshu Prajapati, an MCA student at GLS University and a Full Stack Developer focused on building practical web applications using the MERN stack.</p><p>I have hands-on experience developing full-stack applications and practical exposure to production codebases, debugging real-world issues using Sentry, understanding stack traces, and working with build and deployment workflows.</p><p>I continuously improve my development skills by building projects, exploring modern technologies and using AI-assisted development tools.</p></div>
//       <div className="grid3 four">{['Full Stack Development','Production Application Exposure','Problem Solving and Debugging','Continuous Learning'].map(x=><div className="card" key={x}>{x}</div>)}</div></Section>
//     <Section id="Skills"><h2>Technical skills</h2><div className="grid3">{Object.entries(skills).map(([k,v])=><div className="card" key={k}><h3>{k}</h3><Chips list={v}/></div>)}</div></Section>
//     <Section id="Experience"><h2>Beyond academic projects</h2><ul className="card list grid gap-3 list-disc pl-10!"><li>Practical exposure to an existing production application codebase and how it differs from academic projects.</li><li>Investigated application bugs using Sentry error reports and stack traces to understand root causes.</li><li>Familiar with development, testing, build and deployment workflows, including CI/CD pipeline concepts.</li><li>Understand how AI coding tools support development and debugging.</li></ul></Section>
//     <Projects/><GitHubRepos/>
//     <Section id="Education"><h2>Education</h2><ol className="timeline pl-6 grid gap-5">{education.map(([a,b,c])=><li key={a} className="card"><h3>{a}</h3><p>{b}</p><p className="muted">{c}</p></li>)}</ol></Section>
//     <Section id="Achievements"><h2>Achievements</h2><div className="grid3">{achievements.map(([a,b])=><div className="card" key={b}><h3 className="accent text-2xl!">{a}</h3><p>{b}</p></div>)}</div></Section>
//     <Section id="Resume"><h2>Resume</h2><div className="flex flex-wrap gap-6 items-start"><img loading="lazy" src="/images/resume-preview.png" alt="Preview of page 1 of the resume" className="w-64 max-w-full rounded-xl border border-[var(--line)] shadow-[var(--shadow)]"/><div className="flex flex-wrap gap-3"><Ext className="btn secondary" href={me.resume}>View resume</Ext><Resume primary/></div></div></Section>
//     <Contact/></main>
//     <footer className="border-t border-[var(--line)] bg-[var(--section)] p-10 grid gap-3 justify-items-center text-center"><p>{me.name}, Full Stack Developer</p><Social/><p className="muted">© {new Date().getFullYear()} {me.name}</p></footer>
//     <Effects/></>
// }


import {useEffect,useRef,useState} from 'react'
import {motion} from 'framer-motion'
import {Github,Linkedin,Mail,Download,Menu,X,Star} from 'lucide-react'
import {me,skills,projects,education,achievements} from './data'
import Contact from './Contact'
import {Section,ThemeToggle,Effects} from './fx'

const nav='Home About Skills Experience Projects Education Achievements Contact'.split(' ')
const Ext=p=><a target="_blank" rel="noreferrer" {...p}/>
const Chips=({list})=>list.split(', ').map(x=><span className="chip" key={x}>{x}</span>)
const Resume=({primary})=><a className={'btn '+(primary?'primary arrow':'secondary')} href={me.resume} download><Download size={18}/>Download resume</a>
const Social=()=><div className="flex gap-3"><Ext className="btn icon" href={me.github} aria-label="GitHub"><Github/></Ext><Ext className="btn icon" href={me.linkedin} aria-label="LinkedIn"><Linkedin/></Ext>{me.email&&<a className="btn icon" href={'mailto:'+me.email} aria-label="Email"><Mail/></a>}</div>

function Nav(){
  const [open,setOpen]=useState(false),[on,setOn]=useState('Home')
  useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setOn(e.target.id)),{rootMargin:'-30% 0px -65% 0px'});nav.forEach(n=>o.observe(document.getElementById(n)));return()=>o.disconnect()},[])
  return <header className="bar sticky top-0 z-10"><nav className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between gap-4">
    <a href="#Home" className="flex items-center gap-2 font-semibold"><img src="/images/logo.png" alt="" className="w-9 h-9 rounded-lg"/>Himanshu</a>
    <ThemeToggle className="xl:hidden! ml-auto"/><button className="btn icon xl:hidden!" onClick={()=>setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open?<X/>:<Menu/>}</button>
    <div className={(open?'flex':'hidden')+' menu xl:flex absolute xl:static top-full inset-x-0 flex-col xl:flex-row gap-4 p-5 xl:p-0 text-sm items-start xl:items-center'}>
      {nav.map(n=><a key={n} href={'#'+n} onClick={()=>setOpen(false)} className={'link'+(on===n?' on':'')}>{n}</a>)}
      <Resume/><a href="#Contact" className="btn primary" onClick={()=>setOpen(false)}>Let’s talk</a><ThemeToggle className="hidden! xl:inline-flex!"/></div></nav></header>
}

function Projects(){
  const [f,setF]=useState('All'),[sel,setSel]=useState(null),d=useRef(null)
  useEffect(()=>{sel&&d.current.showModal()},[sel])
  const Links=({p})=><div className="flex flex-wrap gap-2 mt-4">{p.repo&&<Ext className="btn" href={p.repo}><Github size={18}/>{p.repoLabel||'GitHub'}</Ext>}{p.demo&&<Ext className="btn primary arrow" href={p.demo}>Live demo</Ext>}</div>
  return <Section id="Projects"><h2>Featured projects</h2>
    <div className="flex flex-wrap gap-2 mb-6">{['All','Frontend','Backend','Full Stack'].map(x=><button key={x} aria-pressed={f===x} onClick={()=>setF(x)} className={'btn '+(f===x?'primary':'')}>{x}</button>)}</div>
    <div className="grid3">{projects.filter(p=>f==='All'||p.tags.includes(f)).map(p=><motion.article layout key={p.title} whileHover={{y:-4}} className={'card flex flex-col'+(p.live?' featured':'')}>
      {p.image?<div className="thumb"><img
  loading="lazy"
  src={p.image}
  alt={p.title}
className="project-logo"/></div>:<div aria-hidden className="thumb"><span className="grid place-items-center text-4xl font-bold">{p.title.split(' ').map(w=>w[0]).join('')}</span></div>}
      {p.live&&<span className="live">Live project</span>}<h3>{p.title}</h3>{p.type&&<p className="accent text-sm font-semibold mb-2">{p.type}</p>}<p className="muted grow">{p.desc}</p><div><Chips list={p.tech}/></div><Links p={p}/><button className="btn secondary mt-2" onClick={()=>setSel(p)}>View details</button></motion.article>)}</div>
    <dialog ref={d} onClose={()=>setSel(null)}>{sel&&<><h3>{sel.title}</h3><p>{sel.desc}</p><ul className="list-disc pl-5 my-3">{sel.features.split(', ').map(x=><li key={x}>{x}</li>)}</ul><Links p={sel}/><button className="btn mt-3" onClick={()=>d.current.close()}>Close</button></>}</dialog></Section>
}

function GitHubRepos(){
  const [s,setS]=useState({load:true,repos:[],user:null,err:''})
  const load=()=>{setS(v=>({...v,load:true,err:''}));const get=u=>fetch('https://api.github.com/users/'+me.user+u).then(r=>{if(!r.ok)throw Error(r.status===403||r.status===429?'GitHub rate limit reached. Try again later.':'GitHub could not be loaded.');return r.json()})
    Promise.all([get(''),get('/repos?per_page=100&sort=pushed')]).then(([user,all])=>{const main=r=>projects.some(p=>p.repo.endsWith('/'+r.name))||/true.?guidance/i.test(r.name)
      setS({load:false,err:'',user,repos:all.filter(r=>!r.fork&&!r.archived).sort((a,b)=>main(b)-main(a)||b.stargazers_count-a.stargazers_count).slice(0,6)})}).catch(e=>setS({load:false,repos:[],user:null,err:e.message}))}
  useEffect(load,[])
  return <Section id="GitHub"><h2>Building in public</h2>
    <div className="card flex items-center gap-4 mb-4">{s.user?<img src={s.user.avatar_url} alt="" className="w-14 h-14 rounded-full"/>:<Github/>}<div><Ext href={me.github} className="font-semibold underline">@{me.user}</Ext>{s.user&&<p className="muted">{s.user.public_repos} public repositories</p>}</div></div>
    {s.load?<p role="status">Loading repositories…</p>:s.err?<p role="alert">{s.err} <button className="btn" onClick={load}>Retry</button></p>:!s.repos.length?<p>No public repositories to show yet.</p>:
    <div className="grid3">{s.repos.map(r=><Ext key={r.id} href={r.html_url} className="card"><h3 className="break-words">{r.name}</h3><p className="muted">{r.description||'No description provided.'}</p><p className="flex gap-4 mt-3 text-sm">{r.language}<span className="flex gap-1 items-center"><Star size={14}/>{r.stargazers_count}</span></p></Ext>)}</div>}</Section>
}

export default function App(){
  return <><Nav/><main>
    <section id="Home" className="grid md:grid-cols-[1.3fr_1fr] gap-12 items-center md:min-h-[calc(100svh-4.5rem)]">
      <div className="hero-copy min-w-0"><p className="accent mb-2">Hello, I’m</p><h1 className="text-5xl lg:text-7xl font-bold">{me.name}</h1><p className="role text-2xl my-3">Full Stack Developer</p>
        <p className="muted max-w-xl">I build responsive, scalable and user-focused web applications using modern frontend and backend technologies. I enjoy transforming ideas into functional digital products and solving real-world development challenges.</p>
        <div className="my-4"><Chips list="MCA Student at GLS University, MERN Stack Developer, Based in Ahmedabad, Open to Full Stack Developer roles"/></div>
        <div className="flex flex-wrap gap-3 mb-4"><a className="btn primary arrow" href="#Projects">Explore my work</a><Resume/><a className="btn" href="#Contact">Contact me</a></div><Social/></div>
      <div className="float max-w-sm w-full mx-auto"><motion.div whileHover={{scale:1.02}} className="portrait"><img src="/images/himanshu.webp" alt="Himanshu Prajapati" width="580" height="710" className="w-full h-auto bg-white rounded-[10rem_10rem_1.4rem_1.4rem]"/></motion.div></div><span aria-hidden className="scroll-cue"/></section>
    <Section id="About"><h2>About me</h2><div className="max-w-3xl grid gap-4 mb-8 muted text-lg"><p>I’m Himanshu Prajapati, an MCA student at GLS University and a Full Stack Developer focused on building practical web applications using the MERN stack.</p><p>I have hands-on experience developing full-stack applications and practical exposure to production codebases, debugging real-world issues using Sentry, understanding stack traces, and working with build and deployment workflows.</p><p>I continuously improve my development skills by building projects, exploring modern technologies and using AI-assisted development tools.</p></div>
      <div className="grid3 four">{['Full Stack Development','Production Application Exposure','Problem Solving and Debugging','Continuous Learning'].map(x=><div className="card" key={x}>{x}</div>)}</div></Section>
    <Section id="Skills"><h2>Technical skills</h2><div className="grid3">{Object.entries(skills).map(([k,v])=><div className="card" key={k}><h3>{k}</h3><Chips list={v}/></div>)}</div></Section>
    <Section id="Experience"><h2>Beyond academic projects</h2><ul className="card list grid gap-3 list-disc pl-10!"><li>Practical exposure to an existing production application codebase and how it differs from academic projects.</li><li>Investigated application bugs using Sentry error reports and stack traces to understand root causes.</li><li>Familiar with development, testing, build and deployment workflows, including CI/CD pipeline concepts.</li><li>Understand how AI coding tools support development and debugging.</li></ul></Section>
    <Projects/><GitHubRepos/>
    <Section id="Education"><h2>Education</h2><ol className="timeline pl-6 grid gap-5">{education.map(([a,b,c])=><li key={a} className="card"><h3>{a}</h3><p>{b}</p><p className="muted">{c}</p></li>)}</ol></Section>
    <Section id="Achievements"><h2>Achievements</h2><div className="grid3">{achievements.map(([a,b])=><div className="card" key={b}><h3 className="accent text-2xl!">{a}</h3><p>{b}</p></div>)}</div></Section>
    <Section id="Resume"><h2>Resume</h2><div className="flex flex-wrap gap-6 items-start"><img loading="lazy" src="/images/resume-preview.png" alt="Preview of page 1 of the resume" className="w-64 max-w-full rounded-xl border border-[var(--line)] shadow-[var(--shadow)]"/><div className="flex flex-wrap gap-3"><Ext className="btn secondary" href={me.resume}>View resume</Ext><Resume primary/></div></div></Section>
    <Contact/></main>
    <footer className="border-t border-[var(--line)] bg-[var(--section)] p-10 grid gap-3 justify-items-center text-center"><p>{me.name}, Full Stack Developer</p><Social/><p className="muted">© {new Date().getFullYear()} {me.name}</p></footer>
    <Effects/></>
}