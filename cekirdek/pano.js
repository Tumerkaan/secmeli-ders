export async function panoyaKopyala(metin,pano = globalThis.navigator?.clipboard){try{await pano.writeText(metin);return true;}catch{return false;}}
