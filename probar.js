// Comprueba la regla y el buscador contra una enumeración independiente.
const {choque,opciones,resolver}=require("./logica.js");
const assert=require("assert");
const valido=(col,k,N)=>{for(let c=0;c<k;c++){const s=new Set();for(let n=1;n<=N;n++)if(col[n]===c)s.add(n);for(const a of s)for(const b of s)if(s.has(a+b))return false;}for(let n=1;n<=N;n++)if(!(col[n]>=0&&col[n]<k))return false;return true;};
// choque() frente a la definición, con repartos al azar
for(let r=0;r<4000;r++){
 const N=14,col=new Array(N+1).fill(-1);
 for(let n=1;n<=N;n++){const o=opciones(col,3,n);if(o.length&&Math.random()<.8)col[n]=o[Math.random()*o.length|0];}
 for(let n=1;n<=N;n++)if(col[n]<0)for(let c=0;c<3;c++){
  const s=new Set([n]);for(let m=1;m<=N;m++)if(col[m]===c)s.add(m);
  let mal=false;for(const a of s)for(const b of s)if(s.has(a+b))mal=true;
  const ch=choque(col,c,n);assert.strictEqual(!!ch,mal);
  if(ch){assert.strictEqual(ch[0]+ch[1],ch[2]);ch.forEach(v=>assert(s.has(v)));}
 }
}
console.log("regla: bien");
for(const [k,N,hay] of [[2,4,true],[2,5,false],[3,9,true],[3,13,true],[3,14,false],[4,30,true],[4,44,true]]){
 const t=Date.now(),s=resolver(new Array(161).fill(-1),k,N);
 console.log(k,N,s===undefined?"agotado":s?"hay":"imposible",(Date.now()-t)+" ms");
 assert.strictEqual(!!s,hay);if(s)assert(valido(s,k,N));
}
// pista desde posiciones a medias al azar (lo peor para el buscador)
for(const [k,N] of [[3,13],[4,30],[4,44]]){
 let max=0,agot=0;
 for(let r=0;r<200;r++){
  const col=new Array(161).fill(-1);
  for(let i=0;i<N/3;i++){const n=1+(Math.random()*N|0);if(col[n]<0){const o=opciones(col.slice(0,N+1),k,n);if(o.length)col[n]=o[Math.random()*o.length|0];}}
  const t=Date.now(),s=resolver(col,k,N);max=Math.max(max,Date.now()-t);
  if(s===undefined)agot++;else if(s){assert(valido(s,k,N));for(let n=1;n<=N;n++)if(col[n]>=0)assert.strictEqual(s[n],col[n]);}
 }
 console.log("pistas",k,N,"peor",max,"ms · sin respuesta",agot);
}
