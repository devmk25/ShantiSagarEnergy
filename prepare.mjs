import sharp from 'sharp'
import {PDFDocument} from 'pdf-lib'
import fs from 'node:fs'
await sharp('roof.png').webp({quality:90}).toFile('public/roof.webp')
await sharp('asset-sources/1.jpg').extract({left:72,top:0,width:1110,height:860}).resize(300).webp({quality:95}).toFile('public/mark.webp')
const pdf=await PDFDocument.create()
for(const id of [10,11]){
 const img=await pdf.embedJpg(fs.readFileSync('asset-sources/'+id+'.jpg'))
 pdf.addPage([519,800]).drawImage(img,{width:519,height:800})
}
fs.writeFileSync('public/SMA-Sunny-Boy.pdf',await pdf.save())
await sharp('public/12.jpg').resize(500).toFile('preview.jpg')
