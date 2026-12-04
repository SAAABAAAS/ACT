/* ===== núcleo (sin cambios de lógica) ===== */
/* ---------- utilidades ---------- */
const $=(s,r=document)=>r.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const gid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const hoy=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
const isD=s=>/^\d{4}-\d{2}-\d{2}$/.test(String(s||''));
const fd=iso=>{if(!isD(iso))return '—';return new Date(iso+'T12:00:00').toLocaleDateString('es-EC',{day:'numeric',month:'short',year:'numeric'})};
const fdt=iso=>{const d=new Date(iso);return isNaN(d)?'—':d.toLocaleString('es-EC',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'})};
const addM=(iso,m)=>{const d=new Date(iso+'T12:00:00');d.setMonth(d.getMonth()+m);return d.toISOString().slice(0,10)};
const dias=(a,b)=>Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/864e5);
const N=(v,d=0)=>{const n=Number(v);return Number.isFinite(n)?n:d};
const nf=(n,d=1)=>N(n).toLocaleString('es-EC',{maximumFractionDigits:d});
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').trim();
const ini=n=>String(n||'?').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const arr=v=>Array.isArray(v)?v.map(String):[];
const cap=s=>String(s||'').charAt(0).toUpperCase()+String(s||'').slice(1);
const cell=s=>String(s??'').replace(/\|/g,'/').replace(/\s*\n\s*/g,' ');
const okSrc=s=>typeof s==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s);
const LS={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}};
const WARN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 22.5 21h-21z" fill="#ffc61a" stroke="#5e4400" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 9v5.5" stroke="#1c1500" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17.6" r="1.3" fill="#1c1500"/></svg>';


function responsable(n,r){
 if(n<=9)return r==='alto'?['Técnico de SST','16 h de gestión al mes']:['Monitor de SST','8 h de gestión al mes'];
 if(n<=49)return r==='bajo'?['Monitor de SST','16 h de gestión al mes']:['Técnico de SST',(r==='medio'?32:48)+' h de gestión al mes'];
 if(n<=99)return ['Técnico de SST',({bajo:32,medio:48,alto:64}[r]||48)+' h de gestión al mes'];
 if(n<=199)return ['Técnico de SST de planta','8 h diarias'];
 return ['Técnico de SST de planta','8 h diarias, más 1 técnico adicional por cada '+(r==='alto'?100:200)+' trabajadores'];
}
const paritario=n=>n>=50?'Comité de SST (50 o más trabajadores por centro de trabajo)':'Delegado de SST';
const RTIPOS=['Mecánico','Físico','Químico','Biológico','Ergonómico','Psicosocial','Accidentes mayores'];
const PROB={B:'Baja',M:'Media',A:'Alta'},CONS={LD:'Ligeramente dañino',D:'Dañino',ED:'Extremadamente dañino'};
const NIV={B:{LD:0,D:1,ED:2},M:{LD:1,D:2,ED:3},A:{LD:2,D:3,ED:4}};
const NIVELES=[
 {n:'Trivial',c:'#2e7d32',t:'#fff',a:'No requiere acción específica.'},
 {n:'Tolerable',c:'#7cb342',t:'#0f1f06',a:'Mantener los controles y comprobarlos periódicamente.'},
 {n:'Moderado',c:'#f2b705',t:'#231a00',a:'Reducir el riesgo en un plazo definido.'},
 {n:'Importante',c:'#e8710a',t:'#fff',a:'No iniciar el trabajo hasta reducir el riesgo; si ya se realiza, corregir con prioridad.'},
 {n:'Intolerable',c:'#c4122f',t:'#fff',a:'No iniciar ni continuar el trabajo hasta reducir el riesgo.'}];
const lvl=i=>`<span class="lvl" style="background:${NIVELES[i].c};color:${NIVELES[i].t}">${NIVELES[i].n}</span>`;
const ET={extintor:['Extintor','E'],salida:['Salida de emergencia','S'],botiquin:['Botiquín','B'],punto:['Punto de encuentro','PE'],alarma:['Pulsador o alarma','A'],lampara:['Luz de emergencia','L'],tablero:['Tablero eléctrico','TE'],maquina:['Máquina o equipo','M'],puesto:['Puesto de trabajo','P'],rampa:['Rampa o acceso accesible','R'],bano:['Baño accesible','BA']};
const ZC=['#9cc3ea','#f5cf6b','#9fd7ad','#eea6b0','#c3b4ea','#93d2d8','#e8c39a','#b9cf8a'];
const DIMS=[['movilidad','Caminar y subir escaleras'],['pie','Estar de pie mucho tiempo'],['cargas','Levantar o cargar peso'],['fina','Usar las manos con precisión'],['vision','Leer textos pequeños o pantallas'],['audicion','Escuchar alarmas y conversaciones'],['oral','Hablar con otras personas'],['lectura','Leer, escribir y hacer cálculos'],['publico','Atender al público'],['presion','Trabajar con prisa o en varias tareas']];
const CAPO=[['ok','Sin problema'],['apoyo','Con apoyo'],['no','Mejor no']];
const DEMO_=[['no','No'],['ocasional','A veces'],['frecuente','Mucho']];
const AJ=['Accesibilidad física (rampa o ascensor)','Baño accesible','Lector de pantalla o magnificador','Intérprete de Lengua de Señas Ecuatoriana','Alarmas con señal luminosa','Instrucciones escritas o con pictogramas','Empleo con apoyo (acompañamiento)','Horario flexible','Teletrabajo','Mobiliario ergonómico adaptado','Pausas activas adicionales'];
const TIPOS=['Física','Auditiva','Visual','Intelectual','Psicosocial','Del lenguaje','Múltiple'];
const MODS=['Presencial','Híbrido','Remoto'];
const EPOST=[['nueva','Nueva'],['revision','Revisando'],['entrevista','Entrevista'],['contratado','Contratada'],['descartado','No seleccionada']];
const EVR=[['recibida','Recibida'],['cotizada','Cotizada'],['agendada','Agendada'],['realizada','Realizada']];
const VR=[
 {id:'extintores',t:'Uso y manejo de extintores',min:45,d:'Conatos de incendio simulados: elegir el extintor adecuado y aplicar la técnica de descarga sin riesgo real.',acc:'Modo sentado disponible'},
 {id:'evacuacion',t:'Evacuación en tus propias instalaciones',min:60,d:'Recorrido construido con la estructura virtual de tu empresa: rutas, salidas, punto de encuentro y apoyo a compañeros con discapacidad.',acc:'Incluye la ruta accesible'},
 {id:'altura',t:'Trabajo en altura',min:60,d:'Inspección de arnés y anclajes, línea de vida y conducta ante una caída en un andamio virtual.',acc:'Requiere cuestionario de aptitud previo'},
 {id:'peligros',t:'Cacería de peligros',min:45,d:'Identificar actos y condiciones inseguras en una planta virtual y proponer controles.',acc:'Subtítulos y modo sentado'},
 {id:'cargas',t:'Ergonomía y manejo manual de cargas',min:40,d:'Postura, técnica de levantamiento y pausas activas con retroalimentación inmediata.',acc:'Adaptable a usuarios de silla de ruedas'},
 {id:'electrico',t:'Riesgo eléctrico y bloqueo/etiquetado',min:50,d:'Secuencia de bloqueo y etiquetado de energías peligrosas en un tablero virtual.',acc:'Subtítulos'},
 {id:'auxilios',t:'Primeros auxilios básicos',min:60,d:'Valoración inicial, posición lateral de seguridad y RCP guiada en escenarios simulados.',acc:'Instrucciones con pictogramas'},
 {id:'inclusion',t:'Sensibilización en inclusión y discapacidad',min:45,d:'Experiencias inmersivas sobre barreras, ajustes razonables y trato adecuado, para equipos y jefaturas.',acc:'Subtítulos y modo sentado'}];
const ICO={
 extintores:'<path d="M20 13h7v4h-7zM18 18h11a2 2 0 0 1 2 2v19a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3V20a2 2 0 0 1 2-2z"/><path d="M27 15l8-4v6" fill="none"/>',
 evacuacion:'<path d="M9 7h15v34H9z" fill="none"/><path d="M27 24h13m-5-5 5 5-5 5" fill="none"/>',
 altura:'<path d="M15 6v36M33 6v36M15 13h18M15 21h18M15 29h18M15 37h18" fill="none"/>',
 peligros:'<circle cx="21" cy="21" r="12" fill="none"/><path d="M30 30l10 10" fill="none"/><path d="M21 14.5l5.5 10h-11z" stroke-width="2"/>',
 cargas:'<path d="M9 22h30v18H9z" fill="none"/><path d="M24 4v13m-6-6 6-6 6 6" fill="none"/>',
 electrico:'<path d="M27 4 12 27h10l-3 17 17-25H26z"/>',
 auxilios:'<path d="M19 8h10v11h11v10H29v11H19V29H8V19h11z" fill="none"/>',
 inclusion:'<circle cx="23" cy="8" r="3.5"/><path d="M22 15v12h10l4 9" fill="none"/><path d="M16.5 21a10.5 10.5 0 1 0 13 13.5" fill="none"/>'};
const icon=id=>`<svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${ICO[id]||''}</svg>`;
const TI={sel:'<path d="M5 3l12 8-5 1.5L15 19l-2.5 1.2-3-6.3L5 18z" fill="currentColor"/>',zona:'<rect x="3" y="5" width="18" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 2"/>',elem:'<path d="M12 3v18M3 12h18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',medir:'<path d="M3 16 16 3l5 5L8 21zM7 12l2 2M10 9l2 2M13 6l2 2" fill="none" stroke="currentColor" stroke-width="1.8"/>',walk:'<circle cx="12" cy="4.5" r="2.3" fill="currentColor"/><path d="M12 8v6l-3 7M12 14l3 7M8 11l4-3 4 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'};
const ti=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${TI[k]}</svg>`;
const sym=(t,s=22)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><use href="#s-${t}"/></svg>`;


const COLS=['tareas','empresas','obligaciones','riesgos','documentos','planos','versiones','candidatos','vacantes','postulaciones','solicitudes','config'];
const S={d:Object.fromEntries([...COLS,'fotos'].map(c=>[c,{}])),mode:'cargando',db:null,user:null,uid:'yo',canWrite:true,loaded:0,slow:false,
 role:null,ws:false,eid:null,view:'inicio',editing:false,pending:false,confirm:null,allTasks:false,
 gen:{tpl:null,ob:null,md:'',doc:null,edit:false,busy:false,vals:null,ctrl:null},
 plan:null,planEid:null,dirty:false,tool:'sel',sel:null,measure:[],avatar:null,v3d:false,rot:0,cmp:null,drag:null,drawR:null,isoT:null,showAl:false,pulse:null,
 vac:null,q:'',wiz:null,fs:0,picked:false,onb:null};
let sample=null,downloads=null;
const L=c=>Object.entries(S.d[c]||{}).map(([id,v])=>({...v,id}));
const emp=()=>S.d.empresas[S.eid]?{...S.d.empresas[S.eid],id:S.eid}:null;
const empName=id=>S.d.empresas[id]?.nombre||'Empresa';
const myId=()=>S.mode==='db'?S.uid:'yo';
function seed(){try{return JSON.parse($('#demo').textContent)}catch{return {}}}
function saveLocal(){if(S.mode!=='local')return;if(!LS.set('act-local-v1',S.d)&&!saveLocal.w){saveLocal.w=1;toast('Este navegador no tiene espacio para guardar todo (por ejemplo, fotos grandes).')}}
const saveUI=()=>LS.set('act-ui2',{role:S.role,eid:S.eid,fs:S.fs,ws:S.ws,picked:S.picked});
const wq={};
function werr(err){const c=err&&err.code;if(c==='invalid_argument'){S.canWrite=false;toast('No tienes permiso para guardar cambios. Pide acceso de Colaborador a quien comparte la plataforma.')}else if(c==='quota_exceeded')toast('Se llenó el espacio de datos: elimina fotos o documentos antiguos.');else toast('No se pudo guardar. Intenta de nuevo.');}
function put(col,id,obj){
 S.d[col]={...S.d[col],[id]:obj};
 if(S.db){const k=col+'/'+id;wq[k]=(wq[k]||Promise.resolve()).then(()=>S.db.collection(col).doc(id).set(obj)).catch(werr);scheduleRender();return wq[k]}
 saveLocal();scheduleRender();return Promise.resolve();
}
function del(col,id){
 const c={...S.d[col]};delete c[id];S.d[col]=c;
 if(S.db){const k=col+'/'+id;wq[k]=(wq[k]||Promise.resolve()).then(()=>S.db.collection(col).doc(id).delete()).catch(werr);scheduleRender();return wq[k]}
 saveLocal();scheduleRender();return Promise.resolve();
}
let rq=0;
function scheduleRender(){if(S.editing){S.pending=true;return}cancelAnimationFrame(rq);rq=requestAnimationFrame(render)}
function subscribe(){
 const t=setTimeout(()=>{if(S.loaded<COLS.length){S.slow=true;render()}},10000);
 for(const c of COLS){let first=true;
  S.db.collection(c).onSnapshot(snap=>{const m={};for(const d of snap.docs)m[d.id]=d.data();S.d[c]=m;
   if(first&&!snap.metadata.fromCache){first=false;S.loaded++;if(S.loaded>=COLS.length){clearTimeout(t);S.slow=false}}scheduleRender()},
   err=>{console.warn(c,err);if(first){first=false;S.loaded++}scheduleRender()});
 }
 subFotos();
}
let unF=null;
function subFotos(){if(!S.db)return;if(unF){unF();unF=null}S.d.fotos={};if(!S.eid)return;
 unF=S.db.collection('fotos').where('eid','==',S.eid).onSnapshot(s=>{const m={};for(const d of s.docs)m[d.id]=d.data();S.d.fotos=m;scheduleRender()},e=>console.warn('fotos',e));}
function ensureEid(){if(S.role==='candidato'||(S.role==='empresa'&&!S.picked))return;const d=S.d.empresas;if(!S.eid||!d[S.eid]){const sc=id=>riesgos(id).length+planOf(id).elementos.length;const ids=Object.keys(d).sort((a,b)=>sc(b)-sc(a)||String(d[a].nombre).localeCompare(String(d[b].nombre)));const nid=ids[0]||null;if(nid!==S.eid){S.eid=nid;subFotos()}}}


/* ---------- cálculos ---------- */
function obligs(e){const n=N(e.trabajadores),st=S.d.obligaciones[e.id]?.items||{};
 return (n<=10?OB_S:OB_L).map(o=>{const s=st[o.k]||{};const estado=['pendiente','proceso','registrado','noaplica'].includes(s.estado)?s.estado:'pendiente';const fecha=isD(s.fecha)?s.fecha:'';
  let sit='pend',venc='',d=null;
  if(estado==='noaplica')sit='na';else if(estado==='proceso')sit='proc';
  else if(estado==='registrado'){if(o.m&&fecha){venc=addM(fecha,o.m);d=dias(hoy(),venc);sit=d<0?'venc':d<=60?'pv':'ok'}else sit=o.m?'pend':'ok'}
  return {...o,estado,fecha,venc,d,sit}})}
function obStats(e){const l=obligs(e).filter(o=>o.sit!=='na');return {l,ok:l.filter(o=>o.sit==='ok'||o.sit==='pv').length,total:l.length,pv:l.filter(o=>o.sit==='pv'),venc:l.filter(o=>o.sit==='venc'),pend:l.filter(o=>o.sit==='pend'||o.sit==='proc')}}
function riesgos(eid){return (Array.isArray(S.d.riesgos[eid]?.filas)?S.d.riesgos[eid].filas:[]).filter(r=>r&&r.id).map(r=>({...r,p:PROB[r.p]?r.p:'M',c:CONS[r.c]?r.c:'D',tipo:RTIPOS.includes(r.tipo)?r.tipo:'Mecánico',plazo:isD(r.plazo)?r.plazo:''}))}
const nivel=r=>NIV[r.p]?.[r.c]??0;
function cuota(e){const n=N(e.trabajadores),pcd=N(e.pcd),sus=N(e.sustitutos);if(n<25)return {aplica:false,n,pcd,sus};
 const exact=n*0.04,req=Math.ceil(exact-1e-9),susMax=Math.floor(req*0.25),cuenta=pcd+Math.min(sus,susMax);return {aplica:true,n,pcd,sus,exact,req,susMax,cuenta,gap:Math.max(0,req-cuenta)}}
function blankPlan(){return {ancho:30,alto:20,zonas:[],elementos:[],umbral:{extintor:10,salida:20}}}
function cleanPlan(p){const q=blankPlan();if(!p||typeof p!=='object')return q;
 q.ancho=Math.min(300,Math.max(5,N(p.ancho,30)));q.alto=Math.min(300,Math.max(5,N(p.alto,20)));
 q.zonas=(Array.isArray(p.zonas)?p.zonas:[]).filter(z=>z&&z.id).map(z=>({id:String(z.id),n:String(z.n||'Zona'),x:N(z.x),y:N(z.y),w:Math.max(.5,N(z.w,4)),h:Math.max(.5,N(z.h,4))}));
 q.elementos=(Array.isArray(p.elementos)?p.elementos:[]).filter(e=>e&&e.id&&ET[e.t]).map(e=>({id:String(e.id),t:e.t,n:String(e.n||''),x:N(e.x),y:N(e.y)}));
 q.umbral={extintor:Math.max(1,N(p.umbral?.extintor,10)),salida:Math.max(1,N(p.umbral?.salida,20))};return q}
const planOf=eid=>cleanPlan(S.d.planos[eid]);
function curPlan(){if(S.planEid!==S.eid||!S.dirty||!S.plan){S.plan=planOf(S.eid);S.planEid=S.eid;S.dirty=false}return S.plan}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function nearest(pt,list){let best=null;for(const e of list){const d=dist(pt,e);if(!best||d<best.d)best={...e,d}}return best}
function zoneAt(p,pt){return p.zonas.find(z=>pt.x>=z.x&&pt.x<=z.x+z.w&&pt.y>=z.y&&pt.y<=z.y+z.h)}
function checks(p){const ex=p.elementos.filter(e=>e.t==='extintor'),sa=p.elementos.filter(e=>e.t==='salida');
 const pts=[...p.elementos.filter(e=>e.t==='puesto').map(e=>({n:'Puesto '+e.n,x:e.x,y:e.y,id:e.id})),...p.zonas.map(z=>({n:'Centro de '+z.n,x:z.x+z.w/2,y:z.y+z.h/2,id:z.id}))];
 return pts.map(pt=>{const ne=nearest(pt,ex),ns=nearest(pt,sa);const ae=!ne||ne.d>p.umbral.extintor,as=!ns||ns.d>p.umbral.salida;return {...pt,ne,ns,ae,as,alert:ae||as}})}
function match(c,v){let num=0,den=0,ok=0,aj=0;const bar=[],rows=[];
 for(const [k,l] of DIMS){const d=v.demandas?.[k]||'no';const cp=c.capacidades?.[k]||'ok';const ad=arr(v.adapta).includes(k);let r='—';
  if(d!=='no'){const w=d==='frecuente'?2:1;let p;
   if(cp==='ok'){p=1;ok++;r='ok'}else if(cp==='apoyo'){p=ad?1:(w===2?.4:.75);aj++;r=ad?'ajuste':'conversar'}else{if(ad){p=w===2?.3:.6;aj++;r='ajuste'}else{p=0;bar.push(l);r='barrera'}}
   num+=p*w;den+=w}
  rows.push({k,l,d,cp,ad,r})}
 const fun=den?num/den:1,cm=arr(c.modalidad),vm=arr(v.modalidad);
 const mod=cm.some(m=>vm.includes(m))?1:0,ubi=(vm.includes('Remoto')&&cm.includes('Remoto'))||norm(c.ciudad)===norm(v.ciudad)?1:0;
 const need=arr(c.ajustes),cub=need.filter(a=>arr(v.accesibilidad).includes(a));
 const af=afin(c,v);let score=Math.round((fun*.5+af*.3+mod*.1+ubi*.05+(need.length?cub.length/need.length:1)*.05)*100);if(bar.length)score=Math.min(score,59);if(af<.2)score=Math.min(score,55);
 return {score,ok,aj,bar,need,cub,rows,af}}
const scCol=s=>s>=80?'var(--grn)':s>=60?'#e0a800':'var(--red)';
const scLbl=(s,m)=>m&&m.af<.2?'Puesto de otra área':s>=80?'Encaja muy bien':s>=60?'Encaja con algunos ajustes':'Encaja poco';
const STOPW=new Set('de la el los las y o a en con para por del al un una sus su que se como mas sin otra otro'.split(' '));
const stems=s=>new Set(norm(s).replace(/[^a-z0-9 ]+/g,' ').split(/\s+/).filter(w=>w.length>2&&!STOPW.has(w)).map(w=>w.slice(0,5)));
function afin(c,v){const ct=stems([c.titular,arr(c.habilidades).join(' '),c.experiencia].join(' ')),tt=stems(v.titulo),vt=stems([v.titulo,v.descripcion].join(' '));if(!vt.size)return .5;let th=0,hit=0;for(const w of tt)if(ct.has(w))th++;for(const w of vt)if(ct.has(w))hit++;return Math.min(1,(tt.size?th/tt.size:0)*.7+Math.min(1,hit/3)*.5)}
function revealed(c){if(c.visibilidad!=='anonimo'||S.role==='act')return true;return L('postulaciones').some(p=>p.cand===c.id&&p.eid===S.eid&&p.revelado)}
const candName=c=>revealed(c)?String(c.nombre||'Sin nombre'):'Perfil reservado';
const visor=()=>Math.max(1,N(S.d.config.act?.visores,4));
function vrEst(mods,part){const v=visor();const r=Math.ceil(Math.max(1,part)/v);let min=0;for(const id of mods){const m=VR.find(x=>x.id===id);if(m)min+=r*(m.min+10)}return {v,r,min,txt:min?`${Math.floor(min/60)} h ${min%60} min`:'—'}}


const head=(e,t)=>[`# ${t}`,`**Empresa:** ${e.nombre}`,`**Actividad económica:** ${e.actividad||'[COMPLETAR]'}`,`**Ciudad:** ${e.ciudad||'[COMPLETAR]'} · **Trabajadores:** ${N(e.trabajadores)} · **Nivel de riesgo:** ${e.riesgo}`,...(e.ruc?[`**RUC:** ${e.ruc}`]:[]),''];
const firma=(e,v,cargo)=>['',`${e.ciudad||'[Ciudad]'}, ${fd(v.fecha||hoy())}`,'','______________________________',v.rep||v.resp||v.jefe||'[Nombre y firma]',cargo||'Representante legal'];
function tablaR(eid){const r=riesgos(eid).sort((a,b)=>nivel(b)-nivel(a));if(!r.length)return['Sin riesgos registrados todavía en la matriz. [COMPLETAR]'];
 return['| Área | Actividad | Peligro | Factor | Nivel | Medida de control | Responsable | Plazo |','|---|---|---|---|---|---|---|---|',...r.map(x=>`| ${cell(x.area)} | ${cell(x.actividad)} | ${cell(x.peligro)} | ${x.tipo} | ${NIVELES[nivel(x)].n} | ${cell(x.control)||'[COMPLETAR]'} | ${cell(x.resp)} | ${x.plazo?fd(x.plazo):''} |`)]}
function recursos(p){const c=t=>p.elementos.filter(e=>e.t===t).length;return['| Recurso | Cantidad |','|---|---|',...['extintor','salida','botiquin','alarma','lampara','punto','rampa','bano'].map(t=>`| ${ET[t][0]} | ${c(t)} |`)]}
const programa=(e,v,t,obj,acts)=>[...head(e,t),'## 1. Objetivo',obj,'## 2. Alcance',`Aplica a todas las personas trabajadoras de ${e.nombre}, en todos sus centros de trabajo.`,'## 3. Responsables',`- Coordinación del programa: ${v.resp||'[COMPLETAR]'}`,'- Organismo paritario de SST: participa en la planificación y el seguimiento.','- Servicio médico de empresa: [COMPLETAR]','## 4. Actividades','| Actividad | Frecuencia | Responsable | Indicador |','|---|---|---|---|',...acts.map(a=>`| ${a.join(' | ')} |`),'## 5. Confidencialidad','La información de salud se trata como dato sensible: con consentimiento explícito, finalidad definida y acceso restringido, conforme a la Ley Orgánica de Protección de Datos Personales.','## 6. Evaluación y mejora','El programa se revisa al menos una vez al año y sus resultados se informan a la dirección.',...firma(e,v,'Responsable del programa')];
const F=(n,l,t='text',x={})=>({n,l,t,...x});
const TPL=[
 {id:'politica',t:'Política de SST',d:'Compromisos de la dirección, lista para firmar y socializar.',f:[F('rep','Representante legal'),F('fecha','Fecha','date',{def:()=>hoy()}),F('extra','Compromisos adicionales (uno por línea)','textarea')],
  g:(e,v)=>[...head(e,'Política de Seguridad y Salud en el Trabajo'),`${e.nombre}, dedicada a ${e.actividad||'[COMPLETAR actividad]'}, se compromete a:`,'- Cumplir la normativa nacional vigente en seguridad y salud en el trabajo y los demás compromisos que suscriba la organización.','- Identificar los peligros, evaluar los riesgos y aplicar controles para prevenir lesiones, enfermedades profesionales y daños materiales.','- Asignar los recursos humanos, técnicos y económicos necesarios para la gestión de la SST.','- Garantizar la consulta y participación de las personas trabajadoras y de su organismo paritario.','- Promover un entorno de trabajo inclusivo, con ajustes razonables para las personas con discapacidad.','- Informar, formar y capacitar a todo el personal en prevención de riesgos laborales.','- Mejorar de forma continua el desempeño en SST.',...String(v.extra||'').split('\n').map(s=>s.trim()).filter(Boolean).map(s=>'- '+s),'','Esta política se difunde a todo el personal, está disponible para las partes interesadas y se revisa al menos una vez al año.',...firma(e,v)]},
 {id:'plan',t:'Plan de prevención de riesgos laborales',d:'Para empleadores de 1 a 10 trabajadores. Usa la matriz y la estructura virtual.',ap:'le10',f:[F('resp','Responsable de SST (monitor o técnico)'),F('medico','Profesional médico (opcional)'),F('fecha','Fecha','date',{def:()=>hoy()})],
  g:(e,v)=>{const p=planOf(e.id),r=responsable(N(e.trabajadores),e.riesgo),rk=riesgos(e.id).sort((a,b)=>nivel(b)-nivel(a));return [...head(e,'Plan de prevención de riesgos laborales'),'## 1. Objetivo',`Prevenir accidentes de trabajo y enfermedades profesionales en ${e.nombre} mediante la identificación de peligros, la evaluación de riesgos y la aplicación de medidas de control.`,'## 2. Responsables',`- Responsable de SST: ${v.resp||'[COMPLETAR]'} (${r[0]}, ${r[1]}).`,`- Organismo paritario: ${paritario(N(e.trabajadores))}.`,`- Profesional médico: ${v.medico||'[COMPLETAR]'}.`,'## 3. Identificación y evaluación de riesgos',...tablaR(e.id),'## 4. Medidas de prevención y control',...(rk.length?rk.map(x=>`- **${x.peligro}** (${x.area}): ${x.control||'[COMPLETAR medida]'}`):['- [COMPLETAR]']),'## 5. Respuesta ante emergencias',...recursos(p),'','Rutas de evacuación y punto de encuentro según la estructura virtual de la empresa.','## 6. Capacitación','- Inducción en SST para todo personal nuevo.','- Uso y manejo de extintores, evacuación y primeros auxilios.','## 7. Vigilancia de la salud','Evaluaciones médicas preocupacionales, periódicas y de retiro, según los riesgos del puesto. [VERIFICAR con el profesional médico]','## 8. Seguimiento','Revisión anual del plan, y cada vez que cambien los procesos, las instalaciones o se produzca un accidente.',...firma(e,v,'Responsable de SST')]}},
 {id:'reglamento',t:'Reglamento de higiene y seguridad',d:'Estructura para empleadores con más de 10 trabajadores, con los riesgos de tu matriz.',ap:'gt10',f:[F('rep','Representante legal'),F('fecha','Fecha','date',{def:()=>hoy()})],
  g:(e,v)=>{const rk=riesgos(e.id);const by=RTIPOS.filter(t=>rk.some(r=>r.tipo===t));return [...head(e,'Reglamento de Higiene y Seguridad'),'Estructura orientativa: ajústala a la plantilla “Estructura RHS” vigente que publica el Ministerio del Trabajo.','## Objetivos del reglamento','- Prevenir los riesgos laborales en todas las actividades de la empresa. [COMPLETAR]','## Capítulo I. Disposiciones reglamentarias','### 1. Obligaciones generales del empleador','[COMPLETAR]','### 2. Obligaciones y derechos de los trabajadores','[COMPLETAR]','### 3. Prohibiciones del empleador y de los trabajadores','[COMPLETAR]','### 4. Incumplimientos y sanciones','[COMPLETAR]','## Capítulo II. Gestión de la seguridad y salud en el trabajo',`- Organismo paritario: ${paritario(N(e.trabajadores))}.`,`- Responsable de SST: ${responsable(N(e.trabajadores),e.riesgo).join(', ')}.`,'- Servicio médico de empresa: [COMPLETAR]','## Capítulo III. Prevención de riesgos',...(by.length?by.flatMap(t=>[`### Riesgos de factor ${t.toLowerCase()}`,...rk.filter(r=>r.tipo===t).map(r=>`- ${r.peligro} (${r.area}): ${r.control||'[COMPLETAR medida]'}`)]):['[COMPLETAR desde la matriz de riesgos]']),'### Personas en situación de vulnerabilidad','Personas con discapacidad, mujeres embarazadas o en periodo de lactancia: evaluación específica del puesto y ajustes razonables.','## Capítulo IV. Prevención de amenazas naturales y riesgos antrópicos','Ver plan de emergencia y evacuación de la empresa.','## Capítulo V. Señalización de seguridad','[COMPLETAR]','## Capítulo VI. Vigilancia de la salud de los trabajadores','[COMPLETAR]','## Capítulo VII. Registro e investigación de accidentes e incidentes','[COMPLETAR]','## Capítulo VIII. Información y capacitación en prevención de riesgos','[COMPLETAR]','## Disposiciones generales','[COMPLETAR]',...firma(e,v)]}},
 {id:'matriz',t:'Matriz de identificación y evaluación de riesgos',d:'Exporta la matriz con nivel de riesgo y medidas de control.',f:[F('fecha','Fecha','date',{def:()=>hoy()}),F('resp','Elaborado por')],
  g:(e,v)=>[...head(e,'Matriz de identificación de peligros y evaluación de riesgos'),'Método: estimación por probabilidad y consecuencia (trivial, tolerable, moderado, importante, intolerable).','',...tablaR(e.id),...firma(e,v,'Responsable de SST')]},
 {id:'emergencia',t:'Plan de emergencia y evacuación',d:'Recursos, rutas y salidas tomados de la estructura virtual.',f:[F('jefe','Jefe de emergencia'),F('brigadas','Brigadas (una por línea)','textarea',{def:()=>'Brigada contra incendios: [COMPLETAR]\nBrigada de evacuación: [COMPLETAR]\nBrigada de primeros auxilios: [COMPLETAR]'}),F('fecha','Fecha','date',{def:()=>hoy()})],
  g:(e,v)=>{const p=planOf(e.id),sa=p.elementos.filter(x=>x.t==='salida'),al=checks(p).filter(c=>c.alert),pe=p.elementos.filter(x=>x.t==='punto'),ra=p.elementos.filter(x=>x.t==='rampa');
   return [...head(e,'Plan de emergencia y evacuación'),'## 1. Descripción de las instalaciones','| Zona | Área (m²) | Salida más cercana |','|---|---|---|',...p.zonas.map(z=>{const s=nearest({x:z.x+z.w/2,y:z.y+z.h/2},sa);return `| ${cell(z.n)} | ${nf(z.w*z.h,0)} | ${s?cell(s.n)+' ('+nf(s.d)+' m)':'[COMPLETAR]'} |`}),'','## 2. Recursos para emergencias',...recursos(p),'','## 3. Distancias de alerta',`Umbrales internos: extintor ${p.umbral.extintor} m y salida ${p.umbral.salida} m, en línea recta. [VERIFICAR con el estudio de carga de fuego y la normativa del Cuerpo de Bomberos local]`,...(al.length?al.map(c=>`- ${c.n}: ${c.ae?'extintor a '+(c.ne?nf(c.ne.d)+' m':'sin extintor'):''}${c.ae&&c.as?' · ':''}${c.as?'salida a '+(c.ns?nf(c.ns.d)+' m':'sin salida'):''}`):['- Todos los puntos revisados están dentro de los umbrales.']),'## 4. Organización',`- Jefe de emergencia: ${v.jefe||'[COMPLETAR]'}`,...String(v.brigadas||'').split('\n').filter(s=>s.trim()).map(s=>'- '+s.trim()),'## 5. Procedimientos','- Detección y alarma: quien detecta la emergencia activa el pulsador más cercano y avisa al jefe de emergencia.','- Evacuación: cada zona sale por la salida más cercana indicada en la tabla, sin correr y sin usar ascensores.',`- Personas con discapacidad: cada una tiene un acompañante asignado; ruta accesible por ${ra.length?ra.map(x=>x.n).join(', '):'[COMPLETAR rampa o acceso]'}; las personas sordas reciben aviso con señal luminosa o un acompañante.`,`- Punto de encuentro: ${pe.length?pe.map(x=>x.n).join(', '):'[COMPLETAR]'}; el jefe de emergencia realiza el conteo del personal.`,'- Comunicación: ECU 911 para bomberos, policía y atención médica.','## 6. Simulacros','Programar al menos un simulacro al año y registrar sus resultados. [VERIFICAR la periodicidad exigida]',...firma(e,v,'Jefe de emergencia')]}},
 {id:'capac',t:'Plan anual de capacitaciones',d:'Calendario de temas por mes, con módulos VR de ACT.',ap:'gt10',f:[F('anio','Año','number',{def:()=>String(new Date().getFullYear()+1)}),F('temas','Temas','checks',{o:()=>['Inducción en SST',...VR.map(x=>x.t),'Uso de equipos de protección personal','Riesgos psicosociales y acoso laboral'],def:()=>['Inducción en SST',VR[0].t,VR[1].t,VR[6].t]}),F('resp','Responsable')],
  g:(e,v)=>{const ms=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];const t=arr(v.temas);const step=t.length?Math.max(1,Math.floor(12/t.length)):1;
   return [...head(e,'Plan anual de capacitaciones '+(v.anio||'')),'| Mes | Tema | Dirigido a | Modalidad | Duración |','|---|---|---|---|---|',...t.map((x,i)=>{const m=VR.find(y=>y.t===x);return `| ${ms[Math.min(11,i*step)]} | ${cell(x)} | Todo el personal | ${m?'Realidad virtual (ACT)':'Presencial'} | ${m?m.min+' min':'[COMPLETAR]'} |`}),'','Cada capacitación se respalda con registro de asistencia y evaluación de aprendizaje.',...firma(e,v,'Responsable de SST')]}},
 {id:'capacitacion',t:'Registro de capacitación y asistencia',d:'Lista de asistencia con firmas, lista para imprimir.',f:[F('tema','Tema','select',{o:()=>[...VR.map(x=>x.t),'Inducción en SST','Otro']}),F('fecha','Fecha','date',{def:()=>hoy()}),F('duracion','Duración (minutos)','number',{def:()=>'45'}),F('facilitador','Facilitador',"text",{def:()=>'Equipo ACT'}),F('lugar','Lugar'),F('part','Participantes (uno por línea: nombre; puesto)','textarea')],
  g:(e,v)=>{const ps=String(v.part||'').split('\n').map(s=>s.trim()).filter(Boolean);const rows=Math.max(ps.length,10);
   return [...head(e,'Registro de capacitación'),`**Tema:** ${v.tema||''}`,`**Fecha:** ${fd(v.fecha)} · **Duración:** ${v.duracion||'—'} min · **Lugar:** ${v.lugar||'[COMPLETAR]'}`,`**Facilitador:** ${v.facilitador||'[COMPLETAR]'}`,'','| N.º | Nombre | Puesto | Firma |','|---|---|---|---|',...Array.from({length:rows},(_,i)=>{const [a,b]=(ps[i]||'').split(';');return `| ${i+1} | ${cell(a||'')} | ${cell(b||'')} |  |`}),'','## Evaluación','- Participantes aprobados: ____ de ____','- Observaciones: [COMPLETAR]',...firma(e,v,'Facilitador')]}},
 {id:'epp',t:'Registro de entrega de EPP',d:'Constancia de entrega de equipos de protección personal.',f:[F('trab','Trabajador'),F('puesto','Puesto'),F('items','Equipos (uno por línea: equipo; cantidad)','textarea',{def:()=>'Casco de seguridad; 1\nGafas de protección; 1\nGuantes; 2 pares'}),F('fecha','Fecha','date',{def:()=>hoy()})],
  g:(e,v)=>[...head(e,'Registro de entrega de equipos de protección personal'),`**Trabajador:** ${v.trab||'[COMPLETAR]'} · **Puesto:** ${v.puesto||'[COMPLETAR]'}`,'','| Equipo | Cantidad | Fecha de entrega | Firma de recepción |','|---|---|---|---|',...String(v.items||'').split('\n').filter(s=>s.trim()).map(s=>{const [a,b]=s.split(';');return `| ${cell(a.trim())} | ${cell((b||'1').trim())} | ${fd(v.fecha)} |  |`}),'','El trabajador se compromete a usar, cuidar y mantener los equipos entregados, y a solicitar su reposición cuando estén deteriorados.','','______________________________','Firma del trabajador','','______________________________','Entregado por']},
 {id:'incidente',t:'Reporte e investigación de accidente o incidente',d:'Registro estructurado con causas y medidas correctivas.',f:[F('fecha','Fecha','date',{def:()=>hoy()}),F('hora','Hora','time'),F('zona','Lugar','select',{o:e=>[...planOf(e.id).zonas.map(z=>z.n),'Otro']}),F('tipo','Tipo','select',{o:()=>['Incidente sin lesión','Accidente sin baja','Accidente con baja','Accidente grave o mortal']}),F('afect','Persona afectada'),F('puesto','Puesto'),F('desc','Descripción de lo ocurrido','textarea'),F('inm','Causas inmediatas (actos y condiciones)','textarea'),F('bas','Causas básicas (factores personales y del trabajo)','textarea'),F('med','Medidas correctivas','textarea'),F('resp','Responsable de las medidas'),F('plazo','Plazo','date')],
  g:(e,v)=>[...head(e,'Reporte e investigación de accidente o incidente'),'| Dato | Detalle |','|---|---|',`| Fecha y hora | ${fd(v.fecha)} ${cell(v.hora)} |`,`| Lugar | ${cell(v.zona)} |`,`| Tipo | ${cell(v.tipo)} |`,`| Persona afectada | ${cell(v.afect)||'[COMPLETAR]'} |`,`| Puesto | ${cell(v.puesto)||'[COMPLETAR]'} |`,'','## Descripción',v.desc||'[COMPLETAR]','## Causas inmediatas',v.inm||'[COMPLETAR]','## Causas básicas',v.bas||'[COMPLETAR]','## Medidas correctivas','| Medida | Responsable | Plazo |','|---|---|---|',...(String(v.med||'').split('\n').filter(s=>s.trim()).map(s=>`| ${cell(s)} | ${cell(v.resp)} | ${v.plazo?fd(v.plazo):''} |`)),'','Si se trata de un accidente de trabajo, notifícalo al Seguro General de Riesgos del Trabajo del IESS dentro del plazo establecido. [VERIFICAR plazo vigente]',...firma(e,v,'Responsable de SST')]},
 {id:'psico',t:'Programa de prevención de riesgos psicosociales',d:'Para empleadores con más de 10 trabajadores.',ap:'gt10',f:[F('resp','Coordinación del programa'),F('fecha','Fecha','date',{def:()=>hoy()})],
  g:(e,v)=>programa(e,v,'Programa de prevención de riesgos psicosociales','Identificar, evaluar y controlar los factores de riesgo psicosocial y promover el bienestar de las personas trabajadoras.',[['Evaluación de riesgo psicosocial con instrumento validado [VERIFICAR instrumento oficial]','Anual','Responsable de SST','% del personal evaluado'],['Socialización de resultados y plan de acción','Anual','Dirección y talento humano','Plan aprobado'],['Talleres de manejo del estrés y comunicación','Trimestral','Talento humano','Asistencia'],['Protocolo de prevención y atención del acoso laboral','Permanente','Talento humano','Casos atendidos en plazo'],['Pausas activas','Diaria','Jefaturas','Cumplimiento'],['Seguimiento confidencial de casos','Permanente','Servicio médico','Casos con seguimiento']])},
 {id:'drogas',t:'Programa de prevención de alcohol, tabaco y drogas',d:'Para empleadores con más de 10 trabajadores.',ap:'gt10',f:[F('resp','Coordinación del programa'),F('fecha','Fecha','date',{def:()=>hoy()})],
  g:(e,v)=>programa(e,v,'Programa de prevención integral del uso y consumo de alcohol, tabaco y otras drogas','Prevenir el uso y consumo de alcohol, tabaco y otras drogas en el trabajo, con un enfoque de salud y no de sanción.',[['Sensibilización a todo el personal','Semestral','Responsable de SST','Asistencia'],['Espacios libres de humo','Permanente','Dirección','Inspecciones sin novedades'],['Detección temprana y derivación confidencial','Permanente','Servicio médico','Casos derivados'],['Actividades de bienestar y deporte','Trimestral','Talento humano','Participación'],['Acompañamiento en el retorno al trabajo','Según caso','Servicio médico','Casos con seguimiento']])}];
const aplica=(t,e)=>t.ap==='le10'?N(e.trabajadores)<=10:t.ap==='gt10'?N(e.trabajadores)>10:true;

function md2html(md){const Ls=String(md||'').split('\n');let h='',i=0,ul=false;
 const inl=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
 const cells=r=>r.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim());
 while(i<Ls.length){const l=Ls[i];
  if(/^\s*\|/.test(l)){const rows=[];while(i<Ls.length&&/^\s*\|/.test(Ls[i])){if(!/^\s*\|\s*:?-{2,}/.test(Ls[i]))rows.push(Ls[i]);i++}
   if(ul){h+='</ul>';ul=false}h+='<div class="scroll"><table class="doc-t"><thead><tr>'+cells(rows[0]).map(c=>'<th>'+inl(c)+'</th>').join('')+'</tr></thead><tbody>'+rows.slice(1).map(r=>'<tr>'+cells(r).map(c=>'<td>'+inl(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';continue}
  if(/^\s*[-*] /.test(l)){if(!ul){h+='<ul>';ul=true}h+='<li>'+inl(l.replace(/^\s*[-*] /,''))+'</li>';i++;continue}
  if(ul){h+='</ul>';ul=false}
  const m=l.match(/^(#{1,4}) (.*)/);
  if(m){const n=Math.min(4,m[1].length+1);h+=`<h${n}>${inl(m[2])}</h${n}>`}else if(l.trim())h+='<p>'+inl(l)+'</p>';
  i++}
 if(ul)h+='</ul>';return h}

function diff(old,cur){const out=[];
 for(const [k,lb] of [['zonas','zona'],['elementos','elemento']]){const A=Object.fromEntries((Array.isArray(old[k])?old[k]:[]).map(o=>[o.id,o])),B=Object.fromEntries(cur[k].map(o=>[o.id,o]));
  const nm=o=>k==='zonas'?`la zona ${o.n}`:`${(ET[o.t]||['Elemento'])[0].toLowerCase()} ${o.n}`;
  for(const id in B){const b=B[id],a=A[id];if(!a){out.push({t:'add',txt:`Se agregó ${nm(b)}`});continue}
   const d=Math.hypot((N(b.x)+N(b.w)/2)-(N(a.x)+N(a.w)/2),(N(b.y)+N(b.h)/2)-(N(a.y)+N(a.h)/2));if(d>.05)out.push({t:'mov',txt:`Se movió ${nm(b)} ${nf(d)} m`});
   if(k==='zonas'&&(N(a.w)!==b.w||N(a.h)!==b.h))out.push({t:'mod',txt:`Cambió el tamaño de ${nm(b)}: ${nf(N(a.w)*N(a.h),0)} → ${nf(b.w*b.h,0)} m²`});
   if(String(a.n)!==b.n)out.push({t:'mod',txt:`Se renombró ${a.n} → ${b.n}`})}
  for(const id in A)if(!B[id])out.push({t:'del',txt:`Se retiró ${nm(A[id])}`})}
 return out}

function isoSVG(p,o={}){
 const rot=((o.rot||0)%4+4)%4,W=o.W||1000,H=o.H||620,A=p.ancho,B=p.alto,cx=A/2,cy=B/2,WALL=2.6,CURB=.35,C=.866,Sn=.5,sel=o.sel||{};
 const R=(x,y)=>{let u=x-cx,v=y-cy;for(let i=0;i<rot;i++){const t=u;u=-v;v=t}return [u,v]};
 const raw=(x,y,z)=>{const [u,v]=R(x,y);return [(u-v)*C,(u+v)*Sn-z]};
 let mnx=1e9,mny=1e9,mxx=-1e9,mxy=-1e9;for(const [x,y] of [[0,0],[A,0],[0,B],[A,B]])for(const z of [0,WALL+1]){const [a,b]=raw(x,y,z);mnx=Math.min(mnx,a);mxx=Math.max(mxx,a);mny=Math.min(mny,b);mxy=Math.max(mxy,b)}
 const k=Math.min(W/(mxx-mnx),H/(mxy-mny))*.9,ox=(W-(mxx-mnx)*k)/2-mnx*k,oy=(H-(mxy-mny)*k)/2-mny*k;
 if(o.store)S.isoT={k,ox,oy,rot,cx,cy,W,H};
 const P=(x,y,z=0)=>{const [a,b]=raw(x,y,z);return [a*k+ox,b*k+oy]};
 const pts=a=>a.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ');
 const poly=(a,at)=>`<polygon points="${pts(a)}" ${at}/>`;
 let s=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(o.label||'Vista isométrica en tercera persona')}">`;
 s+=poly([P(0,0),P(A,0),P(A,B),P(0,B)],'fill="var(--surf2)" stroke="var(--line)" stroke-width="1.5"');
 let gl='';for(let x=0;x<=A;x+=5)gl+=`<line x1="${P(x,0)[0]}" y1="${P(x,0)[1]}" x2="${P(x,B)[0]}" y2="${P(x,B)[1]}"/>`;for(let y=0;y<=B;y+=5)gl+=`<line x1="${P(0,y)[0]}" y1="${P(0,y)[1]}" x2="${P(A,y)[0]}" y2="${P(A,y)[1]}"/>`;
 s+=`<g stroke="var(--line)" stroke-width="1">${gl}</g>`;
 const inZ=(e,z)=>e.x>=z.x&&e.x<=z.x+z.w&&e.y>=z.y&&e.y<=z.y+z.h;
 const groups=p.zonas.map((z,i)=>{const cs=[[z.x,z.y],[z.x+z.w,z.y],[z.x+z.w,z.y+z.h],[z.x,z.y+z.h]].map(([x,y])=>R(x,y));const us=cs.map(c=>c[0]),vs=cs.map(c=>c[1]);return {z,i,key:Math.min(...us)+Math.max(...us)+Math.min(...vs)+Math.max(...vs),els:[]}});
 const ext=[];const items=[...p.elementos];if(o.avatar)items.push({id:'__av',t:'__av',x:o.avatar.x,y:o.avatar.y});
 for(const e of items){const g=groups.find(g=>inZ(e,g.z));(g?g.els:ext).push(e)}
 const dep=e=>{const [u,v]=R(e.x,e.y);return u+v};
 const sz=Math.max(15,Math.min(28,k*1.2));
 const elS=e=>{const [x,y]=P(e.x,e.y,0);
  if(e.t==='__av'){const h=Math.max(26,k*1.75);return `<g pointer-events="none"><ellipse cx="${x}" cy="${y}" rx="${h*.24}" ry="${h*.11}" fill="#000" opacity=".25"/><rect x="${x-h*.12}" y="${y-h*.46}" width="${h*.09}" height="${h*.46}" rx="2" fill="#1d2a38"/><rect x="${x+h*.03}" y="${y-h*.46}" width="${h*.09}" height="${h*.46}" rx="2" fill="#1d2a38"/><rect x="${x-h*.17}" y="${y-h*.84}" width="${h*.34}" height="${h*.44}" rx="${h*.08}" fill="#ffc61a" stroke="#1d2a38" stroke-width="1.6"/><rect x="${x-h*.17}" y="${y-h*.66}" width="${h*.34}" height="${h*.05}" fill="#d9dde2"/><circle cx="${x}" cy="${y-h*.95}" r="${h*.12}" fill="#d9a07a" stroke="#1d2a38" stroke-width="1.6"/></g>`}
  const [x2,y2]=P(e.x,e.y,1.4),on=sel.k==='e'&&sel.id===e.id;
  return `<g data-e="${esc(e.id)}" style="cursor:pointer"><ellipse cx="${x}" cy="${y}" rx="${sz*.34}" ry="${sz*.17}" fill="#000" opacity=".2"/><line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="var(--ink)" stroke-opacity=".55" stroke-width="1.6"/>${on?`<rect x="${x2-sz/2-4}" y="${y2-sz-4}" width="${sz+8}" height="${sz+8}" rx="6" fill="none" stroke="var(--blue)" stroke-width="3"/>`:''}<use href="#s-${e.t}" x="${x2-sz/2}" y="${y2-sz}" width="${sz}" height="${sz}"/></g>`};
 const zS=g=>{const z=g.z,W4=[[z.x,z.y],[z.x+z.w,z.y],[z.x+z.w,z.y+z.h],[z.x,z.y+z.h]],rc=W4.map(([x,y])=>R(x,y)),umin=Math.min(...rc.map(c=>c[0])),vmin=Math.min(...rc.map(c=>c[1])),col=ZC[g.i%ZC.length],on=sel.k==='z'&&sel.id===z.id;
  let out=poly(W4.map(([x,y])=>P(x,y,0)),`fill="${col}" fill-opacity=".6" stroke="${on?'var(--blue)':'var(--ink)'}" stroke-opacity="${on?1:.35}" stroke-width="${on?3:1}"`);
  const ed=[0,1,2,3].map(i=>[W4[i],W4[(i+1)%4],rc[i],rc[(i+1)%4]]);
  const isU=e=>Math.abs((e[2][0]+e[3][0])/2-umin)<1e-6,isV=e=>Math.abs((e[2][1]+e[3][1])/2-vmin)<1e-6;
  for(const e of ed.filter(e=>isU(e)||isV(e))){const q=[P(...e[0],0),P(...e[1],0),P(...e[1],WALL),P(...e[0],WALL)];out+=poly(q,`fill="${col}" stroke="var(--ink)" stroke-opacity=".3"`)+(isU(e)?poly(q,'fill="#000" opacity=".14"'):'')}
  out+=g.els.sort((a,b)=>dep(a)-dep(b)).map(elS).join('');
  for(const e of ed.filter(e=>!isU(e)&&!isV(e)))out+=poly([P(...e[0],0),P(...e[1],0),P(...e[1],CURB),P(...e[0],CURB)],`fill="${col}" stroke="var(--ink)" stroke-opacity=".35"`);
  return `<g data-z="${esc(z.id)}">${out}</g>`};
 const list=[...groups.map(g=>({key:g.key,h:()=>zS(g)})),...ext.map(e=>{const d=dep(e);return {key:2*d,h:()=>elS(e)}})].sort((a,b)=>a.key-b.key);
 s+=list.map(x=>x.h()).join('');
 if(o.avatar&&o.near){const av=o.avatar,ne=nearest(av,p.elementos.filter(x=>x.t==='extintor')),ns=nearest(av,p.elementos.filter(x=>x.t==='salida'));const a=P(av.x,av.y,.05);
  if(ns){const b=P(ns.x,ns.y,.05);s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="var(--grn)" stroke-width="3" stroke-dasharray="8 6" pointer-events="none"/>`}
  if(ne){const b=P(ne.x,ne.y,.05);s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="var(--red)" stroke-width="3" stroke-dasharray="8 6" pointer-events="none"/>`}}
 if(o.labels!==false&&o.store)s+=p.zonas.map(z=>{const [x,y]=P(z.x+z.w/2,z.y+z.h/2,0);return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" class="lbl3">${esc(z.n)}</text>`}).join('');
 return s+'</svg>';
}
function isoInv(px,py){const T=S.isoT;if(!T)return null;const a=(px-T.ox)/T.k/.866,b=(py-T.oy)/T.k/.5;let u=(a+b)/2,v=(b-a)/2;for(let i=0;i<T.rot;i++){const t=u;u=v;v=-t}return {x:u+T.cx,y:v+T.cy}}

const snap=(v,s=.5)=>Math.round(v/s)*s;
const clampP=pt=>({x:Math.max(0,Math.min(S.plan.ancho,pt.x)),y:Math.max(0,Math.min(S.plan.alto,pt.y))});
function svgPt(e){const svg=$('#planCv svg');if(!svg)return null;const m=svg.getScreenCTM();if(!m)return null;const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());if(S.v3d)return isoInv(q.x,q.y);return {x:q.x,y:q.y}}

async function compress(file){const url=URL.createObjectURL(file);try{const img=new Image();img.src=url;await img.decode();let max=1280,q=.74,out='';
 for(let i=0;i<6;i++){const sc=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.naturalWidth*sc));c.height=Math.max(1,Math.round(img.naturalHeight*sc));c.getContext('2d').drawImage(img,0,0,c.width,c.height);out=c.toDataURL('image/jpeg',q);if(out.length<170000)break;max*=.78;q=Math.max(.45,q-.07)}
 return out}finally{URL.revokeObjectURL(url)}}


const fotosDe=ref=>L('fotos').filter(f=>f.ref===ref&&f.eid===S.eid&&okSrc(f.src)).sort((a,b)=>String(b.fecha).localeCompare(String(a.fecha)));

const HEADSET=`<svg viewBox="0 0 320 200" aria-hidden="true"><ellipse cx="160" cy="182" rx="120" ry="10" fill="#000" opacity=".18"/><path d="M40 92c0-30 30-46 120-46s120 16 120 46v34c0 26-22 42-48 42-20 0-30-12-44-24-8-7-14-10-28-10s-20 3-28 10c-14 12-24 24-44 24-26 0-48-16-48-42z" fill="#ffc61a"/><path d="M58 98c0-20 24-32 102-32s102 12 102 32v22c0 16-14 28-32 28-14 0-22-9-32-17-10-8-20-12-38-12s-28 4-38 12c-10 8-18 17-32 17-18 0-32-12-32-28z" fill="#13202c"/><circle cx="112" cy="110" r="20" fill="#2b5d8f"/><circle cx="208" cy="110" r="20" fill="#2b5d8f"/><circle cx="106" cy="104" r="6" fill="#bfe0ff"/><circle cx="202" cy="104" r="6" fill="#bfe0ff"/><path d="M40 96C14 96 6 60 22 40M280 96c26 0 34-36 18-56" fill="none" stroke="#e8eef5" stroke-width="10" stroke-linecap="round"/><rect x="140" y="52" width="40" height="8" rx="4" fill="#e09f00"/></svg>`;

/* ---------- Word (.docx) sin dependencias ---------- */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0};
function zip(files){const enc=new TextEncoder(),parts=[],cen=[];let off=0;
 for(const f of files){const nm=enc.encode(f.name),dt=enc.encode(f.data),crc=crc32(dt);
  const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint16(10,0,true);h.setUint16(12,0x21,true);h.setUint32(14,crc,true);h.setUint32(18,dt.length,true);h.setUint32(22,dt.length,true);h.setUint16(26,nm.length,true);h.setUint16(28,0,true);
  parts.push(new Uint8Array(h.buffer),nm,dt);
  const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(10,0,true);c.setUint16(12,0,true);c.setUint16(14,0x21,true);c.setUint32(16,crc,true);c.setUint32(20,dt.length,true);c.setUint32(24,dt.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
  cen.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+dt.length}
 const cs=cen.reduce((s,a)=>s+a.length,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
 return new Blob([...parts,...cen,new Uint8Array(e.buffer)])}
function md2docx(md){
 const x=s=>String(s).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const runs=(s,b0)=>String(s).split(/(\*\*.+?\*\*)/).filter(Boolean).map(p=>{const b=b0||/^\*\*.+\*\*$/.test(p),t=/^\*\*.+\*\*$/.test(p)?p.slice(2,-2):p;return `<w:r>${b?'<w:rPr><w:b/></w:rPr>':''}<w:t xml:space="preserve">${x(t)}</w:t></w:r>`}).join('');
 const para=(s,pp,b)=>`<w:p>${pp?'<w:pPr>'+pp+'</w:pPr>':''}${runs(s,b)}</w:p>`;
 const cells=r=>r.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim());
 let body='';const Ls=String(md).split('\n');let i=0;
 while(i<Ls.length){const l=Ls[i];
  if(/^\s*\|/.test(l)){const rows=[];while(i<Ls.length&&/^\s*\|/.test(Ls[i])){if(!/^\s*\|\s*:?-{2,}/.test(Ls[i]))rows.push(cells(Ls[i]));i++}
   const nc=Math.max(...rows.map(r=>r.length)),bd=['top','left','bottom','right','insideH','insideV'].map(b=>`<w:${b} w:val="single" w:sz="4" w:space="0" w:color="9AA4AE"/>`).join('');
   body+=`<w:tbl><w:tblPr><w:tblW w:w="5000" w:type="pct"/><w:tblBorders>${bd}</w:tblBorders><w:tblCellMar><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${'<w:gridCol/>'.repeat(nc)}</w:tblGrid>`+rows.map((r,ri)=>'<w:tr>'+Array.from({length:nc},(_,ci)=>`<w:tc><w:tcPr>${ri===0?'<w:shd w:val="clear" w:color="auto" w:fill="DCE6F1"/>':''}</w:tcPr>${para(r[ci]||'','<w:spacing w:after="0"/>',ri===0)}</w:tc>`).join('')+'</w:tr>').join('')+'</w:tbl>'+para('');continue}
  const m=l.match(/^(#{1,4}) (.*)/);
  if(m)body+=para(m[2],`<w:pStyle w:val="Heading${Math.min(3,m[1].length)}"/>`);
  else if(/^\s*[-*] /.test(l))body+=para('• '+l.replace(/^\s*[-*] /,''),'<w:ind w:left="360" w:hanging="220"/>');
  else body+=para(l);
  i++}
 body+=para('');body+=para('Generado con la plataforma ACT. Borrador sujeto a revisión del responsable de SST.','<w:jc w:val="center"/>');
 const W='xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"',X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
 const hs=(id,n,sz,lv)=>`<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${n}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="240" w:after="120"/><w:outlineLvl w:val="${lv}"/></w:pPr><w:rPr><w:b/><w:color w:val="0B3F75"/><w:sz w:val="${sz}"/></w:rPr></w:style>`;
 return zip([
  {name:'[Content_Types].xml',data:X+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>'},
  {name:'_rels/.rels',data:X+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'},
  {name:'word/_rels/document.xml.rels',data:X+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'},
  {name:'word/styles.xml',data:X+`<w:styles ${W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="es-EC"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>${hs('Heading1','heading 1',32,0)}${hs('Heading2','heading 2',26,1)}${hs('Heading3','heading 3',23,2)}</w:styles>`},
  {name:'word/document.xml',data:X+`<w:document ${W}><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1417" w:right="1417" w:bottom="1417" w:left="1417" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`}])}


function iaPrompt(t,e,base){return `Eres un técnico senior de Seguridad y Salud en el Trabajo en Ecuador que redacta borradores para la consultora ACT. Mejora y completa el borrador de "${t.t}" de la empresa descrita.
Reglas estrictas:
- Español de Ecuador, tono formal, claro y concreto.
- Conserva todos los datos de la empresa, las tablas y los bloques de firma del borrador. Puedes ampliar objetivos, procedimientos, responsabilidades y medidas.
- Cita normativa solo de esta lista y sin inventar números de artículo: Decisión 584 de la CAN, Código del Trabajo, Decreto Ejecutivo 255 (Reglamento de Seguridad y Salud en el Trabajo, 2024), Acuerdo Ministerial MDT-2024-196, Ley Orgánica de las Personas con Discapacidad (2025), Ley Orgánica de Protección de Datos Personales.
- Si falta un dato, escribe [COMPLETAR: qué falta] en lugar de inventarlo. Marca con [VERIFICAR] lo que deba confirmar el técnico responsable.
- Responde solo con el documento, en Markdown simple: # título, ## secciones, ### subsecciones, listas con "- ", tablas con | y **negritas**. Sin HTML, sin bloques de código y sin comentarios antes o después.
Datos de la empresa (JSON): ${JSON.stringify({nombre:e.nombre,actividad:e.actividad,ciudad:e.ciudad,trabajadores:N(e.trabajadores),riesgo:e.riesgo,personas_con_discapacidad:N(e.pcd)})}

Borrador base:
${base}`}
