const fs=require('fs'),s=require('sharp'),{Resvg}=require('@resvg/resvg-js');
(async()=>{
let logo=await s('lk.png').extract({left:92,top:12,width:715,height:515}).png().toBuffer();
const img=(b,x,y,w,h)=>'<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" xlink:href="data:image/png;base64,'+b.toString('base64')+'"/>'
let navy='#192853',ink='#222831';
const t=(str,x,y,z,b=400,c=ink,font='Malgun Gothic',sp=0)=>'<text x="'+x+'" y="'+y+'" font-family="'+font+'" font-size="'+z+'" font-weight="'+b+'" letter-spacing="'+sp+'" fill="'+c+'">'+str+'</text>';
let svg='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="90mm" height="50mm" viewBox="0 0 900 500"><rect width="900" height="500" fill="white"/>'+
img(logo,48,34,142,102)+t('엘케이폴리머 주식회사',209,91,44,700,navy,'Malgun Gothic',-1.4)+t('LK POLYMER CO., LTD.',212,127,22,400,'#475668','Arial',1.7)+
t('대리',52,208,24,700,'#4b6075','Malgun Gothic',4)+t('김승환',48,270,53,700,navy,'Malgun Gothic',9)+
img(fs.readFileSync('qr.png'),689,112,166,166)+t('회사 소개 영상',772,284,19,700,navy).replace('<text ','<text text-anchor="middle" ')+'<path d="M51 310H837" stroke="#d6dfe4" stroke-width="1.5"/>'+
['031-352-6317','031-352-6315','010-2529-1873','d_deav@naver.com'].map((a,i)=>{let x=i%2?370:51,y=i<2?353:396;return t('TFME'[i],x,y,21,700,navy,'Arial')+t(a,x+37,y,25,400,ink,'Arial')}).join('')+
t('경기도 화성시 만세구 향남읍 토성로 310-32',51,446,23,400,'#3a4754')+'</svg>';const photo=await s('../review/pick11-19.jpg').resize(2700,870).png().toBuffer();
let back=svg.slice(0,svg.indexOf('<image'))+img(photo,0,0,900,290)+
'<defs><linearGradient id="shade"><stop stop-color="#061939" stop-opacity=".93"/><stop offset=".76" stop-color="#091e40" stop-opacity=".48"/></linearGradient></defs><rect width="900" height="290" fill="url(#shade)"/>'+
t('LK POLYMER',53,82,23,700,'#9de6cd','Arial',3)+t('종량제봉투 생산 현장',50,155,44,700,'white','Malgun Gothic',-1)+t('필름 압출부터 봉투 가공까지',53,211,26,400,'white')+

img(fs.readFileSync('인증마크/사회적기업_기본형.png'),105,317,154,151)+
img(fs.readFileSync('인증마크/단체표준인증_SPS_한글세로형.png'),365,340,170,110)+
img(fs.readFileSync('인증마크/환경표지_기후에너지환경부.png'),646,320,145,145)+'</svg>';
let list=[];
for(let [name,xml] of [['front',svg],['back',back]]){
let path='LK-v10-'+name;fs.writeFileSync(path+'.svg',xml);
let b=new Resvg(xml,{fitTo:{mode:'width',value:2700}}).render().asPng();
await s(b).withMetadata({density:762}).toFile(path+'.png');
list.push({input:await s(b).resize(810).toBuffer(),left:25,top:name==='front'?25:500});
if(name==='front')for(let width of [810,2700]){let {data,info}=await s(b).resize(width).ensureAlpha().raw().toBuffer({resolveWithObject:true});console.log(require('jsqr')(new Uint8ClampedArray(data),info.width,info.height)?.data)}
}
await s({create:{width:860,height:975,channels:3,background:'#e4e8ec'}}).composite(list).png().toFile('duplex10.png')
})();


