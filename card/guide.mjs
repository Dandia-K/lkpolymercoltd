import m from 'mupdf';import fs from 'node:fs';import s from 'sharp';
let d=m.Document.openDocument(fs.readFileSync('sps.ai'),'application/pdf');
let list=[];for(let i=1;i<8;i++)list.push({input:d.loadPage(i).toPixmap(m.Matrix.scale(.4,.4),m.ColorSpace.DeviceRGB,false).asPNG(),left:240*((i-1)%4),top:340*Math.floor((i-1)/4)});
await s({create:{width:960,height:680,channels:3,background:'white'}}).composite(list).png().toFile('pages.png')
