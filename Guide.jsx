import React from 'react'
import {CloudSun, Smartphone, Wifi, ArrowUpRight} from 'lucide-react'

export const range = [
  ['3.0',5500,13.1],
  ['3.6',5500,15.7],
  ['4.0',7500,17.4],
  ['5.0',7500,21.7],
  ['6.0',9000,26.1]
]

const features = [
  [CloudSun,'Partial shade','When a tree or nearby building casts a shadow across some panels, integrated SMA ShadeFix adjusts how the inverter draws power from the panel string.'],
  [Smartphone,'Energy monitoring','The SMA Energy App lets you check solar generation online. Your installer can also use a phone or tablet to set up the inverter through its web interface.'],
  [Wifi,'Connectivity','Wi-Fi and Ethernet give you two ways to connect the inverter to your home network. The Sunny Boy range also supports SMA Speedwire for device communication.']
]

export function Guide({quote}) {
  return <>
    <section className="technology">
      <div className="wrap pad">
        <div className="label">Sunny Boy technology</div>
        <h2>From rooftop panels to household power</h2>
        <p>Solar panels generate direct current (DC). Sunny Boy converts it into alternating current (AC) for your home. All five models use a single-phase connection and offer up to 97% conversion efficiency.</p>
        <div className="techColumns">{features.map(([Icon,title,body])=>
          <article key={title}><Icon/><h3>{title}</h3><p>{body}</p></article>
        )}</div>
      </div>
    </section>
    <section className="wrap pad comparison" id="compare">
      <div className="label">Technical comparison</div>
      <h2>Compare all five models</h2>
      <p>Rated output is the AC power the inverter delivers. Maximum panel power is the combined peak DC rating of the panels, measured in watts peak (Wp). For example, the 4.0 and 5.0 kW models share a 7,500 Wp panel limit but have different output ratings.</p>
      <table>
        <thead><tr>{['Rated output','Max. panel power','Double MPPT','Rated AC current','Efficiency','Enquire'].map(t=><th key={t} scope="col">{t}</th>)}</tr></thead>
        <tbody>{range.map(([kw,power,current])=><tr key={kw}>
          <th scope="row">{kw} kW</th>
          <td data-title="Max. panel power">{power.toLocaleString('en-IN')} Wp</td>
          <td data-title="Double MPPT">2 (A: 2; B: 2)</td>
          <td data-title="Rated AC current">{current} A</td>
          <td data-title="Efficiency">97%</td>
          <td><button className="textLink" aria-label={'Quote for '+kw+' kW'} onClick={()=>quote(kw)}>Get a quote <ArrowUpRight/></button></td>
        </tr>)}</tbody>
      </table>
      <p className="note">Double MPPT means two maximum power point trackers, with two inputs assigned to each tracker (A: 2; B: 2). Values come from the SMA Sunny Boy 1AV-41 datasheet (October 2023), with AC current rated at 230 V.</p>
    </section>
  </>
}


