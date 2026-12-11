// Monta index.html: plantilla + lógica + sonido y papelillos de «El islote de Gardner» + arte.
const fs=require("fs"),path=require("path");
const lee=f=>fs.readFileSync(path.join(__dirname,f),"utf8").replace(/\r\n/g,"\n");
const islote=lee("../gardner-canibales/el-islote-de-gardner.html");
const trozo=(de,a)=>{const i=islote.indexOf(de),j=islote.indexOf(a);if(i<0||j<0)throw new Error("no encuentro "+de);return islote.slice(i,j);};
let fiesta=trozo('const papel=document.createElement("canvas")',"/* ============================================================\n   RENDER");
fiesta=fiesta.replace(/islote-gardner:/g,"ni-una-suma:").replace(/\bcaja\b/g,"redoble");   // allí «caja» es el tambor; aquí es el reparto
const efectos=`/* efectos cortos */
function sfx(tipo){
 if(AUD.mudo)return;const ctx=audio();if(!ctx)return;try{ctx.resume();}catch(e){}
 const t=ctx.currentTime+.01;AUD.salida=AUD.master;
 const n=(d,m,dur,v)=>voz(t+d,m,dur,{tipos:["triangle"],dets:[0],vol:v||.15,brillo:5000,ataque:.005});
 if(tipo==="moneda"){n(0,83,.06);n(.06,88,.16);}
 else if(tipo==="subir"){n(0,79,.07,.1);}
 else if(tipo==="bajar"){n(0,81,.08);n(.07,74,.1);}
 else if(tipo==="no"){voz(t,43,.18,{tipos:["square","sawtooth"],vol:.16,brillo:900});}
 else if(tipo==="pista"){n(0,84,.07);n(.08,88,.07);n(.16,91,.14);}
 else if(tipo==="desastre"){golpe(t,.12,900,.4,"bandpass");bombo(t,.8);trombonTriste(t+.4);}
}
`;
fiesta=fiesta.slice(0,fiesta.indexOf("/* efectos cortos */"))+efectos;
const html=lee("plantilla.html").replace("/*LOGICA*/",()=>lee("logica.js")).replace("/*FIESTA*/",()=>fiesta).replace("/*FANFARRIAS*/",()=>lee("fanfarrias8.js")).replace("/*ARTE*/",()=>lee("arte.js"));
fs.writeFileSync(path.join(__dirname,"index.html"),html);
console.log("index.html",html.length);
// Web aparte con solo el nivel Titán (repo Spyder-cripto/ni-una-suma-titan)
const titan=html.replace("/*SOLO*/null",'"t"').replace("<title>Ni una suma</title>","<title>Ni una suma · Titán</title>")
 .replace(/ En el modo Récord se corrige al pulsar <b>Terminar<\/b>\./,"");
const dirT=path.join(__dirname,"..","ni-una-suma-titan");
if(fs.existsSync(dirT)){fs.writeFileSync(path.join(dirT,"index.html"),titan);console.log("titan/index.html",titan.length);}
