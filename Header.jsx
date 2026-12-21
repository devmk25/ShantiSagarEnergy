import React, {useEffect, useRef, useState} from 'react'
import {ArrowUpRight, BadgeCheck, ChevronDown, Columns3, Download, MapPin, Menu, Phone, X} from 'lucide-react'
import './header.css'

export default function Header({children, sections, slug, models, active, quote}){
  const [open,setOpen]=useState(false)
  const [products,setProducts]=useState(false)
  const header=useRef(null)
  const toggle=useRef(null)
  const modelToggle=useRef(null)

  function close(){
    setOpen(false)
    setProducts(false)
  }

  useEffect(()=>{
    const breakpoint=window.matchMedia('(max-width: 980px)')
    const outside=e=>{
      if(!header.current.contains(e.target)) close()
    }
    document.addEventListener('pointerdown',outside)
    document.addEventListener('focusin',outside)
    breakpoint.addEventListener('change',close)
    return ()=>{
      document.removeEventListener('pointerdown',outside)
      document.removeEventListener('focusin',outside)
      breakpoint.removeEventListener('change',close)
    }
  },[])

  function escape(e){
    if(e.key!=='Escape') return
    if(products){
      setProducts(false)
      modelToggle.current.focus()
    }else if(open){
      close()
      toggle.current.focus()
    }
  }

  return <header className="topHeader" ref={header} onKeyDown={escape}
    onClick={e=>{if(e.target.closest('a')) close()}}>
    <div className="salesStrip">
      <div className="wrap">
        <span><BadgeCheck/>Authorised SMA Sunny Boy distributor</span>
        <a href="#contact"><MapPin/>Sangli &amp; Kolhapur</a>
        <button popoverTarget="callContacts" onClick={close}><Phone/>Call sales</button>
      </div>
    </div>
    <div className="wrap mainBar">
      {children}
      <button className="btn gold headerQuote" onClick={()=>{close();quote()}}>Get a Quote <ArrowUpRight/></button>
      <button className="menuToggle" ref={toggle} aria-label={open?'Close navigation':'Open navigation'}
        aria-expanded={open} aria-controls="primaryNav" onClick={()=>open?close():setOpen(true)}>
        {open?<X/>:<Menu/>}
      </button>
      <nav id="primaryNav" aria-label="Main navigation" className={open?'isOpen':''}>
        {sections.map(name=>{
          const id=slug(name)
          return <div className="navEntry" key={id}>
            <a href={id==='contact'?'#contact':'/#'+id} aria-current={active===id?'location':undefined}>{name==='Contact'?'Contact Us':name}</a>
            {id==='products'&&<>
              <button className="modelToggle" ref={modelToggle} aria-controls="modelLinks"
                aria-expanded={products} aria-label="Inverter models" onClick={()=>setProducts(!products)}>
                <ChevronDown/>
              </button>
              <div id="modelLinks" hidden={!products}>
                <strong>SMA Sunny Boy</strong>
                {models.map(kw=><a key={kw} href={'/#sunny-boy-'+kw.replace('.','-')}>Sunny Boy {kw} kW <ArrowUpRight/></a>)}
                <a href="/#compare"><Columns3/>Compare models</a>
                <a href="/SMA-Sunny-Boy.pdf" download><Download/>Datasheet (PDF)</a>
              </div>
            </>}
          </div>
        })}
        <button className="menuCall" popoverTarget="callContacts" onClick={close}><Phone/>Call sales</button>
      </nav>
    </div>
  </header>
}
