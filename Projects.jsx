import React, {useEffect, useRef, useState} from 'react'
import './projects.css'

const photos = [
  {file:'sunny-boy-installation', title:'SMA Sunny Boy on site', category:'Inverter installation', position:'50% 45%'},
  {file:'rooftop-array', title:'Rooftop solar array', category:'Completed project', position:'50% 54%'},
  {file:'team-meeting', title:'Connecting with our partners', category:'Business & team', position:'50% 35%'},
  {file:'rooftop-panel-array', title:'Solar panels in position', category:'Completed project', position:'50% 48%'},
  {file:'inverter-connections', title:'Sunny Boy connection detail', category:'Inverter installation', position:'50% 45%'},
  {file:'solar-rooftop-samdoli', title:'Rooftop solar in Samdoli', category:'Completed project', position:'50% 55%'},
  {file:'solar-home-installation', title:'Home solar installation', category:'Inverter installation', position:'50% 60%'},
  {file:'residential-solar-roof', title:'Residential rooftop solar', category:'Completed project', position:'50% 50%'},
  {file:'business-discussion', title:'A business discussion', category:'Business & team', position:'50% 54%'},
  {file:'solar-rooftop-kumbhoj', title:'Rooftop solar in Kumbhoj', category:'Completed project', position:'50% 55%'},
]

const photoPath = photo => '/projects/'+photo.file+'.webp'

export default function Projects(){
  const [group,setGroup] = useState(0)
  const [reducedMotion,setReducedMotion] = useState(false)
  const [visible,setVisible] = useState(false)
  const [loaded,setLoaded] = useState(()=>new Set())
  const section = useRef(null)
  const tiles = reducedMotion ? photos.map(photo=>[photo]) : photos.slice(0,5).map((photo,index)=>[photo,photos[index+5]])
  const activeGroup = reducedMotion ? 0 : group

  useEffect(()=>{
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = event=>setReducedMotion(event.matches)
    setReducedMotion(preference.matches)
    preference.addEventListener('change',update)
    return ()=>preference.removeEventListener('change',update)
  },[])

  useEffect(()=>{
    const ready=[...section.current.querySelectorAll('img[data-photo]')].filter(image=>image.complete&&image.naturalWidth>0).map(image=>image.dataset.photo)
    setLoaded(current=>new Set([...current,...ready]))
  },[reducedMotion])

  useEffect(()=>{
    const observer = new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:0.2})
    observer.observe(section.current)
    return ()=>observer.disconnect()
  },[])

  useEffect(()=>{
    const nextPhotos = photos.slice((1-group)*5,(1-group)*5+5)
    if(reducedMotion || !visible || !nextPhotos.every(photo=>loaded.has(photo.file))) return
    const timer = window.setTimeout(()=>setGroup(current=>1-current),3000)
    return ()=>window.clearTimeout(timer)
  },[reducedMotion,visible,group,loaded])

  return <section id="projects" className="projectShowcase" ref={section} aria-labelledby="projectTitle">
    <div className="wrap pad">
      <div className="projectHeading">
        <div>
          <div className="label">Our work in the field</div>
          <h2 id="projectTitle">Real projects. <em>Real connections.</em></h2>
          <p>Explore solar installations, SMA Sunny Boy inverters on site and moments with our business partners.</p>
        </div>
      </div>
      <div className={'projectMosaic'+(reducedMotion?' projectMosaicStatic':'')}>
        {tiles.map((layers,index)=><article className="projectTile" key={layers[0].file}>
          {layers.map((layer,layerIndex)=>
            <div className={'projectTileImage'+(layerIndex===activeGroup?' isActive':'')} key={layer.file}
              aria-hidden={layerIndex!==activeGroup} style={{'--photo-delay':index*40+'ms'}}>
              <img src={photoPath(layer)} alt={layer.title} data-photo={layer.file} loading="eager" fetchPriority="low" decoding="async" style={{objectPosition:layer.position}}
                onLoad={()=>setLoaded(current=>current.has(layer.file)?current:new Set([...current,layer.file]))}/>
              <div className="projectCaption">
                <span>{layer.category}</span>
                <strong>{layer.title}</strong>
              </div>
            </div>
          )}
        </article>)}
      </div>
      <div className="projectBottom">
        <span>Photography supplied by Shantisagar Energy</span>
      </div>
    </div>
  </section>
}
