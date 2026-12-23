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
img(fs.readFileSync('qr.png'),685,210,160,160)+
'';
let list=[];
for(let en of [false,true]){
let xml=svg+(en?t('LK POLYMER',198,85,45,700,navy,'Arial',1)+t('CO., LTD.',200,121,23,400,'#475668','Arial',2):t('엘케이폴리머 주식회사',195,85,39,700,navy,'Malgun Gothic',-1.2)+t('LK POLYMER CO., LTD.',198,121,22,400,'#475668','Arial',1.4))+
(en?t('Seung-hwan Kim',49,218,44,700,navy,'Arial')+t('Assistant Manager',430,217,22,400,'#4b6075','Arial'):t('김승환',48,218,48,700,navy,'Malgun Gothic',6)+t('대리',233,216,24,400,'#4b6075'))+
t(en?'Company Video':'회사 소개 영상',765,379,19,700,navy,en?'Arial':'Malgun Gothic').replace('<text ','<text text-anchor="middle" ')+
['010-2529-1873','031-352-6317','031-352-6315','d_deav@naver.com'].map((a,i)=>{let y=270+i*37;return t('MTFE'[i],51,y,21,700,navy,'Arial')+t(en&&i<3?'+82 '+a.slice(1):a,91,y,25,400,ink,'Arial')}).join('')+
t('A',51,418,21,700,navy,'Arial')+
(en?t('310-32, Toseong-ro, Hyangnam-eup, Manse-gu,',91,418,22,400,ink,'Arial')+t('Hwaseong-si, Gyeonggi-do, Republic of Korea',91,448,22,400,ink,'Arial'):t('경기도 화성시 만세구 향남읍 토성로 310-32',91,418,23,400,ink))+'</svg>';let path='LK-v13-'+(en?'EN':'KR');fs.writeFileSync(path+'.svg',xml);
let b=new Resvg(xml,{fitTo:{mode:'width',value:2700}}).render().asPng();
await s(b).withMetadata({density:762}).toFile(path+'.png');
list.push({input:await s(b).resize(810).toBuffer(),left:25,top:en?500:25});
for(let width of [810,2700]){let {data,info}=await s(b).resize(width).ensureAlpha().raw().toBuffer({resolveWithObject:true});console.log(require('jsqr')(new Uint8ClampedArray(data),info.width,info.height)?.data)}
}
await s({create:{width:860,height:975,channels:3,background:'#e4e8ec'}}).composite(list).png().toFile('duplex13.png')
})();


