import React from 'react'
import {ArrowUp, ArrowUpRight, Download, MapPin, Phone, MessageCircle} from 'lucide-react'
import './footer.css'

export default function Footer({children,sections,slug,models,contacts,quote}){
  return <footer className="siteFooter">
    <div className="wrap footerColumns">
      <div className="footerIdentity">
        {children}
        <p>Authorised distributor of SMA Sunny Boy solar inverters for homeowners and installers in Sangli and Kolhapur.</p>
        <button className="btn navy" onClick={()=>quote()}>Get a Quote <ArrowUpRight/></button>
      </div>
      <div className="footerLinks" role="navigation" aria-label="Footer quick links">
        <h3>Quick links</h3>
        {sections.map(name=><a key={name} href={name==='Contact'?'#contact':'/#'+slug(name)}>{name}</a>)}
      </div>
      <div className="footerLinks" role="navigation" aria-label="Inverter models">
        <h3>Our products</h3>
        {models.map(kw=><a key={kw} href={'/#sunny-boy-'+kw.replace('.','-')}>Sunny Boy {kw} kW</a>)}
        <a className="footerDownload" href="/SMA-Sunny-Boy.pdf" download><Download/>Datasheet</a>
      </div>
      <div className="footerContacts">
        <h3>Contact sales</h3>
        {contacts.map(([name,num])=>
          <div key={num} className="footerRep">
            <a href={'tel:+91'+num} aria-label={'Call '+name+' on +91 '+num}>
              <Phone/><span><strong>{name}</strong>+91 {num.slice(0,5)} {num.slice(5)}</span>
            </a>
            <a href={'https://wa.me/91'+num+'?text='+encodeURIComponent('Hello '+name+', I would like to enquire about SMA Sunny Boy inverters.')}
               aria-label={'Chat with '+name+' on WhatsApp'} title={'WhatsApp '+name} target="_blank" rel="noopener noreferrer">
              <MessageCircle/>
            </a>
          </div>
        )}
        <div className="footerArea"><MapPin/>Sangli &amp; Kolhapur, Maharashtra</div>
      </div>
    </div>
    <div className="footerBase">
      <div className="wrap">
        <small>© {new Date().getFullYear()} Shantisagar Energy. All rights reserved.</small>
        <a href="#home">Back to top <ArrowUp/></a>
      </div>
    </div>
  </footer>
}
