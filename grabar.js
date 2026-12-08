// Graba en WAV los sonidos de victoria con el mismo código de la web, para elegir de oído.
// Uso: NODE_PATH=C:\Proyectos\_herramientas\pw\node_modules node grabar.js
const fs=require("fs"),path=require("path"),{pathToFileURL}=require("url");
const {chromium}=require("playwright");
// candidata nueva: de consola de 8 bits (ondas cuadradas limpias, pocas voces)
const OCHO=`(function(){
 const p=prepararFan(.06),T=s=>p.t0+s;
 const n=(s,m,d,v,tipo)=>voz(T(s),m,d,{tipos:[tipo||"square"],dets:[0],vol:v||.24,brillo:5000,ataque:.004,rel:.05,sost:.8});
 [[0,72],[.11,76],[.22,79],[.33,84],[.55,81],[.66,84],[.9,83],[1.01,86]].forEach(([s,m])=>n(s,m,.1));
 [[1.25,88],[1.25,84],[1.25,79]].forEach(([s,m],i)=>n(s,m,1.1,i?.16:.24));
 [[0,48],[.55,53],[.9,55],[1.25,48]].forEach(([s,m],i)=>n(s,m,i<3?.3:1.1,.42,"triangle"));
 AUD.salida=AUD.master;
})()`;
const CANDIDATOS=[
 ["1_como_suena_ahora",'sfx("moneda");fanfarria("trompetas")'],
 ["2_trompetas_sin_el_tintineo",'fanfarria("trompetas")'],
 ["3_clasica",'fanfarria("clasica")'],
 ["4_ocho_bits",OCHO]];
function wav(datos,hz){
 const b=Buffer.alloc(44+datos.length*2);
 b.write("RIFF",0);b.writeUInt32LE(36+datos.length*2,4);b.write("WAVEfmt ",8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);
 b.writeUInt32LE(hz,24);b.writeUInt32LE(hz*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write("data",36);b.writeUInt32LE(datos.length*2,40);
 datos.forEach((v,i)=>b.writeInt16LE(Math.max(-32767,Math.min(32767,Math.round(v*32767))),44+i*2));
 return b;
}
(async()=>{
 const dir=path.join(__dirname,"sonidos");fs.mkdirSync(dir,{recursive:true});
 const nav=await chromium.launch();
 for(const [nombre,codigo] of CANDIDATOS){
  const p=await nav.newPage();
  await p.addInitScript(()=>{window.AudioContext=function(){const c=new OfflineAudioContext(1,44100*6,44100);c.resume=()=>Promise.resolve();window.__c=c;return c;};});
  await p.goto(pathToFileURL(path.join(__dirname,"index.html")).href+"?rapido");
  const datos=await p.evaluate(async c=>{localStorage.removeItem("ni-una-suma:mudo");AUD.mudo=false;eval(c);return Array.from((await window.__c.startRendering()).getChannelData(0));},codigo);
  let ult=datos.length-1,pico=0,fuera=0;
  for(const v of datos){const a=Math.abs(v);pico=Math.max(pico,a);if(a>=1)fuera++;}
  while(ult>0&&Math.abs(datos[ult])<.002)ult--;
  fs.writeFileSync(path.join(dir,nombre+".wav"),wav(datos.slice(0,ult+4410),44100));
  console.log(nombre,"dura",(ult/44100).toFixed(1),"s · pico",pico.toFixed(2),"· muestras saturadas",fuera);
  await p.close();
 }
 await nav.close();
})();
