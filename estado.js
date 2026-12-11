// Imagen de estado 1080×1920 (sin pistas; todo el texto acaba antes de y=1500).
// Uso: NODE_PATH=C:\Proyectos\_herramientas\pw\node_modules node estado.js [titan]
const TITAN=process.argv[2]==="titan";
const fs=require("fs"),path=require("path");
const {chromium}=require("playwright");
const arte=fs.readFileSync(path.join(__dirname,"arte.js"),"utf8");
const soloDibujos=arte.slice(0,arte.indexOf("(function(){"));
const plantilla=fs.readFileSync(path.join(__dirname,"plantilla.html"),"utf8");
const COFRES=plantilla.slice(plantilla.indexOf("const COFRES="),plantilla.indexOf("const NIV="));
const html=`<!DOCTYPE html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Nunito:wght@800;900&display=swap">
<style>
*{box-sizing:border-box;margin:0;font-variant-ligatures:none}
body{width:1080px;height:1920px;overflow:hidden;position:relative;color:#1d1147;font-family:Nunito,sans-serif;background:linear-gradient(160deg,#ff5fa2,#ffb84d 28%,#fff06a 50%,#52e0b5 74%,#5aa0ff)}
body:before{content:"";position:absolute;inset:0;opacity:.22;background-image:linear-gradient(#fff 4px,transparent 4px),linear-gradient(90deg,#fff 4px,transparent 4px);background-size:72px 72px}
div,canvas,h1{position:absolute}
h1{left:0;width:1080px;text-align:center;font-family:'Press Start 2P';font-size:104px;line-height:1.35;-webkit-text-stroke:18px #1d1147;paint-order:stroke fill}
h1 span{white-space:pre}
canvas{image-rendering:pixelated}
.m{box-shadow:0 -10px 0 #1d1147,0 10px 0 #1d1147,-10px 0 0 #1d1147,10px 0 0 #1d1147}
.moneda{width:112px;height:112px;border-radius:50%;background:#ffd400;border:9px solid #1d1147;box-shadow:inset 9px 9px 0 #fff3a0,inset -9px -9px 0 #e39a00;font:900 62px/92px Nunito;text-align:center}
.t{left:70px;width:940px;text-align:center;padding:30px 20px;font-weight:900}
</style>
<h1 style="top:90px" id="t1"></h1>
<canvas id="esc" class="m" width="480" height="150" style="left:60px;top:420px;width:960px;height:300px"></canvas>
${TITAN?`<div class="t m" style="top:775px;background:#fff;font-size:56px;line-height:1.25">¿Superas el nivel<br><b style="font-size:100px;line-height:1.15;color:#9b5cff;-webkit-text-stroke:12px #1d1147;paint-order:stroke fill;letter-spacing:4px">TITÁN</b>?</div>`:`<div class="t m" style="top:775px;background:#fff;font-size:60px;line-height:1.25">¿Sabrás guardar<br>todas las monedas?</div>`}
<div id="cofres"></div>
${TITAN?`<div class="t m" style="top:1372px;background:#ffd400;font-size:52px;left:90px;width:900px;padding:16px 10px">👇 Enlace para jugar 👇<div style="position:static;font-size:31px;font-weight:800;margin-top:4px">spyder-cripto.github.io/ni-una-suma-titan</div></div>`:`<div class="t m" style="top:1385px;background:#ffd400;font-size:58px;left:130px;width:820px;padding:20px">👇 Enlace para jugar 👇</div>`}
<script>
${COFRES}
${soloDibujos}
[["NI UNA",0],["SUMA",6]].forEach(([p,d],j)=>{if(j)t1.append(document.createElement("br"));[...p].forEach((l,i)=>{const s=document.createElement("span");s.textContent=l;s.style.color=["#ff3d81","#ffd400","#00d1b2","#3d7bff","#ff8a00","#9b5cff"][(i+d)%6];t1.append(s);});});
const g=esc.getContext("2d");g.drawImage(fondo(),0,0);
[[40,24],[190,14],[350,40]].forEach(([X,Y])=>[[0,0,14,8],[13,-5,12,10],[27,0,15,8],[13,3,22,7]].forEach(([a,b,c,d])=>el(g,"#fff",X+a,Y+b,c,d)));
mago(g,76,104,1);
const K=${TITAN?4:3},W=K===4?216:288,PASO=K===4?252:324,X0=K===4?70:72,H=W/2;
[...Array(K).keys()].forEach(i=>{const c=tapa(i);c.style.cssText="top:"+(1304-H)+"px;width:"+W+"px;height:"+H+"px;left:"+(X0+i*PASO)+"px";document.body.append(c);
 const n=document.createElement("div");n.className="m";n.style.cssText="top:1304px;height:36px;width:"+W+"px;left:"+(X0+i*PASO)+"px;background:"+COFRES[i].col;document.body.append(n);});
[[110,1035],[300,1060],[484,1022],[668,1064],[858,1037]].forEach(([x,y])=>{const m=document.createElement("div");m.className="moneda";m.textContent="?";m.style.left=x+"px";m.style.top=(y+${TITAN?16:0})+"px";document.body.append(m);});
</script>`;
(async()=>{
 const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.setContent(html,{waitUntil:"networkidle"});await p.evaluate(()=>document.fonts.ready);
 const nom=TITAN?"ni_una_suma_titan":"ni_una_suma";
 const destinos=["C:/Proyectos/hub-estados/"+nom.replace(/_/g,"-")+".png","C:/Users/usuario/Contacts/Downloads/CLAUDE/estado_whatsapp_"+nom+".png","C:/Users/usuario/Contacts/Downloads/CLAUDE/PUZZLES/estado_whatsapp_"+nom+".png"];
 await p.screenshot({path:destinos[0]});
 for(const d of destinos.slice(1))fs.copyFileSync(destinos[0],d);
 await b.close();console.log(destinos.join("\n"));
})();
