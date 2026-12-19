import React, {useState} from 'react'
import {MapPin, Phone, MessageCircle, House, HardHat, Building2, ArrowUpRight, Minus, Plus} from 'lucide-react'
import {whatsappLink, normalizeMobile} from './whatsapp.js'
import './enquiry.css'

const buyers = [['Homeowner',House],['Installer',HardHat],['Business',Building2]]

function SalesTeam({contacts}){
  return <div className="salesTeam">
    <div className="label">Contact us</div>
    <h2 id="contactHeading">Talk to our <em>inverter sales team</em></h2>
    <p>Choosing a Sunny Boy for your home or sourcing several units for a project? Ask us about model selection, current prices and local stock.</p>
    <div className="salesArea"><MapPin/>Sangli &amp; Kolhapur, Maharashtra</div>
    <div className="salesPeople">
      {contacts.map(([name,num])=>
        <div className="salesPerson" key={num}>
          <span aria-hidden="true">{name.split(' ').map(word=>word[0]).join('')}</span>
          <a href={'tel:+91'+num} aria-label={'Call '+name+' +91 '+num}>
            <strong>{name}</strong>+91 {num.slice(0,5)} {num.slice(5)}
          </a>
          <a className="directCall" href={'tel:+91'+num} title={'Call '+name} aria-label={'Call '+name}><Phone/></a>
          <a className="directChat" href={'https://wa.me/91'+num+'?text='+encodeURIComponent('Hello '+name+', I would like to enquire about SMA Sunny Boy inverters.')} target="_blank" rel="noopener noreferrer" aria-label={'WhatsApp '+name} title={'WhatsApp '+name}><MessageCircle/></a>
        </div>
      )}
    </div>
  </div>
}

export default function Enquiry({contacts,models}){
  const [buyer,setBuyer]=useState('')
  const [quantity,setQuantity]=useState('1')
  const [recipient,setRecipient]=useState(contacts[0][1])
  const contactName=contacts.find(([,num])=>num===recipient)[0]

  function submit(event){
    event.preventDefault()
    const form=event.currentTarget
    const fields=Object.fromEntries(new FormData(form))
    if(!normalizeMobile(fields.mobile)){
      form.elements.mobile.setCustomValidity('Enter a 10-digit Indian mobile number, with or without +91.')
      form.elements.mobile.reportValidity()
      return
    }
    window.open(whatsappLink(fields),'_blank','noopener,noreferrer')
  }

  return <section id="contact" aria-labelledby="contactHeading">
    <div className="wrap pad leadLayout">
      <SalesTeam contacts={contacts}/>
      <form id="enquiry" tabIndex={-1} className="leadForm" aria-label="Solar enquiry" onSubmit={submit}>
        <h3>Get an inverter quote</h3>
        <fieldset className="wide buyerOptions">
          <legend>Enquiring as <span>(optional)</span></legend>
          {buyers.map(([type,Icon])=><button type="button" key={type} aria-pressed={buyer===type}
            onClick={()=>setBuyer(buyer===type?'':type)}><Icon/>{type}</button>)}
          <input type="hidden" name="buyer" value={buyer}/>
        </fieldset>
        <label>Full name<input name="name" placeholder="Your full name" autoComplete="name" required pattern=".*\S.*" maxLength={80}/></label>
        <label>Mobile number<input name="mobile" type="tel" autoComplete="tel" placeholder="+91 98765 43210" maxLength={20} required onInput={e=>e.target.setCustomValidity('')}/></label>
        <label>City or town<input name="city" autoComplete="address-level2" placeholder="e.g. Sangli" required pattern=".*\S.*" maxLength={80}/></label>
        <label>Email address <span>(optional)</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={120}/></label>
        <label>Inverter model<select name="product" required defaultValue="">
          <option value="" disabled>Select a model</option>
          {models.map(m=><option key={m} value={'SMA Sunny Boy '+m+' kW'}>Sunny Boy {m} kW</option>)}
          <option>Help me choose</option><option>Other solar enquiry</option>
        </select></label>
        <div className="unitField">
          <label htmlFor="units">Quantity</label>
          <div className="unitStepper">
            <button type="button" aria-label="Decrease quantity" disabled={Number(quantity)<=1} onClick={()=>setQuantity(String(Number(quantity)-1))}><Minus/></button>
            <input id="units" name="quantity" inputMode="numeric" pattern="[1-9][0-9]*" title="Enter a whole number starting from 1" required maxLength={6}
              value={quantity} onChange={e=>setQuantity(e.target.value.replace(/[^0-9]/g,''))}/>
            <button type="button" aria-label="Increase quantity" disabled={Number(quantity)>=999999} onClick={()=>setQuantity(String(Number(quantity)+1))}><Plus/></button>
          </div>
        </div>
        <label className="wide">Message <span>(optional)</span><textarea name="message" rows={2} maxLength={500}
          placeholder={buyer==='Homeowner'?'Share your rooftop panel capacity or ask about a model…':'List additional models, quantities, delivery PIN code or preferred date…'}/></label>
        <fieldset className="wide salesOptions">
          <legend>Send enquiry to</legend>
          {contacts.map(([name,num])=><label key={num}>
            <input type="radio" name="recipient" value={num} checked={recipient===num} onChange={()=>setRecipient(num)}/>{name}
          </label>)}
        </fieldset>
        <button className="btn wide sendQuote" type="submit"><MessageCircle/>Continue to WhatsApp<ArrowUpRight/></button>
        <small className="wide" aria-live="polite">Review your enquiry in WhatsApp, then tap Send to reach {contactName}.</small>
      </form>
    </div>
  </section>
}
