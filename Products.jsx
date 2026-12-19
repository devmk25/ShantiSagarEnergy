import React from 'react'
import {ArrowUpRight, Download, Columns3, ShieldCheck, Zap, Sun} from 'lucide-react'
import {InverterImage} from './HeroInverter.jsx'
import {range} from './Guide.jsx'
import './products.css'

export default function Products({quote}){
  return <section id="products" className="wrap pad" aria-labelledby="range-title">
    <div className="catalogHeading">
      <div>
        <div className="label">Our products</div>
        <h2 id="range-title">SMA Sunny Boy inverters</h2>
      </div>
      <div className="catalogLinks">
        <a href="#compare"><Columns3/>Compare models</a>
        <a href="/SMA-Sunny-Boy.pdf" download><Download/>Datasheet (PDF)</a>
      </div>
    </div>
    <ul className="rangeFeatures">
      <li><Zap/>Single-phase</li>
      <li><Sun/>97% peak efficiency</li>
      <li><ShieldCheck/>IP65 enclosure</li>
    </ul>
    <div className="modelGrid">
      {range.map(([kw,power,min,current,eff])=>
        <article key={kw} id={'sunny-boy-'+kw.replace('.','-')} tabIndex={-1} className="modelCard">
          <div className="modelTop">
            <InverterImage className="modelImage"/>
            <h3><span>Sunny Boy</span>{kw} <small>kW</small></h3>
          </div>
          <dl>
            <div><dt>Max. panel power</dt><dd>{power.toLocaleString('en-IN')} Wp</dd></div>
            <div><dt>MPP voltage</dt><dd>{min}–500 V</dd></div>
            <div><dt>Rated AC current</dt><dd>{current} A</dd></div>
            <div><dt>European efficiency</dt><dd>{eff.toFixed(1)}%</dd></div>
          </dl>
          <button className="btn navy" aria-label={'Get a quote for Sunny Boy '+kw+' kW'} onClick={()=>quote(kw)}>Get a Quote <ArrowUpRight/></button>
        </article>
      )}
    </div>
  </section>
}

