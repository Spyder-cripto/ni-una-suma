// Graba en WAV los sonidos de victoria con el mismo código de la web, para elegir de oído.
// Uso: NODE_PATH=C:\Proyectos\_herramientas\pw\node_modules node grabar.js
const fs=require("fs"),path=require("path"),{pathToFileURL}=require("url");
const {chromium}=require("playwright");
// una grabación por nivel, numeradas en el orden del juego
const CANDIDATOS=["a_aprendiz","e_escudero","m_mercader","al_alquimista","ma_maestro","o_oraculo","h_hechicero","g_archimago","d_dragon","t_titan","l_leyenda","r_record"]
 .map((x,i)=>{const [id,nombre]=x.split("_");return ["nivel_"+String(i+1).padStart(2,"0")+"_"+nombre,"FANFARRIAS."+id+"()"];});
function wav(datos,hz){
 const b=Buffer.alloc(44+datos.length*2);
 b.write("RIFF",0);b.writeUInt32LE(36+datos.length*2,4);b.write("WAVEfmt ",8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);
 b.writeUInt32LE(hz,24);b.writeUInt32LE(hz*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write("data",36);b.writeUInt32LE(datos.length*2,40);
 datos.forEach((v,i)=>b.writeInt16LE(Math.max(-32767,Math.min(32767,Math.round(v*32767))),44+i*2));
 return b;
}
(async()=>{
 const dir=path.join(__dirname,"sonidos","por_nivel");fs.mkdirSync(dir,{recursive:true});
 const nav=await chromium.launch();
 for(const [nombre,codigo] of CANDIDATOS){
  const p=await nav.newPage();
  await p.addInitScript(()=>{window.AudioContext=function(){const c=new OfflineAudioContext(1,44100*9,44100);c.resume=()=>Promise.resolve();window.__c=c;return c;};});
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
