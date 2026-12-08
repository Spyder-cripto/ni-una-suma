/* Regla: en un cofre no puede haber a, b y a+b (a puede ser igual a b).
   caja[n] = cofre del número n, o -1 si no está guardado. */
function choque(caja,c,n){
 const T=caja.length-1,hay=x=>x>0&&x<=T&&(x===n||caja[x]===c);
 for(let a=1;a<n;a++){const b=n-a;if(a<=b&&caja[a]===c&&caja[b]===c)return [a,b,n];}
 for(let a=1;a<=T;a++)if(hay(a)&&hay(a+n))return [Math.min(a,n),Math.max(a,n),a+n];
 return null;
}
function opciones(caja,k,n){const l=[];for(let c=0;c<k;c++)if(!choque(caja,c,n))l.push(c);return l;}
/* Completa el reparto de 1..N desde lo ya guardado.
   Devuelve el reparto, null si es imposible o undefined si se agota el presupuesto. */
function resolver(caja,k,N,presupuesto){
 const col=caja.slice(0,N+1),todo=(1<<k)-1,dom=new Array(N+1).fill(todo);
 let nodos=presupuesto||3e6,agotado=false;
 const miembros=Array.from({length:k},()=>[]);
 function meter(n,c,d){
  col[n]=c;miembros[c].push(n);const bit=~(1<<c);
  const veta=m=>{if(m>0&&m<=N&&col[m]<0&&(d[m]&(1<<c))){d[m]&=bit;if(!d[m])return false;}return true;};
  if(n%2===0&&!veta(n/2))return false;
  for(const a of miembros[c])if(!veta(n+a)||!veta(Math.abs(n-a)))return false;
  return true;
 }
 for(let n=1;n<=N;n++)if(col[n]>=0){const c=col[n];if(!meter(n,c,dom))return null;}
 function bits(x){let s=0;while(x){x&=x-1;s++;}return s;}
 function bajar(d){
  let mejor=0,mb=99;
  for(let n=1;n<=N;n++)if(col[n]<0){const b=bits(d[n]);if(b<mb){mb=b;mejor=n;if(b<2)break;}}
  if(!mejor)return true;
  if(--nodos<0){agotado=true;return false;}
  let vacio=false;
  for(let c=0;c<k;c++){
   if(!(d[mejor]&(1<<c)))continue;
   if(!miembros[c].length){if(vacio)continue;vacio=true;}   /* los cofres vacíos son intercambiables */
   const d2=d.slice();
   if(meter(mejor,c,d2)&&bajar(d2))return true;
   col[mejor]=-1;miembros[c].pop();
   if(agotado)return false;
  }
  return false;
 }
 return bajar(dom)?col:agotado?undefined:null;
}
if(typeof module!=="undefined")module.exports={choque,opciones,resolver};
