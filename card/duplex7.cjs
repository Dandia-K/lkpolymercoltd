const fs=require('fs'),s=require('sharp'),{Resvg}=require('@resvg/resvg-js');
(async()=>{
let logo=await s('lk.png').extract({left:92,top:12,width:715,height:515}).png().toBuffer();
const img=(b,x,y,w,h)=>'<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" xlink:href="data:image/png;base64,'+b.toString('base64')+'"/>'
let navy='#192853',ink='#222831';
const t=(str,x,y,z,b=400,c=ink,font='Malgun Gothic',sp=0)=>'<text x="'+x+'" y="'+y+'" font-family="'+font+'" font-size="'+z+'" font-weight="'+b+'" letter-spacing="'+sp+'" fill="'+c+'">'+str+'</text>';
let svg='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="90mm" height="50mm" viewBox="0 0 900 500"><rect width="900" height="500" fill="white"/>'+
img(logo,52,31,174,125)+t('엘케이폴리머 주식회사',247,109,52,700,navy,'Malgun Gothic',-1.4)+t('LK POLYMER CO., LTD.',251,149,28,600,ink,'Arial',1.2)+
t('대 리',83,330,28,700,navy)+t('김승환',169,333,52,700,ink,'Malgun Gothic',9)+['031-352-6317','031-352-6315','010-2529-1873','d_deav@naver.com'].map((a,i)=>t('TFME'[i]+'.',448,235+40*i,28,700,navy,'Arial')+t(a,492,235+40*i,30,400,ink,'Arial')).join('')+
t('경기도 화성시 만세구',448,411,26,600,ink,'Malgun Gothic',-0.6)+t('향남읍 토성로 310-32',448,448,26,600,ink,'Malgun Gothic',-0.6)+'</svg>';

const scene=async id=>s('../review/pick'+id+'.jpg').resize(1344,840).png().toBuffer();
let back=svg.slice(0,svg.indexOf('<image'))+img(await scene('68-4'),0,0,448,280)+img(await scene('11-19'),452,0,448,280)+
'<defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#071b35" stop-opacity="0"/><stop offset="1" stop-color="#061735" stop-opacity=".94"/></linearGradient></defs><rect y="119" width="448" height="161" fill="url(#shade)"/><rect x="452" y="119" width="448" height="161" fill="url(#shade)"/>'+
t('필름 압출',36,245,34,700,'white')+t('종량제봉투 가공',488,245,34,700,'white')+
img(fs.readFileSync('인증마크/사회적기업_기본형.png'),48,316,144,141)+
img(fs.readFileSync('인증마크/단체표준인증_SPS_한글세로형.png'),246,337,156,101)+
img(fs.readFileSync('인증마크/환경표지_기후에너지환경부.png'),456,319,137,137)+
'<path d="M645 322V458" stroke="#ced6df" stroke-width="1.5"/>'+
img(fs.readFileSync('qr.png'),688,285,168,168)+t('회사 소개 영상',772,465,21,700,navy).replace('<text ','<text text-anchor="middle" ')+'</svg>';let list=[];
for(let [name,xml] of [['front',svg],['back',back]]){
let path='LK-v7-'+name;fs.writeFileSync(path+'.svg',xml);
let b=new Resvg(xml,{fitTo:{mode:'width',value:2700}}).render().asPng();
await s(b).withMetadata({density:762}).toFile(path+'.png');
list.push({input:await s(b).resize(810).toBuffer(),left:25,top:name==='front'?25:500});
if(name==='back')for(let width of [810,2700]){let {data,info}=await s(b).resize(width).ensureAlpha().raw().toBuffer({resolveWithObject:true});console.log(require('jsqr')(new Uint8ClampedArray(data),info.width,info.height)?.data)}
}
await s({create:{width:860,height:975,channels:3,background:'#e4e8ec'}}).composite(list).png().toFile('duplex7.png')
})();


