import {readFile,writeFile} from 'node:fs/promises'
import {renderPage} from './.prerender/entry-server.js'
import {businessName,contacts,serviceAreas} from './business.js'

const defaultSiteUrl='https://shanti-sagar-energycom.vercel.app'
const siteUrl=new URL(process.env.SITE_URL || defaultSiteUrl)
if(siteUrl.protocol!=='https:' || siteUrl.pathname!=='/' || siteUrl.search || siteUrl.hash){
  throw new Error('SITE_URL must be an HTTPS website origin')
}
const origin=siteUrl.origin
const homepage=origin+'/'
const description='Authorised SMA Sunny Boy solar inverter distributor serving Sangli and Kolhapur, Maharashtra, India. We supply five single-phase inverter models to homeowners and solar installers.'
const areas=serviceAreas.map(name=>({
  '@type':'City',
  name,
  containedInPlace:{'@type':'AdministrativeArea',name:'Maharashtra',containedInPlace:{'@type':'Country',name:'India'}}
}))

const structuredData={
  '@context':'https://schema.org',
  '@graph':[
    {
      '@type':'Organization',
      '@id':homepage+'#organization',
      name:businessName,
      url:homepage,
      logo:origin+'/favicon.png',
      image:origin+'/projects/sunny-boy-installation.webp',
      description,
      areaServed:areas,
      telephone:'+91'+contacts[0][1],
      contactPoint:contacts.map(([name,number])=>({
        '@type':'ContactPoint',name,telephone:'+91'+number,contactType:'sales',areaServed:areas
      }))
    },
    {
      '@type':'WebSite',
      '@id':homepage+'#website',
      url:homepage,
      name:businessName,
      inLanguage:'en-IN',
      publisher:{'@id':homepage+'#organization'}
    },
    {
      '@type':'Service',
      '@id':homepage+'#distribution',
      name:'SMA Sunny Boy solar inverter distribution',
      serviceType:'Solar inverter distribution',
      provider:{'@id':homepage+'#organization'},
      areaServed:areas,
      description,
      url:homepage+'#products'
    },
    {
      '@type':'ItemList',
      '@id':homepage+'#model-list',
      name:'SMA Sunny Boy solar inverter range',
      itemListElement:['3.0','3.6','4.0','5.0','6.0'].map((capacity,index)=>({
        '@type':'ListItem',
        position:index+1,
        name:'SMA Sunny Boy '+capacity+' kW solar inverter',
        url:homepage+'#sunny-boy-'+capacity.replace('.','-')
      }))
    }
  ]
}

const htmlPath=new URL('./dist/index.html',import.meta.url)
const html=await readFile(htmlPath,'utf8')
const root='<div id="root"></div>'
if(!html.includes(root)) throw new Error('The homepage root could not be found')
const markup=renderPage()
const json=JSON.stringify(structuredData).replace(/</g,'\\u003c')
const rendered=html.replaceAll(defaultSiteUrl,origin)
  .replace('</head>','<script type="application/ld+json">'+json+'</script>\n</head>')
  .replace(root,()=>'<div id="root">'+markup+'</div>')
await writeFile(htmlPath,rendered)
await writeFile(new URL('./dist/robots.txt',import.meta.url),'User-agent: *\nAllow: /\n\nSitemap: '+origin+'/sitemap.xml\n')
await writeFile(new URL('./dist/sitemap.xml',import.meta.url),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>'+homepage+'</loc></url>\n</urlset>\n')
console.log('Prerendered crawlable homepage and SEO files for '+homepage)
