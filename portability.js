/* Vercel/custom-domain compatible address tools. */
function getPublicSiteUrl(){return /^https?:$/.test(location.protocol)?location.origin+'/':null;}
function downloadAddressFile(filename,text,type){const u=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
document.getElementById('download-site-shortcut').onclick=()=>{const url=getPublicSiteUrl();if(!url){toast('배포된 웹에서 바로가기를 다운로드해 주세요.');return;}downloadAddressFile('culture-keepers-v2.url','[InternetShortcut]\r\nURL='+url+'\r\n','application/octet-stream');};
document.getElementById('download-site-text').onclick=()=>{const url=getPublicSiteUrl();if(!url){toast('배포된 웹에서 주소 파일을 다운로드해 주세요.');return;}downloadAddressFile('culture-keepers-v2-address.txt','\ufeff문화 지킴이 2 웹주소\n\n'+url+'\n','text/plain;charset=utf-8');};
const address=getPublicSiteUrl();if(address){const el=document.getElementById('public-site-address');el.textContent='';const a=document.createElement('a');a.href=address;a.textContent=address;el.append(a);}
