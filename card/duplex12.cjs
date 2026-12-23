const fs=require('fs'),s=require('sharp'),{Resvg}=require('@resvg/resvg-js');
(async()=>{
let logo=await s('lk.png').extract({left:92,top:12,width:715,height:515}).png().toBuffer();
const img=(b,x,y,w,h)=>'<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" xlink:href="data:image/png;base64,'+b.toString('base64')+'"/>'
let navy='#192853',ink='#222831';
const t=(str,x,y,z,b=400,c=ink,font='Malgun Gothic',sp=0)=>'<text x="'+x+'" y="'+y+'" font-family="'+font+'" font-size="'+z+'" font-weight="'+b+'" letter-spacing="'+sp+'" fill="'+c+'">'+str+'</text>';
let svg='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="90mm" height="50mm" viewBox="0 0 900 500"><rect width="900" height="500" fill="white"/>'+
img(logo,46,32,135,98)+
img(fs.readFileSync('인증마크/사회적기업_기본형.png'),639,42,63,62)+
img(fs.readFileSync('인증마크/단체표준인증_SPS_한글세로형.png'),716,51,65,42)+
img(fs.readFileSync('인증마크/환경표지_기후에너지환경부.png'),795,43,59,59)+
img(fs.readFileSync('qr.png'),699,127,150,150)+
'<path d="M51 309H849" stroke="#d6dfe4" stroke-width="1.5"/>';
let list=[];
for(let en of [false,true]){
let xml=svg+(en?t('LK POLYMER',198,85,45,700,navy,'Arial',1)+t('CO., LTD.',200,121,23,400,'#475668','Arial',2):t('엘케이폴리머 주식회사',195,85,39,700,navy,'Malgun Gothic',-1.2)+t('LK POLYMER CO., LTD.',198,121,22,400,'#475668','Arial',1.4))+
(en?t('Assistant Manager',51,197,25,400,'#4b6075','Arial')+t('Seung-hwan Kim',49,260,47,700,navy,'Arial'):t('대리',52,197,24,700,'#4b6075','Malgun Gothic',4)+t('김승환',48,260,53,700,navy,'Malgun Gothic',9))+
t(en?'Company Video':'회사 소개 영상',774,284,19,700,navy,en?'Arial':'Malgun Gothic').replace('<text ','<text text-anchor="middle" ')+
['031-352-6317','031-352-6315','010-2529-1873','d_deav@naver.com'].map((a,i)=>{let x=(en?[51,241,431,629]:[51,238,425,620])[i],y=366;return t('TFME'[i],x,y,19,700,navy,'Arial')+t(en&&i<3?'+82 '+a.slice(1):a,x+24,y,en?19:21,400,ink,'Arial')}).join('')+
(en?t('310-32, Toseong-ro, Hyangnam-eup, Manse-gu,',51,414,22,400,'#3a4754','Arial')+t('Hwaseong-si, Gyeonggi-do, Republic of Korea',51,444,22,400,'#3a4754','Arial'):t('경기도 화성시 만세구 향남읍 토성로 310-32',51,426,23,400,'#3a4754'))+'</svg>';
let path='LK-v12-'+(en?'EN':'KR');fs.writeFileSync(path+'.svg',xml);
let b=new Resvg(xml,{fitTo:{mode:'width',value:2700}}).render().asPng();
await s(b).withMetadata({density:762}).toFile(path+'.png');
list.push({input:await s(b).resize(810).toBuffer(),left:25,top:en?500:25});
for(let width of [810,2700]){let {data,info}=await s(b).resize(width).ensureAlpha().raw().toBuffer({resolveWithObject:true});console.log(require('jsqr')(new Uint8ClampedArray(data),info.width,info.height)?.data)}
}
await s({create:{width:860,height:975,channels:3,background:'#e4e8ec'}}).composite(list).png().toFile('duplex12.png')
})();

