// Imagen de estado 1080×1920 (sin pistas; todo el texto acaba antes de y=1500).
// Uso: NODE_PATH=C:\Proyectos\_herramientas\pw\node_modules node estado.js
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
<div class="t m" style="top:775px;background:#fff;font-size:60px;line-height:1.25">¿Sabrás guardar<br>todas las monedas?</div>
<div id="cofres"></div>
<div class="t m" style="top:1385px;background:#ffd400;font-size:58px;left:130px;width:820px;padding:20px">👇 Enlace para jugar 👇</div>
<script>
${COFRES}
${soloDibujos}
[["NI UNA",0],["SUMA",6]].forEach(([p,d],j)=>{if(j)t1.append(document.createElement("br"));[...p].forEach((l,i)=>{const s=document.createElement("span");s.textContent=l;s.style.color=["#ff3d81","#ffd400","#00d1b2","#3d7bff","#ff8a00","#9b5cff"][(i+d)%6];t1.append(s);});});
const g=esc.getContext("2d");g.drawImage(fondo(),0,0);
[[40,24],[190,14],[350,40]].forEach(([X,Y])=>[[0,0,14,8],[13,-5,12,10],[27,0,15,8],[13,3,22,7]].forEach(([a,b,c,d])=>el(g,"#fff",X+a,Y+b,c,d)));
mago(g,76,104,1);
[0,1,2].forEach(i=>{const c=tapa(i);c.style.cssText="top:1160px;width:288px;height:144px;left:"+(72+i*324)+"px";document.body.append(c);
 const n=document.createElement("div");n.className="m";n.style.cssText="top:1304px;height:36px;width:288px;left:"+(72+i*324)+"px;background:"+COFRES[i].col;document.body.append(n);});
[[110,1035],[300,1060],[484,1022],[668,1064],[858,1037]].forEach(([x,y])=>{const m=document.createElement("div");m.className="moneda";m.textContent="?";m.style.left=x+"px";m.style.top=y+"px";document.body.append(m);});
</script>`;
(async()=>{
 const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
 await p.setContent(html,{waitUntil:"networkidle"});await p.evaluate(()=>document.fonts.ready);
 const destinos=["C:/Proyectos/hub-estados/ni-una-suma.png","C:/Users/usuario/Contacts/Downloads/CLAUDE/estado_whatsapp_ni_una_suma.png","C:/Users/usuario/Contacts/Downloads/CLAUDE/PUZZLES/estado_whatsapp_ni_una_suma.png"];
 await p.screenshot({path:destinos[0]});
 for(const d of destinos.slice(1))fs.copyFileSync(destinos[0],d);
 await b.close();console.log(destinos.join("\n"));
})();
