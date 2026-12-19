import React, {useEffect, useRef, useState} from 'react'
import './gallery.css'

const posters = [
  [0, 'Sunny Boy at a glance', 'Explore the 3–6 kW range, integrated shade management and the compact inverter design.'],
  [12, 'Inverter close-up', 'See the Sunny Boy front panel, status lights and connections alongside its key features.'],
  [5, 'Rooftop solar features', 'Review the monitoring options, power management and design features for residential rooftops.'],
  [6, 'Model specifications', 'Compare technical details for all five Sunny Boy capacities in one chart.'],
  [7, 'SMA ShadeFix', 'Learn how integrated shade management helps panels perform when part of a rooftop is shaded.'],
  [9, 'Energy monitoring', 'Explore the SMA Energy App and options for checking solar production from a phone or computer.'],
  [8, 'Warranty and support', 'Review warranty highlights and support options. Ask our team about registration and local coverage.'],
  [4, 'Installation highlights', 'Explore the compact housing, 17.5 kg weight and expansion options for rooftop systems.']
]

export default function Gallery(){
  const [index, setIndex] = useState(0)
  const [visible,setVisible] = useState(false)
  const [reducedMotion,setReducedMotion] = useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const section = useRef(null)

  useEffect(()=>{
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = event=>setReducedMotion(event.matches)
    preference.addEventListener('change',update)
    return ()=>preference.removeEventListener('change',update)
  },[])

  useEffect(()=>{
    const observer = new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:0.2})
    observer.observe(section.current)
    return ()=>observer.disconnect()
  },[])

  useEffect(()=>{
    if(reducedMotion || !visible) return
    const timer = window.setTimeout(()=>setIndex(current=>(current+1)%posters.length),3000)
    return ()=>window.clearTimeout(timer)
  },[index,reducedMotion,visible])

  return <section className="pale" id="gallery" ref={section} aria-labelledby="galleryTitle">
    <div className="wrap pad">
      <div className="label">Gallery</div>
      <h2 id="galleryTitle">Sunny Boy product gallery</h2>
      <div className={'posterDeck'+(reducedMotion?' posterDeckStatic':'')}>
        {posters.map(([id,title,description],position)=>{
          const active = reducedMotion || position===index
          const src = '/'+id+'.jpg'
          return <article key={id} className={'posterSlide'+(active?' isActive':'')} aria-hidden={!active}>
            <div className="posterStage">
              <img className="posterBackdrop" loading="lazy" decoding="async" alt="" src={src}/>
              <img className="posterArt" loading="lazy" decoding="async" alt={title} src={src}/>
            </div>
            <div className="posterInfo">
              <div className="posterInfoAccent" aria-hidden="true"/>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        })}
      </div>
      <p className="note">Warranty extensions and connected services depend on regional availability and registration. Please confirm terms with our team.</p>
    </div>
  </section>
}
