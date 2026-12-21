import DistributionPage from './DistributionPage.jsx'
import {pages} from './distribution.js'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import FAQ from './FAQ.jsx'
import Gallery from './Gallery.jsx'
import Projects from './Projects.jsx'
import Products from './Products.jsx'
import HeroInverter from './HeroInverter.jsx'
import Enquiry from './Enquiry.jsx'
import {Guide, range} from './Guide.jsx'
import React,{useEffect,useRef,useState} from 'react'
import {ArrowUpRight,ArrowRight,Phone,ShieldCheck,Sun,Headset,MonitorSmartphone,X} from 'lucide-react'
import {contacts} from './business.js'

const sections=['Home','About Us','Products','Projects','Gallery','FAQ','Contact']
const slug=s=>s.toLowerCase().replace(' ','-')
const models=range.map(row=>row[0])
const slides=[
 ['Authorised SMA Distributor','SMA Sunny Boy','Solar Inverters','Your local distributor of SMA solar inverters for homeowners and installers across Sangli and Kolhapur, Maharashtra.','Explore Products','products'],
 ['SMA Sunny Boy','One range.','Five capacities.','Compare residential inverters from 3 to 6 kW and explore the specifications for each model.','Compare Models','compare'],
 ['Sangli & Kolhapur','Local advice.','Personal service.','Talk to Nishant or Sanket about inverter selection, pricing and availability in your area.','Contact Us','contact']
]
const benefits=[[ShieldCheck,'Authorised Distributor','Shantisagar Energy'],[Sun,'German Engineering','SMA Solar Technology'],[MonitorSmartphone,'Smart Monitoring','SMA Energy App'],[Headset,'Local Support','Sangli & Kolhapur']]
function Brand(){
 return <a className="brand" href="/#home"><img src="/mark.webp" alt=""/><span>SHANTISAGAR<small>ENERGY</small></span></a>
}
function ContactPicker({call=false}){
 const id=call?'callContacts':'waContacts'
 const label=call?'Phone contacts':'WhatsApp contacts'
 return <div id={id} className="contactPicker" popover="auto" role="group" aria-label={label}>
   <div className="pickerHeading">
     <div><strong>{call?'Call our team':'Chat on WhatsApp'}</strong><small>Choose a sales contact</small></div>
     <button type="button" popoverTarget={id} popoverTargetAction="hide" aria-label={'Close '+label}><X/></button>
   </div>
   {contacts.map(([name,number])=>
     <a key={number} href={call?'tel:+91'+number:'https://wa.me/91'+number+'?text='+encodeURIComponent('Hello '+name+', I would like to know more about SMA Sunny Boy solar inverters.')}
        target={call?undefined:'_blank'} rel="noopener noreferrer" onClick={event=>event.currentTarget.parentElement.hidePopover()}>
       <span aria-hidden="true">{name.split(' ').map(part=>part[0]).join('')}</span>
       <div><strong>{name}</strong><small>+91 {number.slice(0,5)} {number.slice(5)}</small></div>
       {call?<Phone aria-hidden="true"/>:<ArrowUpRight aria-hidden="true"/>}
     </a>
   )}
 </div>
}
export default function App({path="/"}){
 const page=pages.find(item=>item.path===path.replace(/index[.]html$/, "").replace(/\/?$/, "/"))
 const [active,setActive]=useState('home'),[slide,setSlide]=useState(0)
 const [heroHovered,setHeroHovered]=useState(false),[heroFocused,setHeroFocused]=useState(false),[heroVisible,setHeroVisible]=useState(true)
 const heroRef=useRef(null)

 useEffect(()=>{
  if(page) return
  const observer=new IntersectionObserver(([entry])=>setHeroVisible(entry.isIntersecting),{threshold:0.15})
  observer.observe(heroRef.current)
  return ()=>observer.disconnect()
 },[])

 useEffect(()=>{
  if(page || !heroVisible || heroHovered || heroFocused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const timer=window.setInterval(()=>setSlide(current=>(current+1)%slides.length),2000)
  return ()=>window.clearInterval(timer)
 },[heroVisible,heroHovered,heroFocused])
 function quote(selected=''){

  const form=document.getElementById('enquiry')
  if(selected) form.elements.product.value='SMA Sunny Boy '+selected+' kW'
  form.focus({preventScroll:true})
  form.scrollIntoView({block:'start'})
 }

 useEffect(()=>{
  if(page) return
  const update=()=>{
   let section=sections.filter(s=>document.getElementById(slug(s)).getBoundingClientRect().top<=130).pop()
   setActive(innerHeight+scrollY>=document.documentElement.scrollHeight-3?'contact':slug(section||'Home'))
  }
  update()
  window.addEventListener('scroll',update)
  return ()=>window.removeEventListener('scroll',update)
 },[])

 return <>
 <Header sections={sections} slug={slug} models={models} active={page?null:active} quote={quote}><Brand/></Header>
 <main>
 {page?<DistributionPage page={page} quote={quote}/>:<>
 <section id="home" ref={heroRef} className={'hero frame'+slide}
  onPointerEnter={event=>{if(event.pointerType==='mouse')setHeroHovered(true)}}
  onPointerLeave={event=>{if(event.pointerType==='mouse')setHeroHovered(false)}}
  onFocus={event=>setHeroFocused(event.target.matches(':focus-visible'))}
  onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setHeroFocused(false)}}>
 <div className="wrap heroInner"><div className="heroIntroDeck" aria-live="off">
 {slides.map(([label,title,line,copy,action,target],index)=>{
  const Heading=index===0?'h1':'h2'
  return <div key={target} className={'intro'+(slide===index?' isActive':'')} aria-hidden={slide!==index} inert={slide!==index}>
  <div className="label">{label}</div><Heading className="heroHeadline">{title}{' '}<br/><em>{line}</em></Heading><p>{copy}</p>
  <div className="actions"><a className="btn gold" href={'#'+target}>{action}<ArrowRight/></a><button type="button" popoverTarget="callContacts" className="btn outline"><Phone/>Call Now</button></div></div>
 })}
 </div>
 <HeroInverter/>
 </div>
 </section>
 <div className="features wrap">{benefits.map(([Icon,name,detail])=><div key={name}><Icon/><span><strong>{name}</strong>{detail}</span></div>)}</div>
 <section id="about-us" className="pale">
   <div className="wrap split pad">
     <figure className="distributionPhoto">
       <img src="/inverter-distribution.webp" alt="Illustration of a technician checking a packed SMA Sunny Boy inverter" loading="lazy"/>
       <figcaption>Illustrative image</figcaption>
     </figure>
     <div className="distributionCopy">
       <div className="label">About Shantisagar Energy</div>
       <h2>Your SMA solar inverter distributor in Sangli &amp; Kolhapur</h2>
       <p>Shantisagar Energy is an authorised distributor of SMA Sunny Boy solar inverters in <strong>Sangli and Kolhapur</strong>. We supply homeowners and solar installers with five single-phase models from 3 to 6 kW.</p>
       <p>For a home project, share your rooftop proposal and we’ll help you compare inverter options. For an installer order, send us the model and quantity you need so we can check availability and pricing.</p>
       <a href="#contact" className="btn navy">Contact our sales team <ArrowRight/></a>
     </div>
   </div>
 </section>
 <Products quote={quote}/>
 <section className="pale" id="service-areas" aria-labelledby="serviceAreasTitle">
   <div className="wrap pad serviceAreas">
     <div className="label">Local distribution</div>
     <h2 id="serviceAreasTitle"><a href={pages[2].path}>SMA Sunny Boy supply across Sangli &amp; Kolhapur</a></h2>
     <p>Compare five Sunny Boy capacities, check availability and request a home or <a href={pages[3].path}>wholesale inverter quote</a>.</p>
     <div className="serviceAreaGrid">
       <article>
         <h3><a href={pages[0].path}>SMA solar inverter distributor in Sangli</a></h3>
         <p>Contact us for 3.0, 3.6, 4.0, 5.0 and 6.0 kW Sunny Boy inverters for rooftop projects across Sangli. Share your model, quantity and delivery location for a quote.</p>
         <a className="textLink" href="#enquiry">Request a Sangli quote <ArrowUpRight/></a>
       </article>
       <article>
         <h3><a href={pages[1].path}>SMA solar inverter distributor in Kolhapur</a></h3>
         <p>We help Kolhapur homeowners and solar installers source single-phase SMA Sunny Boy inverters. Ask about model availability, technical specifications and order requirements.</p>
         <a className="textLink" href="#enquiry">Request a Kolhapur quote <ArrowUpRight/></a>
       </article>
     </div>
   </div>
 </section>
 <Guide quote={quote}/>
 <Projects/>
 <Gallery contacts={contacts}/>
 <FAQ quote={quote}/>
 </>}
 <Enquiry contacts={contacts} models={models}/>
 </main>
 <Footer sections={sections} slug={slug} models={models} contacts={contacts} quote={quote}><Brand/></Footer>
 <button type="button" className="whatsappFloat" popoverTarget="waContacts" aria-label="Choose a WhatsApp contact" title="Chat on WhatsApp">
   <svg viewBox="0 0 32 32" aria-hidden="true">
     <path d="M5.1 22.6a12.7 12.7 0 1 1 4.7 4.5l-6.6 1.8z" fill="none" stroke="currentColor" strokeWidth="2.35" strokeLinejoin="round"/>
     <path fill="currentColor" d="M11.8 9.1c-.6 0-1 .2-1.5.8-1.7 1.9-1.2 4.2.1 6.2 2.1 3.4 5.3 6 9.1 6.9 1.5.4 3.8-.7 4.1-2.3.1-.6.3-1.2-.3-1.5l-3.5-1.7c-.5-.2-.7-.1-1 .2l-1.4 1.7c-.3.3-.6.2-1 0a11 11 0 0 1-4-3.6c-.3-.4-.1-.7.2-1l1-1.3c.2-.3.2-.6.1-.9L12.4 9.5c-.1-.3-.3-.4-.6-.4Z"/>
   </svg>
 </button>
 <ContactPicker call/><ContactPicker/>
 </>
}
