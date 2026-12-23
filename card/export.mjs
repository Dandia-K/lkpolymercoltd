import m from 'mupdf';import fs from 'node:fs';import s from 'sharp';
let d=m.Document.openDocument(fs.readFileSync('sps.ai'),'application/pdf');console.log(d.countPages());let p=d.loadPage(0);console.log(p.getBounds());fs.writeFileSync('guide.png',p.toPixmap(m.Matrix.scale(.65,.65),m.ColorSpace.DeviceRGB,true).asPNG());
for(let [left,width,n] of [[0,180,'기본형'],[230,111,'인증번호형']])await s('인증마크/사회적기업.png').extract({left,top:0,width,height:176}).png().toFile('인증마크/사회적기업_'+n+'.png')
let px=p.toPixmap(m.Matrix.scale(8,8),m.ColorSpace.DeviceRGB,true);let f='인증마크/단체표준인증_SPS.png';await s(await s(px.asPNG()).extract({left:1800,top:5100,width:2860,height:1450}).png().toBuffer()).trim({threshold:1}).extend({left:24,right:24,top:24,bottom:24,background:'#00000000'}).toFile(f);await s(f).resize(400).toFile('test.png');
for(let n of fs.readdirSync('인증마크').filter(n=>n.includes('_'))){let a=s('인증마크/'+n);let meta=await a.metadata();console.log(n,meta.width,meta.height,(await a.stats()).isOpaque)}

