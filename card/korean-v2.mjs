import m from 'mupdf';import fs from 'node:fs';import s from 'sharp';
let p=m.Document.openDocument(fs.readFileSync('sps.ai'),'application/pdf').loadPage(1);
let px=new m.Pixmap(m.ColorSpace.DeviceRGB,[140*24,372*24,264*24,460*24],true);px.clear();let dev=new m.DrawDevice(m.Matrix.scale(24,24),px);p.run(dev,m.Matrix.identity);dev.close();
let f='인증마크/단체표준인증_SPS_한글세로형.png';console.log(await s(px.asPNG()).trim({threshold:1}).extend({top:32,left:32,bottom:32,right:32,background:'#00000000'}).png().toFile(f));console.log((await s(f).stats()).isOpaque);await s(f).resize(320).toFile('korean.png')

