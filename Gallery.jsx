import React, {useRef, useState} from 'react'
import {ArrowLeft, ArrowRight, Download, Expand, X, ZoomIn, ZoomOut} from 'lucide-react'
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
  const [zoom, setZoom] = useState(false)
  const dialog = useRef(null)
  const start = useRef(null)
  const [id,title,description] = posters[index]
  const src = '/'+id+'.jpg'
  const count = String(index+1).padStart(2,'0')+' / 08'

  function move(step){
    setZoom(false)
    setIndex(i=>(i+step+posters.length)%posters.length)
  }
  function keys(e){
    if(zoom || !['ArrowLeft','ArrowRight'].includes(e.key)) return
    e.preventDefault()
    move(e.key==='ArrowRight'?1:-1)
  }
  const swipe = {
    onTouchStart(e){start.current=e.touches.length===1 ? e.touches[0] : null},
    onTouchEnd(e){
      const p=start.current
      start.current=null
      if(!p || zoom || e.touches.length) return
      const dx=e.changedTouches[0].clientX-p.clientX
      const dy=e.changedTouches[0].clientY-p.clientY
      if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.5) move(dx<0?1:-1)
    }
  }
  const controls = <>
    <button aria-label="Previous poster" onClick={()=>move(-1)}><ArrowLeft/></button>
    <button aria-label="Next poster" onClick={()=>move(1)}><ArrowRight/></button>
  </>

  return <section className="pale" id="gallery" aria-labelledby="galleryTitle" onKeyDown={keys}>
    <div className="wrap pad">
      <div className="label">Gallery</div>
      <h2 id="galleryTitle">Sunny Boy product gallery</h2>
      <div className="posterDeck">
        <button className="posterStage" onClick={()=>dialog.current.showModal()} aria-label={'Enlarge '+title} {...swipe}>
          <img className="posterBackdrop" loading="lazy" alt="" src={src}/>
          <img className="posterArt" key={id} loading="lazy" alt={title} src={src}/>
        </button>
        <div className="posterInfo">
          <div className="posterControls"><span>{count}</span>{controls}</div>
          <div aria-live="polite" aria-atomic="true"><h3>{title}</h3><p>{description}</p></div>
          <div className="posterActions">
            <button onClick={()=>dialog.current.showModal()}><Expand/>Enlarge</button>
            <a href={src} download={'SMA-Sunny-Boy-'+id+'.jpg'}><Download/>Download</a>
          </div>
          <div className="posterThumbs">
            {posters.map(([file,name],i)=><button key={file} aria-label={'Show '+name} aria-pressed={i===index} onClick={()=>setIndex(i)}>
              <img loading="lazy" alt="" src={'/'+file+'.jpg'}/>
            </button>)}
          </div>
        </div>
      </div>
      <p className="note">Warranty extensions and connected services depend on regional availability and registration. Please confirm terms with our team.</p>
    </div>
    <dialog className="posterDialog" ref={dialog} aria-label="Enlarged product gallery" onClose={()=>setZoom(false)}
      onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <div className="posterControls">
        <span aria-live="polite">{count}</span>
        {controls}
        <button aria-label={zoom?'Fit poster':'Zoom in'} onClick={()=>setZoom(!zoom)}>{zoom?<ZoomOut/>:<ZoomIn/>}</button>
        <button aria-label="Close gallery" onClick={()=>dialog.current.close()}><X/></button>
      </div>
      <div key={id+String(zoom)} className={'posterView'+(zoom?' zoomed':'')} {...swipe}>
        <img src={src} alt={title}/>
      </div>
    </dialog>
  </section>
}
