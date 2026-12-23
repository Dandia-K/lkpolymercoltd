const fs=require('fs'),s=require('sharp'),{Resvg}=require('@resvg/resvg-js');
(async()=>{
let logo=await s('lk.png').extract({left:92,top:12,width:715,height:515}).png().toBuffer();
const img=(b,x,y,w,h)=>'<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" xlink:href="data:image/png;base64,'+b.toString('base64')+'"/>'
let navy='#192853',ink='#222831';
const t=(str,x,y,z,b=400,c=ink,font='Malgun Gothic',sp=0)=>'<text x="'+x+'" y="'+y+'" font-family="'+font+'" font-size="'+z+'" font-weight="'+b+'" letter-spacing="'+sp+'" fill="'+c+'">'+str+'</text>';
let svg='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="90mm" height="50mm" viewBox="0 0 900 500"><rect width="900" height="500" fill="white"/>'+
img(logo,52,31,174,125)+t('엘케이폴리머 주식회사',247,109,52,700,navy,'Malgun Gothic',-1.4)+t('LK POLYMER CO., LTD.',251,149,28,600,ink,'Arial',1.2)+
t('대 리',95,248,26,700,navy)+t('김승환',185,250,47,700,ink,'Malgun Gothic',12)+
img(fs.readFileSync('se.png'),62,294,144,147)+img(fs.readFileSync('qr.png'),239,283,138,138)+t('회사 소개 영상',245,430,19,700,navy)+
['031-352-6317','031-352-6315','010-2529-1873','d_deav@naver.com'].map((a,i)=>t('TFME'[i]+'.',472,235+40*i,28,700,navy,'Arial')+t(a,516,235+40*i,30,400,ink,'Arial')).join('')+
t('경기도 화성시 만세구',472,411,26,600,ink,'Malgun Gothic',-0.6)+t('향남읍 토성로 310-32',472,448,26,600,ink,'Malgun Gothic',-0.6)+'</svg>';
fs.writeFileSync('LK-card-v4.svg',svg);
let buf=new Resvg(svg,{fitTo:{mode:'width',value:2700}}).render().asPng();
await s(buf).withMetadata({density:762}).toFile('LK-card-v4.png');
await s(buf).resize(990).toFile('preview-v4.png');
for(let width of [990,2700]){let {data,info}=await s(buf).resize(width).ensureAlpha().raw().toBuffer({resolveWithObject:true});console.log(require('jsqr')(new Uint8ClampedArray(data),info.width,info.height)?.data)}
})();



