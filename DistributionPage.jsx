import React from 'react'
import {ArrowUpRight} from 'lucide-react'
import {pages} from './distribution.js'
import './distribution.css'

export default function DistributionPage({page,quote}){
  return <article id="home" className="supply">
    <div className="wrap pad supplyIntro">
      <div>
        <a href="/" className="label">Shantisagar Energy</a>
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
        <div className="actions">
          <button className="btn gold" onClick={()=>quote()}>Get a Quote <ArrowUpRight/></button>
          <a className="textLink" href="/#compare">Compare models <ArrowUpRight/></a>
        </div>
      </div>
      <img src={'/projects/'+page.image+'.webp'} alt={page.alt}/>
    </div>
    <section className="pale">
      <div className="wrap pad">
        <h2>{page.heading}</h2>
        <div className="serviceAreaGrid">
          {page.sections.map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}
        </div>
        <nav aria-label="Related guides" className="supplyLinks">
          {pages.filter(item=>item!==page).map(item=><a className="textLink" key={item.path} href={item.path}>{item.short} <ArrowUpRight/></a>)}
        </nav>
      </div>
    </section>
  </article>
}
