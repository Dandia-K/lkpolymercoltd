const fs=require('fs');
let src=fs.readFileSync('design-v4.cjs','utf8').replaceAll('v4','v5');
let block=`t('대 리',59,266,25,700,navy)+t('김승환',132,268,45,700,ink,'Malgun Gothic',8)+
img(fs.readFileSync('qr.png'),301,170,138,138)+t('회사 소개 영상',314,317,17,700,navy)+
img(fs.readFileSync('인증마크/사회적기업_기본형.png'),49,336,123,121)+
img(fs.readFileSync('인증마크/단체표준인증_SPS_한글세로형.png'),188,358,118,76)+
img(fs.readFileSync('인증마크/환경표지_기후에너지환경부.png'),313,334,124,124)+
`;
fs.writeFileSync('design-v5.cjs',src.slice(0,src.indexOf("t('대 리'"))+block+src.slice(src.indexOf("['031-")));
