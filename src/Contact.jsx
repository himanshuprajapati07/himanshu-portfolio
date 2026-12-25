import {useRef,useState} from 'react'
import emailjs from '@emailjs/browser'
import {Mail,Phone,MessageCircle,Github,Linkedin,Loader2} from 'lucide-react'
import {me} from './data'
import {Section} from './fx'

const {VITE_EMAILJS_SERVICE_ID:SERVICE,VITE_EMAILJS_TEMPLATE_ID:TEMPLATE,VITE_EMAILJS_PUBLIC_KEY:KEY}=import.meta.env
const empty={from_name:'',reply_to:'',company:'',subject:'',message:''}
const fields=[['from_name','Full name','text','name',80],['reply_to','Your email','email','email',120],['company','Company name (optional)','text','organization',100],['subject','Subject','text','off',120]]
const check=(n,v)=>{v=v.trim()
  if(n==='company')return ''
  if(!v)return 'This field is required.'
  if(n==='reply_to'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))return 'Enter a valid email address.'
  if(n==='message'&&v.length<10)return 'Write at least 10 characters.'
  return ''}
const last=()=>{try{return +localStorage.getItem('lastSent')||0}catch{return 0}}

export default function Contact(){
  const [data,setData]=useState(empty),[errors,setErrors]=useState({}),[note,setNote]=useState(null),[busy,setBusy]=useState(false),lock=useRef(false),trap=useRef(null)
  const change=e=>{const {name,value}=e.target;setData(d=>({...d,[name]:value}));if(errors[name])setErrors(x=>({...x,[name]:check(name,value)}))}
  const blur=e=>setErrors(x=>({...x,[e.target.name]:check(e.target.name,e.target.value)}))
  const fail=text=>setNote({ok:false,text})
  const send=async e=>{e.preventDefault()
    if(lock.current||trap.current.value)return
    const found=Object.fromEntries(Object.keys(empty).map(n=>[n,check(n,data[n])]));setErrors(found)
    if(Object.values(found).some(Boolean))return fail('Please fix the highlighted fields.')
    if(!SERVICE||!TEMPLATE||!KEY)return fail('The form isn’t connected yet. Please use email or WhatsApp.')
    if(Date.now()-last()<60000)return fail('Please wait a minute before sending another message.')
    lock.current=true;setBusy(true);setNote(null)
    try{await emailjs.send(SERVICE,TEMPLATE,{...data,company:data.company.trim()||'Not provided'},{publicKey:KEY})
      try{localStorage.setItem('lastSent',Date.now())}catch{}
      setData(empty);setErrors({});setNote({ok:true,text:'Message sent. Thank you for getting in touch.'})}
    catch{fail('Your message wasn’t sent. Please try again, or email me directly.')}
    finally{lock.current=false;setBusy(false)}}
  const props=(n,label)=>({id:n,name:n,value:data[n],onChange:change,onBlur:blur,className:'field','aria-invalid':!!errors[n],'aria-describedby':errors[n]?n+'-error':undefined})
  const Err=n=>errors[n]&&<span id={n+'-error'} className="text-sm err">{errors[n]}</span>
  const wa='https://wa.me/'+me.phone.replace('+','')+'?text='+encodeURIComponent('Hello Himanshu, I visited your portfolio and would like to discuss a Full Stack Developer opportunity.')
  const actions=[[Mail,'Email me',me.email,'mailto:'+me.email],[Phone,'Call me',me.phoneLabel,'tel:'+me.phone],[MessageCircle,'WhatsApp me',me.phoneLabel,wa],[Linkedin,'LinkedIn','Connect with me',me.linkedin],[Github,'GitHub','@'+me.user,me.github]]
  return <Section id="Contact"><h2>Let’s build something together.</h2>
    <p className="mb-8 max-w-xl muted">I’m {me.name}, a Full Stack Developer in Ahmedabad. If you’re hiring or have a project to discuss, get in touch.</p>
    <div className="grid md:grid-cols-[2fr_3fr] gap-8 items-start">
      <div className="grid gap-3">{actions.map(([Icon,title,sub,href])=><a key={title} href={href} {...(href.startsWith('http')&&{target:'_blank',rel:'noreferrer'})} className="card flex items-center gap-4 p-4!"><span className="tile"><Icon size={20}/></span><span className="min-w-0"><strong className="block">{title}</strong><span className="text-sm muted break-all">{sub}</span></span></a>)}</div>
      <form onSubmit={send} noValidate className="card grid gap-4">
        {fields.map(([n,label,type,auto,max])=><div key={n} className="grid gap-1"><label htmlFor={n}>{label}</label><input {...props(n)} type={type} autoComplete={auto} maxLength={max}/>{Err(n)}</div>)}
        <div className="grid gap-1"><label htmlFor="message">Message</label><textarea {...props('message')} rows="5" maxLength={1000}/><span className="flex justify-between gap-2">{Err('message')}<span className="ml-auto text-sm muted">{data.message.length}/1000</span></span></div>
        <input ref={trap} name="website" className="hidden" tabIndex="-1" autoComplete="off" aria-hidden="true"/>
        <button className="btn primary arrow" disabled={busy}>{busy&&<Loader2 size={18} className="animate-spin"/>}{busy?'Sending…':'Send message'}</button>
        <p role="status" className={note?.ok?'ok':'err'}>{note?.text}</p>
      </form></div></Section>
}
