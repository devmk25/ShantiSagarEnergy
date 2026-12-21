import React, {useEffect, useRef, useState} from 'react'
import './gallery.css'

const posters = [
  [0, 'Sunny Boy at a glance', 'Explore the 3–6 kW range, integrated shade management and the compact inverter design.',1536,1024,.84],
  [12, 'Inverter close-up', 'See the Sunny Boy front panel, status lights and connections alongside its key features.',1254,1254,1],
  [5, 'Rooftop solar features', 'Review the monitoring options, power management and design features for residential rooftops.',1024,1536,.88],
  [6, 'Model specifications', 'Compare technical details for all five Sunny Boy capacities in one chart.',1024,1536,.894],
  [7, 'SMA ShadeFix', 'Learn how integrated shade management helps panels perform when part of a rooftop is shaded.',1536,1024,.84],
  [9, 'Energy monitoring', 'Explore the SMA Energy App and options for checking solar production from a phone or computer.',1024,1536,.87],
  [8, 'Warranty and support', 'Review warranty highlights and support options. Ask our team about registration and local coverage.',1024,1536,.81],
  [4, 'Installation highlights', 'Explore the compact housing, 17.5 kg weight and expansion options for rooftop systems.',853,1280,.87]
]

export default function Gallery({contacts}){
  const [index, setIndex] = useState(0)
  const [visible,setVisible] = useState(false)
  const [loaded,setLoaded] = useState(()=>new Set())
  const [reducedMotion,setReducedMotion] = useState(false)
  const section = useRef(null)

  useEffect(()=>{
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = event=>setReducedMotion(event.matches)
    setReducedMotion(preference.matches)
    preference.addEventListener('change',update)
    return ()=>preference.removeEventListener('change',update)
  },[])

  useEffect(()=>{
    const ready=[...section.current.querySelectorAll('img[data-poster]')].filter(image=>image.complete&&image.naturalWidth>0).map(image=>Number(image.dataset.poster))
    setLoaded(current=>new Set([...current,...ready]))
  },[])

  useEffect(()=>{
    const observer = new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:0.2})
    observer.observe(section.current)
    return ()=>observer.disconnect()
  },[])

  useEffect(()=>{
    const nextPoster = posters[(index+1)%posters.length][0]
    if(reducedMotion || !visible || !loaded.has(nextPoster)) return
    const timer = window.setTimeout(()=>setIndex(current=>(current+1)%posters.length),3000)
    return ()=>window.clearTimeout(timer)
  },[index,reducedMotion,visible,loaded])

  return <section className="pale" id="gallery" ref={section} aria-labelledby="galleryTitle">
    <div className="wrap pad">
      <div className="label">Gallery</div>
      <h2 id="galleryTitle">Sunny Boy product gallery</h2>
      <div className={'posterDeck'+(reducedMotion?' posterDeckStatic':'')}>
        {posters.map(([id,title,description,width,height,visibleFraction],position)=>{
          const active = reducedMotion || position===index
          const src = '/'+id+'.jpg'
          return <article key={id} className={'posterSlide'+(active?' isActive':'')} aria-hidden={!active}>
            <div className="posterStage">
              <img className="posterBackdrop" loading="eager" fetchPriority="low" decoding="async" alt="" src={src}/>
              <div className="posterArtFrame" style={{'--poster-ratio':width/(height*visibleFraction)}}>
                <img className="posterArt" loading="eager" fetchPriority="low" decoding="async" alt={title} src={src} data-poster={id}
                  onLoad={()=>setLoaded(current=>current.has(id)?current:new Set([...current,id]))}/>
              </div>
            </div>
            <div className="posterInfo">
              <div className="posterInfoAccent" aria-hidden="true"/>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="posterSales">
                <span>Shantisagar Energy · Sales</span>
                <div>{contacts.map(([name,number])=><span key={number}>{name} <strong>+91 {number.slice(0,5)} {number.slice(5)}</strong></span>)}</div>
              </div>
            </div>
          </article>
        })}
      </div>
      <p className="note">Warranty extensions and connected services depend on regional availability and registration. Please confirm terms with our team.</p>
    </div>
  </section>
}
