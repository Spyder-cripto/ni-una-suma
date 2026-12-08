/* ---------- pixel-art: tapas de cofre y paisaje del mago ---------- */
function mk(w,h){const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.imageSmoothingEnabled=false;return {c,x};}
const fr=(x,col,X,Y,w,h)=>{x.fillStyle=col;x.fillRect(Math.round(X),Math.round(Y),w,h);};
function el(x,col,cx,cy,rx,ry){x.fillStyle=col;for(let y=-ry;y<=ry;y++){const h=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/(ry*ry))));x.fillRect(cx-h,cy+y,2*h+1,1);}}
function tri(x,col,cx,top,base,medio){for(let y=top;y<=base;y++){const h=Math.round(medio*(y-top)/(base-top));fr(x,col,cx-h,y,2*h+1,1);}}
const O="#1d1147";
function tapa(i){
 const C=COFRES[i],{c,x}=mk(48,24);
 fr(x,O,3,3,42,21);fr(x,O,6,1,36,2);
 fr(x,C.col,4,4,40,19);fr(x,C.col,7,2,34,2);
 fr(x,C.luz,8,3,30,2);fr(x,C.luz,5,6,3,5);
 for(let y=9;y<22;y+=6)fr(x,C.osc,4,y,40,1);
 [10,35].forEach(px=>{fr(x,O,px-1,1,5,22);fr(x,"#ffd400",px,2,3,21);fr(x,"#fff6a8",px,2,1,21);[5,12,19].forEach(y=>fr(x,"#b87400",px+1,y,1,1));});
 fr(x,O,19,13,10,11);fr(x,"#ffd400",20,14,8,9);fr(x,"#fff6a8",20,14,8,1);fr(x,O,23,16,2,2);fr(x,O,23,18,2,3);
 return c;
}
function rnd(s){let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function fondo(){
 const {c,x}=mk(480,150),r=rnd(7);
 ["#3fa9ff","#55bbff","#70cbff","#8fdaff","#b3e8ff","#d8f4ff","#fff2c2","#ffe0a8"].forEach((k,i)=>fr(x,k,0,i*13,480,14));
 el(x,"#fff3a0",420,30,22,22);el(x,"#ffd400",420,30,17,17);el(x,"#fff6c0",414,24,5,5);
 [[40,48,90],[150,36,100],[300,52,80],[430,44,95]].forEach(([cx,top,m])=>{tri(x,"#8d7bd8",cx,top,108,m);tri(x,"#fff",cx,top,top+12,Math.round(m*12/(108-top)));});
 el(x,"#52c96a",60,128,130,38);el(x,"#3fb45c",250,138,170,36);el(x,"#52c96a",430,126,120,40);
 fr(x,"#6fdc62",0,118,480,32);
 for(let i=0;i<420;i++)fr(x,r()<.5?"#49b94d":"#9cf07a",r()*480,119+r()*31,1,2);
 /* camino */
 for(let y=118;y<150;y++){const w=8+(y-118)*1.4,cx=296-(y-118)*1.1;fr(x,"#f2c47a",cx-w/2,y,Math.round(w),1);}
 /* castillo */
 const torre=(X,Y,w,col)=>{fr(x,O,X-1,Y-1,w+2,119-Y);fr(x,"#f4e3ff",X,Y,w,118-Y);fr(x,"#cbb2ea",X+w-5,Y,5,118-Y);tri(x,O,X+w/2,Y-23,Y,w/2+5);tri(x,col,X+w/2,Y-20,Y-2,w/2+2);fr(x,O,X+w/2,Y-32,1,10);fr(x,"#ff3d81",X+w/2+1,Y-32,8,5);fr(x,O,X+w/2-2,Y+8,5,9);fr(x,"#ffd400",X+w/2-1,Y+9,3,7);};
 fr(x,O,277,79,50,40);fr(x,"#f4e3ff",278,80,48,38);for(let X=278;X<326;X+=10){fr(x,O,X,74,7,6);fr(x,"#f4e3ff",X+1,75,5,6);}
 torre(258,66,22,"#ff5c6c");torre(322,66,22,"#4d9dff");torre(291,54,22,"#b57bff");
 el(x,O,302,108,9,9);fr(x,O,293,108,19,11);el(x,"#8a4a1e",302,108,7,7);fr(x,"#8a4a1e",295,108,15,10);fr(x,"#b87434",301,102,1,16);
 /* árboles */
 [[22,112],[196,108],[222,116],[380,112],[456,116]].forEach(([X,Y],i)=>{fr(x,O,X-3,Y,7,18);fr(x,"#9a5a2a",X-2,Y,5,17);el(x,O,X,Y-8,15,15);el(x,i%2?"#ff7ac8":"#2faf55",X,Y-8,14,14);el(x,i%2?"#ffb3d9":"#6fe07a",X-4,Y-13,6,6);for(let k=0;k<7;k++)fr(x,i%2?"#fff":"#ff5c6c",X-9+r()*18,Y-17+r()*18,2,2);});
 /* flores y setas */
 for(let i=0;i<70;i++){const X=r()*476,Y=124+r()*22,col=["#ff3d81","#ffd400","#ffffff","#9b5cff","#ff8a00"][i%5];fr(x,"#2f8f3a",X+1,Y+2,1,3);fr(x,col,X,Y+1,3,1);fr(x,col,X+1,Y,1,3);fr(x,"#fff6a8",X+1,Y+1,1,1);}
 [[150,140],[162,143],[352,141]].forEach(([X,Y])=>{fr(x,"#fff0d8",X-1,Y,3,6);el(x,O,X,Y,6,4);el(x,"#ff3d3d",X,Y,5,3);fr(x,"#fff",X-3,Y-1,2,2);fr(x,"#fff",X+2,Y,1,1);});
 /* cofres y monedas en la hierba */
 [[128,126,1],[388,130,3],[408,134,0]].forEach(([X,Y,i])=>x.drawImage(tapa(i),X,Y,24,14));
 for(let i=0;i<14;i++){const X=120+r()*46,Y=139+r()*6;el(x,O,X|0,Y|0,3,2);el(x,"#ffd400",X|0,Y|0,2,1);}
 return c;
}
function mago(x,X,Y,f){
 const b=f?1:0;
 el(x,O,X,Y+17+b,15,14);fr(x,O,X-15,Y+18,31,18);fr(x,"#5a3fd0",X-13,Y+14+b,27,21-b);fr(x,"#7a62ee",X-11,Y+14+b,7,21-b);fr(x,"#ffd400",X-13,Y+32,27,3);
 el(x,O,X,Y+2+b,10,9);el(x,"#ffd2a6",X,Y+2+b,9,8);
 tri(x,"#ffffff",X,Y+2+b,Y+3+b,9);for(let y=0;y<17;y++){const h=Math.max(1,9-Math.floor(y/2));fr(x,"#f4f6ff",X-h,Y+6+b+y,2*h+1,1);}
 fr(x,O,X-5,Y+b,2,3);fr(x,O,X+4,Y+b,2,3);el(x,"#ff9a8a",X,Y+4+b,2,2);fr(x,"#fff",X-7,Y-3+b,6,2);fr(x,"#fff",X+2,Y-3+b,6,2);
 tri(x,O,X,Y-30+b,Y-4+b,15);tri(x,"#5a3fd0",X,Y-27+b,Y-5+b,12);fr(x,O,X-17,Y-6+b,35,5);fr(x,"#ffd400",X-16,Y-5+b,33,3);
 fr(x,"#fff6a8",X-3,Y-18+b,3,1);fr(x,"#fff6a8",X-2,Y-19+b,1,3);fr(x,"#fff6a8",X+3,Y-11+b,2,2);
 /* vara */
 fr(x,O,X+18,Y-4+b,4,40);fr(x,"#b87434",X+19,Y-3+b,2,38);el(x,O,X+20,Y-8+b,6,6);el(x,f?"#8cf0ff":"#ff7ac8",X+20,Y-8+b,5,5);fr(x,"#fff",X+17,Y-11+b,2,2);
 el(x,"#ffd2a6",X+19,Y+18+b,3,3);
 if(f){[[28,-14],[12,-17],[29,0]].forEach(([dx,dy])=>{fr(x,"#fff",X+dx,Y+dy,3,1);fr(x,"#fff",X+dx+1,Y+dy-1,1,3);});}
}
(function(){
 const base=fondo(),cv=$("cv"),g=cv.getContext("2d");g.imageSmoothingEnabled=false;
 const nubes=[{x:30,y:20,e:1,v:3},{x:200,y:12,e:.7,v:2},{x:340,y:34,e:.85,v:2.6}];
 const quieto=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 function cuadro(t){
  g.drawImage(base,0,0);
  nubes.forEach(n=>{const X=Math.round(((n.x+n.v*t/1000)%540)-30),e=n.e;[[0,0,14,8],[13,-5,12,10],[27,0,15,8],[13,3,22,7]].forEach(([dx,dy,rx,ry])=>el(g,"#ffffff",X+Math.round(dx*e),n.y+Math.round(dy*e),Math.round(rx*e),Math.round(ry*e)));});
  mago(g,76,104,Math.floor(t/600)%2);
  for(let i=0;i<2;i++){const X=((t/40+i*220)%520)-20,Y=34+i*16+Math.round(Math.sin(t/500+i)*3),a=Math.floor(t/220+i)%2;fr(g,O,X,Y,3,1);fr(g,O,X-3,Y+(a?-2:1),3,1);fr(g,O,X+3,Y+(a?-2:1),3,1);}
  if(!quieto)requestAnimationFrame(cuadro);
 }
 requestAnimationFrame(cuadro);
})();
