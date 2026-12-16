const el=id=>document.getElementById(id), fmt=x=>x.toFixed(2).replace('.',',');
const pred=(p,h)=>100+20*p**h;
el('datos').innerHTML='<table aria-label="Pronósticos en miles de dólares"><thead id="thead"></thead><tbody id="rows"></tbody></table>';
function draw(){
 const p=+el('phi').value, W=Math.max(240,el('plot').clientWidth);
 el('value').textContent=fmt(p);
 const compare=el("mirror").checked;
 const x=i=>34+(W-47)*i/12, y=v=>128-2.65*(v-100),
 band=h=>9.8*Math.sqrt((1-p**(2*h))/(1-p*p)),
 seq=Array.from({length:13},(_,i)=>i),
 line=k=>seq.map(i=>[x(i),y(pred(p,i)+k*band(i))].join(','));
 el('plot').setAttribute('viewBox','0 0 '+W+' 284');
 el('plot').innerHTML=[60,80,100,120,140].map(v=>'<text x="1" y="'+(y(v)+4)+'" font-size="12">'+v+'</text><path d="M32 '+y(v)+'H'+(W-7)+'" stroke="#b8cccb"/>').join('')+
 '<polygon points="'+line(1).concat(line(-1).reverse()).join(' ')+'" fill="#89cfc6" opacity=".52"/><path d="M34 128H'+(W-7)+'" stroke="#355461" stroke-dasharray="5 3"/><polyline fill="none" stroke="#006359" stroke-width="2.5" points="'+line(0).join(' ')+'"/>'+
 (compare?'<polyline fill="none" stroke="#ae491c" stroke-width="2.4" stroke-dasharray="6 4" points="'+seq.map(h=>x(h)+','+y(pred(-p,h))).join(' ')+'"/>':'')+
 seq.map(i=>'<circle cx="'+x(i)+'" cy="'+y(pred(p,i))+'" r="3" fill="#064e4a"><title>Mes '+i+' · '+fmt(pred(p,i))+'</title></circle>'+(i%2?'':'<text x="'+x(i)+'" y="256" text-anchor="middle" font-size="12">'+i+'</text>')).join('')+'<text x="50%" y="279" text-anchor="middle" font-size="13">Meses desde hoy</text>';
 el('actual').textContent='—  φ = '+fmt(p);
 el('opuesto').textContent=compare?'– –  φ = '+fmt(-p):'';
 el('plot').setAttribute('aria-label','Pronósticos para φ = '+fmt(p)+(compare?' y '+fmt(-p):'')+'. Los datos aparecen en la tabla siguiente.');
 el('result').textContent='La banda indica el intervalo puntual del 95 %. '+(compare?'Ambas trayectorias tienen intervalos de igual amplitud. La banda corresponde a la línea continua. ':'')+'Para φ = '+fmt(p)+', el primer pronóstico es '+fmt(pred(p,1))+' y el del mes 6 es '+fmt(pred(p,6))+' mil dólares, con un intervalo de '+fmt(pred(p,6)-band(6))+' a '+fmt(pred(p,6)+band(6))+'.';
 el('thead').innerHTML='<tr><th>Mes</th><th>φ = '+fmt(p)+'</th>'+(compare?'<th>φ = '+fmt(-p)+'</th>':'')+'<th>Intervalo del 95 %<br>φ = '+fmt(p)+'</th></tr>';
 el('rows').innerHTML=seq.slice(1).map(h=>'<tr><th scope="row">'+h+'</th><td>'+fmt(pred(p,h))+'</td>'+(compare?'<td>'+fmt(pred(-p,h))+'</td>':'')+'<td>'+fmt(pred(p,h)-band(h))+' – '+fmt(pred(p,h)+band(h))+'</td></tr>').join('');
}
el('mirror').onchange=draw;
el('phi').oninput=()=>{draw();el('rr').textContent=el('pyr').textContent=''};window.addEventListener('resize',draw);draw();
let R,P;
async function engine(id){
 if(id==='r'){
 const {WebR,ChannelType}=await import('https://webr.r-wasm.org/v0.4.2/webr.mjs');
 const r=new WebR({baseUrl:'https://webr.r-wasm.org/v0.4.2/',channelType:ChannelType.PostMessage});await r.init();return r
 }
 const root='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
 await new Promise((ok,fail)=>{let s=document.createElement('script');s.src=root+'pyodide.js';s.onload=ok;s.onerror=fail;document.head.append(s)});
 return loadPyodide({indexURL:root})
}
for(const id of ['r','py'])el(id).onclick=async()=>{
 const out=el(id+'r');el(id).disabled=true;out.textContent='Preparando el cálculo…';
 try{
 const m=id==='r'?await(R??=engine(id)):await(P??=engine(id));
 const p=+el('phi').value;
 const a=id==='r'?(await m.evalRString('paste(100 + 20 * ('+p+')^(1:12), collapse=",")')).split(',').map(Number):JSON.parse(m.runPython('import json\njson.dumps([100+20*('+p+')**h for h in range(1,13)])'));
 out.textContent='φ = '+fmt(p)+' · Meses 1 a 12 · '+Array.from(a,fmt).join(' / ');
 }catch(e){console.error(e);if(id==='r')R=null;else P=null;out.textContent='No se pudo cargar el motor. Verifica la conexión o utiliza el código del PDF.'}
 finally{el(id).disabled=false}
};
