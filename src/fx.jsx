// Visual-only helpers: theme toggle, scroll progress, spotlight, reveals, back-to-top.
import {useEffect,useRef,useState} from 'react'
import {flushSync} from 'react-dom'
import {motion,useScroll,useSpring,useInView,useMotionValueEvent} from 'framer-motion'
import {Sun,Moon,ArrowUp} from 'lucide-react'

export function Section({children,...p}){
  const ref=useRef(null),seen=useInView(ref,{once:true,margin:'0px 0px -80px 0px'})
  return <section ref={ref} {...p} className={(p.className||'')+' reveal'+(seen?' seen':'')}>{children}</section>
}
let switching=false // shared by both toggle buttons; ignores clicks mid-transition
function glow(x,y){const g=document.createElement('div');g.className='theme-glow';g.style.left=x+'px';g.style.top=y+'px';g.onanimationend=()=>g.remove();document.body.append(g)}
export function ThemeToggle({className=''}){
  const [t,setT]=useState(()=>document.documentElement.dataset.theme||'dark')
  useEffect(()=>{const sync=e=>setT(e.detail);addEventListener('themechange',sync);return()=>removeEventListener('themechange',sync)},[])
  const flip=e=>{const root=document.documentElement;if(switching)return
    const n=root.dataset.theme==='light'?'dark':'light',box=e.currentTarget.getBoundingClientRect(),x=box.left+box.width/2,y=box.top+box.height/2
    const apply=()=>flushSync(()=>{root.dataset.theme=n;dispatchEvent(new CustomEvent('themechange',{detail:n}))})
    try{localStorage.setItem('theme',n)}catch{}
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return apply()
    switching=true
    const done=()=>{root.classList.remove('vt','fading');switching=false}
    if(!document.startViewTransition){root.classList.add('fading');root.offsetWidth;apply();setTimeout(()=>{done();glow(x,y)},750);return}
    root.classList.add('vt')
    const vt=document.startViewTransition(apply),r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))
    vt.ready.then(()=>root.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`]},{duration:800,easing:'cubic-bezier(.65,0,.35,1)',fill:'both',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})
    vt.finished.finally(()=>{done();glow(x,y)})}
  return <button type="button" className={'btn icon '+className} onClick={flip} aria-label={'Switch to '+(t==='dark'?'light':'dark')+' mode'}>
    <motion.span key={t} initial={{rotate:-90,scale:.4,opacity:0}} animate={{rotate:0,scale:1,opacity:1}} transition={{duration:.35}} className="grid">{t==='dark'?<Sun size={18}/>:<Moon size={18}/>}</motion.span></button>
}
export function Effects(){
  const {scrollYProgress,scrollY}=useScroll(),scaleX=useSpring(scrollYProgress,{stiffness:140,damping:30})
  const [up,setUp]=useState(false),spot=useRef(null)
  useMotionValueEvent(scrollY,'change',v=>setUp(v>500))
  useEffect(()=>{if(!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches)return
    const move=e=>{const s=spot.current.style;s.opacity=1;s.transform=`translate(${e.clientX}px,${e.clientY}px)`}
    addEventListener('pointermove',move,{passive:true});return()=>removeEventListener('pointermove',move)},[])
  return <><motion.div aria-hidden className="progress" style={{scaleX}}/><div aria-hidden ref={spot} className="spotlight"/>
    <a href="#Home" aria-label="Back to top" className={'btn primary icon to-top'+(up?' show':'')}><ArrowUp size={20}/></a></>
}
