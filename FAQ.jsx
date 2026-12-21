import React, {useState} from 'react'
import {ArrowUpRight, Boxes, Headset, MonitorSmartphone, ShieldCheck, Zap, Plus, ChevronRight} from 'lucide-react'
import './faq.css'

const topics = [
  {
    name:'Choosing a model', icon:Zap,
    items:[
      ['Which SMA Sunny Boy models do you supply?',
       'Shantisagar Energy distributes five single-phase Sunny Boy inverters in Sangli and Kolhapur. The rated outputs are 3.0, 3.6, 4.0, 5.0 and 6.0 kW. Compare the models to check panel capacity, Double MPPT configuration and rated current.',
       ['Compare all five models','#compare']],
      ['How do I choose a size for my rooftop?',
       'Share your rooftop proposal, the number of panels and the wattage of each panel. If your proposal already specifies an inverter, include its model number. Your installer can confirm the panel string voltages, current limits and grid connection before you order.'],
      ['Why do the 4 and 5 kW models both list 7,500 Wp?',
       'The 7,500 Wp figure is the maximum combined peak rating of the solar panels. The 4 and 5 kW figures describe the rated AC output of each inverter. The two models share the same panel capacity while their rated AC outputs and currents differ.'],
      ['What if my property has a three-phase connection?',
       'All five Sunny Boy models shown here are single-phase units. Ask your installer to confirm your connection requirements and share them with our team before requesting a specific model.'],
      ['Can I replace an existing inverter with a Sunny Boy?',
       'Send the model number of your current inverter, your panel specifications and the reason for replacement. Your installer should check compatibility with the existing panel layout and electrical connection before you buy.']
    ]
  },
  {
    name:'Pricing & orders', icon:Boxes,
    items:[
      ['How can I check the price and stock of a model?',
       'Select Get a Quote on the model you want. Enter your town, quantity and preferred date, then choose Nishant Patil or Sanket Patil. Tap Send in WhatsApp to request current pricing and availability.',
       ['View models and request a quote','#products']],
      ['Can installers request a quote for multiple units?',
       'Yes. List each capacity and quantity in the message field. For example, you could request two 3.6 kW units and three 5 kW units. Include the delivery PIN code and required date so the team can check availability for the full order.'],
      ['Do you deliver outside Sangli and Kolhapur?',
       'Our distribution team serves Sangli and Kolhapur. For other locations, share your PIN code and order quantity. We’ll check whether delivery is available and confirm freight charges and timing before you order.'],
      ['Does the inverter price include installation?',
       'Our main business is inverter distribution. Ask for an itemised quote so you can see which equipment, accessories, delivery charges and services are included. Confirm installation arrangements separately before placing your order.'],
      ['What details should I provide for a business quotation?',
       'Include your business name, billing city, delivery PIN code, model and quantity. Tell us if you need a GST quotation and whether you want freight shown separately.']
    ]
  },
  {
    name:'Features & setup', icon:MonitorSmartphone,
    items:[
      ['Can I monitor solar generation on my phone?',
       'The SMA Energy App lets you view solar production online once your system is connected and configured. The Sunny Boy range supports Wi-Fi and wired Ethernet. Ask your installer to include monitoring setup in the handover.'],
      ['How does SMA ShadeFix help with partial shade?',
       'When a tree or building shades some panels, the best operating point for the connected panels can change. ShadeFix adjusts how the inverter draws power from them. Actual generation still depends on how much sunlight reaches the panels.'],
      ['How much space does the inverter need?',
       'All five units measure 435 mm wide, 470 mm high and 176 mm deep. Each weighs 17.5 kg. Those measurements cover the unit only. Your installer will also need to allow clearance for cooling and cables.'],
      ['Can I add battery storage later?',
       'SMA describes options for expanding a system with energy management and storage. If you are planning a battery, tell your installer before ordering so they can identify any additional equipment your system will need.'],
      ['Where can I find the technical specifications?',
       'The two-page SMA datasheet lists DC input limits, AC output, efficiency, dimensions and communication options for all five models. Share it with your installer when reviewing a proposal.',
       ['Open SMA datasheet (PDF)','/SMA-Sunny-Boy.pdf']]
    ]
  },
  {
    name:'Warranty & support', icon:ShieldCheck,
    items:[
      ['Is the 10-year warranty automatic?',
       'The supplied SMA brochure describes five years of factory coverage plus a further five years through product registration, subject to conditions. Before ordering, ask us to confirm eligibility in India, registration deadlines and the terms for your specific unit.'],
      ['What should I keep after purchase?',
       'Keep your invoice, inverter model and serial number, installer details and any registration confirmation together. These details help the team identify your unit when you contact us about coverage or service.'],
      ['What should I share if my inverter shows an error?',
       'Send the model, installation date, town and the exact error message or event code shown in the app. A screenshot can help your installer or our team understand the issue. Leave out account passwords and login codes.'],
      ['Is SMA Smart Connected available in India?',
       'Smart Connected is a fault monitoring service separate from the SMA Energy App. The October 2023 datasheet does not list India among supported countries. Please confirm current local availability with our team before relying on this service.'],
      ['Who can I contact about an existing order?',
       'Contact Nishant Patil or Sanket Patil using the phone links below or the WhatsApp button. Include your order or invoice reference, town and model so the team can identify the order.',
       ['See sales contacts','#contact']]
    ]
  }
]

export default function FAQ({quote}){
  const [selected,setSelected]=useState(0)
  const [expanded,setExpanded]=useState(0)
  return <section id="faq" className="wrap pad faqLayout" aria-labelledby="faqTitle">
    <div>
      <div className="label">FAQ</div>
      <h2 id="faqTitle">Frequently asked questions</h2>
      <div className="faqTopics" role="group" aria-label="Choose a topic">
        {topics.map(({name,icon:Icon},i)=>
          <button key={name} aria-pressed={selected===i} aria-controls={'faqTopic-'+i}
            onClick={()=>{setSelected(i);setExpanded(0)}}>
            <Icon aria-hidden="true"/>{name}<ChevronRight aria-hidden="true"/>
          </button>
        )}
      </div>
    </div>
    <div id="faqAnswers">
      {topics.map((topic,topicIndex)=><div key={topic.name} id={'faqTopic-'+topicIndex} hidden={selected!==topicIndex}>
        <h3>{topic.name}</h3>
        {topic.items.map(([question,answer,link],i)=>{
          const open=selected===topicIndex&&expanded===i
          const answerId='answer-'+topicIndex+'-'+i
          return <div className="faqItem" key={question}>
            <h4><button aria-expanded={open} aria-controls={answerId}
              onClick={()=>setExpanded(open?-1:i)}>
              {question}<Plus aria-hidden="true"/>
            </button></h4>
            <div hidden={!open} id={answerId}>
              <p>{answer}</p>
              {link && <a className="textLink" href={link[1]}>{link[0]} <ArrowUpRight/></a>}
            </div>
          </div>
        })}
      </div>)}
      <div className="faqHelp"><Headset aria-hidden="true"/><strong>Still have a question?</strong>
        <button className="btn gold" onClick={()=>quote()}>Ask our team <ArrowUpRight/></button>
      </div>
    </div>
  </section>
}
