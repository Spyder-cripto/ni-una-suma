// Busca retos con monedas fijas (con y sin solución) y mide cuánto árbol hay que recorrer.
const {choque,opciones}=require("./logica.js");
// recorrido completo: primero la moneda con menos sitios. Devuelve soluciones, nodos con elección y monedas forzadas.
function explorar(ini,k,N){
 const col=ini.slice();let sols=0,ramas=0,nodos=0;
 (function baja(){
  if(sols>1||nodos>20000)return;
  let m=0,op=null;
  for(let n=1;n<=N;n++)if(col[n]<0){let o=opciones(col,k,n);if(!op||o.length<op.length){m=n;op=o;if(!o.length)break;}}
  if(!m){sols++;return;}
  nodos++;
  let vacio=false;op=op.filter(c=>{if(col.includes(c))return true;if(vacio)return false;vacio=true;return true;});
  if(op.length>1)ramas++;
  for(const c of op){col[m]=c;baja();col[m]=-1;}
 })();
 return {sols,ramas,nodos};
}
let semilla=12345;const az=n=>{semilla=(semilla*1103515245+12345)%2147483648;return Math.floor(semilla/2147483648*n);};
function buscar(k,N,fijas,quiero,ramasMin,ramasMax,intentos){
 let mejor=null;
 for(let t=0;t<intentos;t++){
  const col=new Array(N+1).fill(-1),puestas=[];
  while(puestas.length<fijas){
   const n=1+az(N);if(col[n]>=0)continue;
   const o=opciones(col,k,n);if(!o.length)break;
   const c=o[az(o.length)];col[n]=c;puestas.push([n,c]);
  }
  if(puestas.length<fijas)continue;
  // a simple vista todo tiene sitio, y al menos dos sitios para casi todas
  let libres=0,justas=0;for(let n=1;n<=N;n++)if(col[n]<0){const o=opciones(col,k,n).length;if(!o){libres=-1;break;}if(o===1)justas++;}
  if(libres<0||justas>1)continue;
  const r=explorar(col,k,N);
  if(r.sols!==quiero||r.ramas<ramasMin||r.ramas>ramasMax)continue;
  const nota=r.ramas*100+r.nodos;
  if(!mejor||nota<mejor.nota)mejor={nota,k,N,fijas:puestas.sort((a,b)=>a[0]-b[0]),...r};
 }
 return mejor;
}
if(require.main===module){
 for(const [nombre,...a] of [["Alquimista",3,12,3,0,3,8,40000],["Oráculo",3,12,2,1,3,8,40000],["Dragón",4,26,7,0,5,14,40000],["Titán",4,30,9,1,4,14,40000]]){
  const r=buscar(...a);console.log(nombre,r?JSON.stringify({k:r.k,N:r.N,fijas:r.fijas,sols:r.sols,ramas:r.ramas,nodos:r.nodos}):"nada");
 }
}
module.exports={explorar};
