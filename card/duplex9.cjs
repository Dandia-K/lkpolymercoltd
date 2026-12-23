const fs=require('fs'),s=require('sharp'),{Resvg}=require('@resvg/resvg-js');
(async()=>{
let logo=await s('lk.png').extract({left:92,top:12,width:715,height:515}).png().toBuffer();
const img=(b,x,y,w,h)=>'<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" xlink:href="data:image/png;base64,'+b.toString('base64')+'"/>'
let navy='#192853',ink='#222831';
const t=(str,x,y,z,b=400,c=ink,font='Malgun Gothic',sp=0)=>'<text x="'+x+'" y="'+y+'" font-family="'+font+'" font-size="'+z+'" font-weight="'+b+'" letter-spacing="'+sp+'" fill="'+c+'">'+str+'</text>';
let svg='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="90mm" height="50mm" viewBox="0 0 900 500"><rect width="900" height="500" fill="white"/>'+
img(logo,61,34,142,102)+t('엘케이폴리머 주식회사',222,91,44,700,navy,'Malgun Gothic',-1.4)+t('LK POLYMER CO., LTD.',225,127,22,400,'#475668','Arial',1.7)+
t('대리',66,208,24,700,'#4b6075','Malgun Gothic',4)+t('김승환',62,270,53,700,navy,'Malgun Gothic',9)+
'<path d="M65 306H835" stroke="#d6dfe4" stroke-width="1.5"/>'+
['031-352-6317','031-352-6315','010-2529-1873','d_deav@naver.com'].map((a,i)=>{let x=i%2?430:65,y=i<2?353:396;return t('TFME'[i],x,y,23,700,navy,'Arial')+t(a,x+42,y,28,400,ink,'Arial')}).join('')+
t('경기도 화성시 만세구 향남읍 토성로 310-32',65,449,25,400,'#3a4754')+'</svg>';fs.writeFileSync('LK-v9-front.svg',svg);
let b=new Resvg(svg,{fitTo:{mode:'width',value:2700}}).render().asPng();
await s(b).withMetadata({density:762}).toFile('LK-v9-front.png');
for(let ext of ['svg','png'])fs.copyFileSync('LK-v6-back.'+ext,'LK-v9-back.'+ext);
let list=[];for(let name of ['front','back'])list.push({input:await s('LK-v9-'+name+'.png').resize(810).toBuffer(),left:25,top:name==='front'?25:500});
await s({create:{width:860,height:975,channels:3,background:'#e4e8ec'}}).composite(list).png().toFile('duplex9.png')
})();

