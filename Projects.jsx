import React, {useEffect, useRef, useState} from 'react'
import {ArrowLeft, ArrowRight, ArrowUpRight, Expand, Pause, Play, Shuffle, X} from 'lucide-react'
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
  const [auto,setAuto] = useState(()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible,setVisible] = useState(false)
  const [hovered,setHovered] = useState(false)
  const [focused,setFocused] = useState(false)
  const [selected,setSelected] = useState(0)
  const [viewerOpen,setViewerOpen] = useState(false)
  const section = useRef(null)
  const dialog = useRef(null)
  const currentPhoto = photos[selected]
  const displayed = photos.slice(group*5,group*5+5)

  useEffect(()=>{
    const observer = new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:0.2})
    observer.observe(section.current)
    return ()=>observer.disconnect()
  },[])

  useEffect(()=>{
    if(!auto || !visible || hovered || focused || viewerOpen) return
    const timer = window.setTimeout(()=>setGroup(current=>1-current),3000)
    return ()=>window.clearTimeout(timer)
  },[auto,visible,hovered,focused,viewerOpen,group])

  function openPhoto(index){
    setSelected(index)
    setViewerOpen(true)
    dialog.current.showModal()
  }

  function movePhoto(step){
    setSelected(index=>(index+step+photos.length)%photos.length)
  }

  return <section id="projects" className="projectShowcase" ref={section} aria-labelledby="projectTitle">
    <div className="wrap pad">
      <div className="projectHeading">
        <div>
          <div className="label">Our work in the field</div>
          <h2 id="projectTitle">Real projects. <em>Real connections.</em></h2>
          <p>Explore solar installations, SMA Sunny Boy inverters on site and moments with our business partners.</p>
        </div>
        <div className="projectToolbar">
          <span className="projectCount" aria-live="off"><strong>{group===0?'01–05':'06–10'}</strong> / 10 photos</span>
          <button className="projectShuffle" type="button" onClick={()=>setGroup(current=>1-current)}><Shuffle/> Shuffle photos</button>
          <button className="projectAuto" type="button" onClick={()=>setAuto(current=>!current)} aria-label={auto?'Pause automatic shuffle':'Start automatic shuffle'} title={auto?'Pause automatic shuffle':'Start automatic shuffle'}>{auto?<Pause/>:<Play/>}</button>
        </div>
      </div>
      <div className="projectMosaic"
        onPointerEnter={event=>{if(event.pointerType==='mouse')setHovered(true)}}
        onPointerLeave={event=>{if(event.pointerType==='mouse')setHovered(false)}}
        onFocus={event=>setFocused(event.target.matches(':focus-visible'))}
        onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget))setFocused(false)}}>
        {displayed.map((photo,index)=><button type="button" className="projectTile" key={index}
          aria-label={'View '+photo.title} onClick={()=>openPhoto(group*5+index)}>
          {[photos[index],photos[index+5]].map((layer,layerIndex)=>
            <div className={'projectTileImage'+(layerIndex===group?' isActive':'')} key={layer.file}
              aria-hidden={layerIndex!==group} style={{'--photo-delay':index*40+'ms'}}>
              <img src={photoPath(layer)} alt={layer.title} loading="lazy" decoding="async" style={{objectPosition:layer.position}}/>
              <div className="projectCaption">
                <span>{layer.category}</span>
                <strong>{layer.title}</strong>
              </div>
            </div>
          )}
          <span className="projectExpand" aria-hidden="true"><Expand/></span>
        </button>)}
      </div>
      <div className="projectBottom">
        <span>Photography supplied by Shantisagar Energy</span>
        <button className="projectViewAll" type="button" onClick={()=>openPhoto(0)}>Explore all 10 photos <ArrowUpRight/></button>
      </div>
    </div>
    <dialog ref={dialog} className="projectDialog" aria-label="Project photo viewer" onClose={()=>setViewerOpen(false)}
      onClick={event=>{if(event.target===dialog.current)dialog.current.close()}}
      onKeyDown={event=>{
        if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
          event.preventDefault()
          movePhoto(event.key==='ArrowLeft'?-1:1)
        }
      }}>
      <div className="projectViewerTop">
        <div><span>{currentPhoto.category}</span><strong>{currentPhoto.title}</strong></div>
        <button type="button" aria-label="Close photo viewer" onClick={()=>dialog.current.close()}><X/></button>
      </div>
      <div className="projectViewerImage"><img key={currentPhoto.file} src={photoPath(currentPhoto)} alt={currentPhoto.title}/></div>
      <div className="projectViewerControls">
        <button type="button" aria-label="Previous photo" onClick={()=>movePhoto(-1)}><ArrowLeft/></button>
        <span aria-live="polite">{selected+1} / {photos.length}</span>
        <button type="button" aria-label="Next photo" onClick={()=>movePhoto(1)}><ArrowRight/></button>
      </div>
    </dialog>
  </section>
}
