import{jsonGetir}from './veri.js';export function metinOkuyucu(sozluk,{yedek ={},eksikte =(anahtar)=> console.warn(`Metin yok: ${anahtar}`)}={}){const bul =(kaynak,anahtar)=>(Object.hasOwn(kaynak,anahtar)? kaynak[anahtar]: undefined);function t(anahtar,degerler ={}){let metin = bul(sozluk,anahtar);if(metin === undefined){eksikte(anahtar);metin = bul(yedek,anahtar)?? anahtar;}
return metin.replace(/\{(\w+)\}/g,(yer,ad)=>{if(Object.hasOwn(degerler,ad))return String(degerler[ad]);eksikte(`${anahtar} {${ad}}`);return yer;});}
t.ekle =(devam,devamYedek ={})=>{sozluk ={...sozluk,...devam};yedek ={...yedek,...devamYedek};};t.dil = sozluk['dil.kod'];t.varMi =(anahtar)=> Object.hasOwn(sozluk,anahtar)|| Object.hasOwn(yedek,anahtar);return t;}
const indir =(dil,ek,{temel = 'metin/',getir = globalThis.fetch}={})=> Promise.all((dil === 'tr' ?['tr']:[dil,'tr'])
.map((ad)=> jsonGetir(`${temel}${ad}${ek}.json`,{getir,secenek:{cache: 'no-cache'}})));export async function metinYukle(dil = 'tr',secenek){const[sozluk,yedek]= await indir(dil,'',secenek);return metinOkuyucu(sozluk,{yedek});}
export const metinDevami =(dil = 'tr',secenek)=> indir(dil,'-devam',secenek);
