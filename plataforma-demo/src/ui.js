
/* ---------- textos en lenguaje simple ---------- */
const OB_S=[
 {k:'resp',n:'Responsable de seguridad y médico',h:'Registrar quién cuida la seguridad y la salud del personal',m:12},
 {k:'paritario',n:'Delegado de seguridad',h:'La persona que vigila la seguridad junto con la empresa',m:12,tpl:'paritario'},
 {k:'plan',n:'Plan de prevención de riesgos',h:'Qué riesgos hay y cómo los controlas',m:12,tpl:'plan'},
 {k:'vigilancia',n:'Exámenes médicos del personal',h:'Chequeos de salud según el puesto de trabajo',m:12},
 {k:'lactancia',n:'Sala de lactancia',h:'Solo si tu empresa debe tenerla',m:0,cond:1}];
const OB_L=[
 {k:'resp',n:'Responsable de seguridad y médico',h:'Registrar quién cuida la seguridad y la salud del personal',m:12},
 {k:'reglamento',n:'Reglamento de higiene y seguridad',h:'Las reglas de seguridad de tu empresa',m:24,tpl:'reglamento'},
 {k:'paritario',n:'Comité o delegado de seguridad',h:'Empresa y trabajadores que vigilan juntos la seguridad',m:24,tpl:'paritario'},
 {k:'drogas',n:'Programa de prevención de alcohol, tabaco y drogas',h:'Acciones de prevención y apoyo al personal',m:12,tpl:'drogas'},
 {k:'psico',n:'Programa de riesgos psicosociales',h:'Prevenir el estrés, la sobrecarga y el acoso',m:12,tpl:'psico'},
 {k:'capac',n:'Plan anual de capacitaciones',h:'Qué capacitaciones darás este año',m:12,tpl:'capac'},
 {k:'amenazas',n:'Plan de emergencias',h:'Qué hacer ante incendios, sismos u otras emergencias',m:12,tpl:'emergencia'},
 {k:'vigilancia',n:'Exámenes médicos del personal',h:'Chequeos de salud según el puesto de trabajo',m:12},
 {k:'lactancia',n:'Sala de lactancia',h:'Solo si tu empresa debe tenerla',m:0,cond:1}];
const SIT={ok:['Al día','c-ok'],pv:['Vence pronto','c-warn'],venc:['Vencido','c-bad'],pend:['Falta','c-bad'],proc:['En preparación','c-info'],na:['No aplica','']};
const NIVP=['Muy bajo','Bajo','Medio','Alto','Crítico'];
const PROBP={B:'Poco probable',M:'Puede pasar',A:'Muy probable'},CONSP={LD:'Leve',D:'Grave',ED:'Muy grave'};
const RTP={'Mecánico':'Golpes, cortes, caídas o atrapamientos','Físico':'Ruido, calor, luz o vibración','Químico':'Químicos, polvo o vapores','Biológico':'Virus, bacterias u hongos','Ergonómico':'Postura, esfuerzo o movimientos repetidos','Psicosocial':'Estrés, carga de trabajo o acoso','Accidentes mayores':'Incendio, explosión o derrame'};
const lvlP=i=>`<span class="lvl" style="background:${NIVELES[i].c};color:${NIVELES[i].t}">${NIVP[i]}</span>`;
const CHECK='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="var(--grn)"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const NI={home:'<path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/>',doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',plant:'<path d="M3 21V9l9-5 9 5v12z"/><path d="M9 21v-6h6v6M7 11h2M15 11h2"/>',people:'<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.5A5 5 0 0 1 21 20"/>',vr:'<path d="M3 10c0-2 2-3 9-3s9 1 9 3v4c0 2-1.5 3-3.5 3-1.6 0-2.4-1-3.5-2-.8-.7-1.2-1-2-1s-1.2.3-2 1c-1.1 1-1.9 2-3.5 2C4.5 17 3 16 3 14z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',job:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>',list:'<path d="M10 6h10M10 12h10M10 18h10M4 6l1.2 1.2L7.5 5M4 12l1.2 1.2 2.3-2.2M4 18l1.2 1.2 2.3-2.2"/>'};
const ni=k=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${NI[k]}</svg>`;
const NAVS={
 empresa:[['inicio','Inicio','home'],['documentos','Documentos','doc'],['planta','Mi planta','plant'],['contratar','Contratar','people'],['capacitar','Capacitar','vr']],
 candidato:[['perfil','Mi perfil','user'],['empleos','Empleos para mí','job'],['postulaciones','Mis postulaciones','list']],
 act:[['clientes','Clientes','plant'],['solicitudes','Solicitudes VR','vr'],['talento','Talento','people']]};
const PARENT={riesgos:'documentos'};
const navFor=()=>S.role==='act'&&S.ws?NAVS.empresa:(NAVS[S.role]||[]);
const viewOk=v=>navFor().some(n=>n[0]===v)||(!!PARENT[v]&&navFor().some(n=>n[0]===PARENT[v]));
const chips=(a,cls='')=>a.map(x=>`<span class="chip ${cls}">${esc(x)}</span>`).join('');
const opt=(list,v)=>list.map(o=>Array.isArray(o)?`<option value="${esc(o[0])}" ${o[0]===v?'selected':''}>${esc(o[1])}</option>`:`<option ${o===v?'selected':''}>${esc(o)}</option>`).join('');
const QUICK=[['politica','Política de seguridad y salud'],['emergencia','Plan de emergencias'],['epp','Entrega de equipos de protección'],['incidente','Reporte de accidente'],['capacitacion','Lista de asistencia a una capacitación'],['matriz','Matriz de riesgos']];
const ZQ=[['Oficina',5,4],['Recepción',4,3],['Producción',10,8],['Bodega',8,6],['Cocina',5,4],['Comedor',6,4],['Baños',4,3],['Parqueadero',10,5],['Otra área',5,4]];
const SUG=['Revisar la carga de los extintores','Hacer un simulacro de evacuación','Señalizar salidas y rutas de evacuación','Revisar el botiquín','Exámenes médicos anuales del personal','Capacitar en primeros auxilios','Revisar las instalaciones eléctricas','Entregar equipos de protección personal'];
const onbNeeded=()=>S.role==='empresa'&&(!S.picked||!!S.onb);
const PSTAT={nueva:'Enviada',revision:'La empresa la está revisando',entrevista:'Te quieren entrevistar',contratado:'¡Te contrataron!',descartado:'No seleccionada esta vez'};

/* ---------- añadido a las plantillas ---------- */
TPL.push({id:'paritario',t:'Acta del comité o delegado de seguridad',d:'Deja constancia de quiénes vigilan la seguridad en tu empresa.',
 f:[F('nombres','Integrantes (uno por línea: nombre; a quién representa)','textarea',{def:e=>N(e.trabajadores)>=50?'[Nombre]; Representante de la empresa\n[Nombre]; Representante de la empresa\n[Nombre]; Representante de los trabajadores\n[Nombre]; Representante de los trabajadores':'[Nombre]; Delegado de los trabajadores'}),F('fecha','Fecha de la elección','date',{def:()=>hoy()}),F('rep','Representante legal')],
 g:(e,v)=>{const c=N(e.trabajadores)>=50;return [...head(e,c?'Acta de conformación del Comité de Seguridad y Salud en el Trabajo':'Acta de designación del Delegado de Seguridad y Salud en el Trabajo'),
  c?`En ${e.ciudad||'[Ciudad]'}, el ${fd(v.fecha)}, se conformó el Comité de Seguridad y Salud en el Trabajo de ${e.nombre}, con representantes de la empresa y de las personas trabajadoras.`:`En ${e.ciudad||'[Ciudad]'}, el ${fd(v.fecha)}, las personas trabajadoras de ${e.nombre} eligieron a su delegado de seguridad y salud en el trabajo.`,
  '','| Nombre | Representa a | Firma |','|---|---|---|',...String(v.nombres||'').split('\n').filter(s=>s.trim()).map(s=>{const [a,b]=s.split(';');return `| ${cell((a||'').trim())} | ${cell((b||'').trim())} |  |`}),
  '','## Funciones','- Vigilar el cumplimiento de las normas de seguridad y salud en la empresa.','- Participar en la identificación de riesgos y en la investigación de accidentes.','- Proponer medidas de prevención y dar seguimiento a su aplicación.','- Promover la capacitación del personal.',
  c?'El comité se reunirá de forma periódica y dejará constancia en actas. [VERIFICAR periodicidad exigida]':'El delegado informará a la empresa y a sus compañeros sobre las novedades de seguridad y salud.',...firma(e,v)]}});

/* ---------- interfaz general ---------- */
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),3800)}
function openDlg(title,body,foot){$('#dlgT').textContent=title;$('#dlgB').innerHTML=body;$('#dlgF').innerHTML=foot||'<button class="btn" type="button" data-act="dlg-close">Cerrar</button>';const d=$('#dlg');if(!d.open)d.showModal();$('#dlgB').scrollTop=0}
function closeDlg(){const d=$('#dlg');if(d.open)d.close()}
function confirmDlg(msg,yes,fn){S.confirm=fn;openDlg('Confirmar',`<p>${esc(msg)}</p>`,`<button class="btn ghost" type="button" data-act="dlg-close">Cancelar</button><button class="btn" type="button" data-act="confirm-yes">${esc(yes)}</button>`)}
function setFs(v){S.fs=v?2:0;document.documentElement.style.fontSize=(100+S.fs*12.5)+'%'}
function route(){const h=location.hash.slice(1);if(h)S.view=h}
function go(v){S.editing=false;flushPlan();if(location.hash.slice(1)!==v)location.hash=v;else render();setTimeout(()=>{$('#app').focus({preventScroll:true});window.scrollTo(0,0)},0)}
function renderTop(){
 const c=[],es=Object.entries(S.d.empresas).sort((a,b)=>String(a[1].nombre).localeCompare(String(b[1].nombre)));
 if(S.role==='empresa'&&es.length&&!onbNeeded())c.push(`<select id="eid" aria-label="Empresa">${es.map(([id,e])=>`<option value="${esc(id)}" ${id===S.eid?'selected':''}>${esc(e.nombre)}</option>`).join('')}<option value="__new">+ Registrar otra empresa</option></select>`);
 c.push(`<button class="tbtn" type="button" data-act="big" aria-pressed="${S.fs>0}" id="bBig">Aa<span> Letra grande</span></button>`);
 if(S.role)c.push(`<button class="tbtn" type="button" data-act="role-reset" id="bRole">Cambiar de perfil</button>`);
 $('#ctrls').innerHTML=c.join('');
 $('#nav').innerHTML=S.role&&!onbNeeded()?navFor().map(([v,l,i])=>`<a href="#${v}" ${v===S.view||PARENT[S.view]===v?'aria-current="page"':''}>${ni(i)}<span>${l}</span></a>`).join(''):'';
 const b=[];if(S.mode==='local')b.push('Modo demostración: los cambios se guardan solo en este navegador.');
 if(S.mode==='db'&&!S.canWrite)b.push('Solo puedes mirar: pide acceso de Colaborador para guardar cambios.');if(S.slow)b.push('Los datos tardan en llegar.');
 $('#banner').textContent=b.join(' ');
 const e=emp();$('#wsbar').innerHTML=S.role==='act'&&S.ws&&e?`<div class="wsbar">Estás en la cuenta de <b>${esc(e.nombre)}</b><button class="btn sm ghost" type="button" data-act="ws-exit" id="bWsExit">Volver a clientes</button></div>`:'';
}
function render(){
 S.pending=false;ensureEid();
 if(S.role&&!viewOk(S.view))S.view=navFor()[0][0];
 renderTop();
 const fid=document.activeElement&&document.activeElement.id,app=$('#app');
 app.innerHTML=!S.role?vStart():S.mode==='cargando'?'<p>Conectando…</p>':onbNeeded()?vOnb():(VIEWS[S.view]||vInicio)();
 after();
 if(fid&&fid!=='app'){const el=document.getElementById(fid);if(el&&app.contains(el))el.focus({preventScroll:true})}
}
function vStart(){const ch=[['empresa','plant','Tengo una empresa','Mantén al día la seguridad de tu empresa, capacita a tu equipo y contrata talento.','Entrar como empresa'],['candidato','user','Busco empleo','Crea tu perfil y encuentra trabajos que se adapten a ti.','Crear mi perfil'],['act','vr','Soy del equipo ACT','Atiende a tus clientes y sus solicitudes de capacitación.','Entrar al panel']];
 return `<div class="start"><h1>Bienvenido a ACT</h1><p class="meta">¿Cómo quieres usar la plataforma?</p><div class="choices">${ch.map(([r,i,t,d,c])=>`<button type="button" class="choice" data-act="role" data-v="${r}" id="ch-${r}"><span class="ic">${ni(i)}</span><b>${t}</b><span>${d}</span><em>${c} →</em></button>`).join('')}</div></div>`}
function empForm(e){const v=e||{riesgo:'medio',trabajadores:''};
 return `<form data-form="empresa" id="fEmp" class="form" data-id="${esc(e?.id||'')}">
 <label class="f" for="em-n">Nombre de la empresa<input id="em-n" name="nombre" required maxlength="120" value="${esc(v.nombre)}"></label>
 <div class="row2"><label class="f" for="em-t">¿Cuántas personas trabajan ahí?<input id="em-t" name="trabajadores" type="number" min="1" max="100000" required value="${esc(v.trabajadores)}"></label><label class="f" for="em-c">Ciudad<input id="em-c" name="ciudad" maxlength="60" value="${esc(v.ciudad)}"></label></div>
 <label class="f" for="em-a">¿A qué se dedica?<input id="em-a" name="actividad" maxlength="140" value="${esc(v.actividad)}" placeholder="Ej.: confección de ropa"></label>
 <fieldset><legend>¿Qué tan riesgoso es el trabajo?</legend><div class="pick">${[['bajo','Bajo','Por ejemplo: oficinas, comercio, servicios'],['medio','Medio','Por ejemplo: talleres, manufactura, cocina industrial'],['alto','Alto','Por ejemplo: construcción, industria pesada, trabajo en altura']].map(([k,l,h])=>`<label><input type="radio" name="riesgo" value="${k}" ${v.riesgo===k?'checked':''}><span><b>${l}</b><small>${h}</small></span></label>`).join('')}</div></fieldset>
 ${e?`<div class="row2"><label class="f" for="em-p">Personas con discapacidad en tu equipo<input id="em-p" name="pcd" type="number" min="0" value="${N(v.pcd)}"></label><label class="f" for="em-s">Personas sustitutas<input id="em-s" name="sustitutos" type="number" min="0" value="${N(v.sustitutos)}"><small>Familiares a cargo de una persona con discapacidad</small></label></div>`:''}</form>`}
const regEmp=()=>`<div class="card narrow" style="margin:0 auto"><h1>Registra tu empresa</h1><p class="meta" style="margin-bottom:16px">Con estos datos sabremos qué documentos de seguridad y salud necesitas.</p>${empForm(null)}<div class="bar" style="margin-top:18px"><button class="btn" type="submit" form="fEmp" id="bEmpGo">Continuar</button></div></div>`;
const dlgEmp=e=>openDlg(e?'Datos de la empresa':'Registrar empresa',empForm(e),`<button class="btn ghost" type="button" data-act="dlg-close">Cancelar</button><button class="btn" type="submit" form="fEmp">Guardar</button>`);

/* ---------- EMPRESA · INICIO ---------- */
function tareas(e){const o=obStats(e),out=[];
 for(const x of o.l){
  if(x.sit==='venc')out.push({lv:3,t:'Renovar: '+x.n,s:'Venció el '+fd(x.venc),b:'Renovar',a:'ob-main',k:x.k});
  else if(x.sit==='pv')out.push({lv:2,t:'Renovar pronto: '+x.n,s:'Vence el '+fd(x.venc),b:'Renovar',a:'ob-main',k:x.k});
  else if(x.sit==='pend')out.push({lv:2,t:x.n,s:x.h,b:x.tpl?'Preparar':'Ya lo tengo',a:'ob-main',k:x.k});
  else if(x.sit==='proc')out.push({lv:1,t:'Terminar: '+x.n,s:'Cuando lo registres en el Ministerio, márcalo aquí',b:'Ya lo registré',a:'ob-done',k:x.k})}
 riesgos(e.id).filter(r=>nivel(r)>=3).sort((a,b)=>nivel(b)-nivel(a)).forEach(r=>out.push({lv:nivel(r)>=4?3:2,t:`Controlar un riesgo ${NIVP[nivel(r)].toLowerCase()}: ${r.peligro}`,s:r.area+(r.plazo?' · hasta el '+fd(r.plazo):''),b:'Ver riesgo',a:'go',v:'riesgos'}));
 const al=checks(planOf(e.id)).filter(c=>c.alert);if(al.length)out.push({lv:2,t:`${al.length} ${al.length===1?'lugar queda':'lugares quedan'} lejos de un extintor o salida`,s:al.slice(0,3).map(c=>c.n.replace('Centro de ','')).join(', '),b:'Ver en el plano',a:'go-al'});
 const q=cuota(e);if(q.aplica&&q.gap)out.push({lv:2,t:`Contratar ${q.gap} ${q.gap===1?'persona':'personas'} con discapacidad`,s:`La ley pide ${q.req} en tu empresa y tienes ${q.cuenta}`,b:'Buscar talento',a:'go',v:'contratar'});
 L('tareas').filter(t=>t.eid===e.id&&!t.hecha).forEach(t=>{const d=isD(t.fecha)?dias(hoy(),t.fecha):null;out.push({lv:d!==null&&d<0?3:d!==null&&d<=7?2:1,t:String(t.t||''),s:[t.fecha?(d<0?'Venció el ':'Para el ')+fd(t.fecha):'Tarea que agregaste',t.resp?String(t.resp):''].filter(Boolean).join(' · '),b:'Hecho',a:'task-done',id:t.id,mine:1})});
 return out.sort((a,b)=>b.lv-a.lv)}
const taskForm=(id,btn=true)=>`<form data-form="task" id="${id}" class="form" style="gap:10px"><label class="f" for="${id}-t">${btn?'¿Otra tarea?':'¿Qué hay que hacer?'}<input id="${id}-t" name="t" required maxlength="140" placeholder="Ej.: revisar la carga de los extintores"></label><div class="row2"><label class="f" for="${id}-f">¿Para cuándo? <small>Opcional</small><input id="${id}-f" type="date" name="fecha"></label><label class="f" for="${id}-r">¿Quién se encarga? <small>Opcional</small><input id="${id}-r" name="resp" maxlength="80"></label></div>${btn?'<div><button class="btn sec" type="submit">Agregar tarea</button></div>':''}</form>`;
const dlgTask=()=>openDlg('Nueva tarea',taskForm('fTask',false),`<button class="btn ghost" type="button" data-act="dlg-close">Cancelar</button><button class="btn" type="submit" form="fTask">Agregar</button>`);
function vOnb(){
 const es=L('empresas').sort((a,b)=>String(a.nombre).localeCompare(String(b.nombre)));
 if(!S.onb)return `<div class="start"><h1>Configura tu empresa</h1><p class="meta">Te tomará unos minutos: datos, planta y tareas.</p><div class="choices" style="max-width:780px;margin-left:auto;margin-right:auto">
  <button type="button" class="choice" data-act="onb-new" id="onbNew"><span class="ic">${ni('plant')}</span><b>Registrar mi empresa</b><span>Ingresa tus datos, dibuja tu planta y arma tu lista de tareas.</span><em>Empezar →</em></button>
  ${es.length?`<div class="choice" style="cursor:default"><span class="ic">${ni('list')}</span><b>Mi empresa ya está registrada</b><label class="f" for="onbSel" style="width:100%">Elige tu empresa<select id="onbSel">${es.map(x=>`<option value="${esc(x.id)}">${esc(x.nombre)}</option>`).join('')}</select></label><button class="btn" type="button" data-act="onb-pick" id="onbPick">Entrar</button></div>`:''}</div></div>`;
 const w=S.onb,st=['Tu empresa','Tu planta','Tus tareas'],e=w.eid?emp():null;
 const top=`<div class="wiz-top" style="max-width:1100px;margin:0 auto 16px"><span class="meta">Paso ${w.step} de 3 · ${st[w.step-1]}</span><div class="meter"><i style="width:${w.step/3*100}%"></i></div></div>`;
 if(w.step===1||!e)return top+`<div class="card narrow" style="margin:0 auto"><h1>Datos de tu empresa</h1><p class="meta" style="margin-bottom:16px">Con esto sabremos qué documentos de seguridad y salud necesitas.</p>${empForm(e)}<div class="wiz-nav" style="margin-top:18px"><button class="btn ghost" type="button" data-act="onb-cancel">Cancelar</button><button class="btn" type="submit" form="fEmp" id="bOnb1">Siguiente</button></div></div>`;
 if(w.step===2){const p=curPlan(),c=t=>p.elementos.filter(x=>x.t===t).length,names=new Set(p.zonas.map(z=>norm(z.n)));
  return top+`<div class="head"><div><h1>Dibuja tu planta</h1><p class="meta">Toca las áreas que tiene tu empresa. Después muévelas y agrega salidas y extintores.</p></div><span class="save" id="saveSt" aria-live="polite">${saveTxt()}</span></div>
  <div class="card" style="margin-bottom:14px;display:grid;gap:14px"><div class="row2" style="max-width:520px"><label class="f" for="ob-w">Ancho del local (m)<input id="ob-w" type="number" min="5" max="300" data-act="onb-size" data-f="ancho" value="${p.ancho}"></label><label class="f" for="ob-l">Largo del local (m)<input id="ob-l" type="number" min="5" max="300" data-act="onb-size" data-f="alto" value="${p.alto}"></label></div>
  <div><b>Áreas de tu empresa</b><div class="seg" style="margin-top:8px">${ZQ.map(([n])=>{const on=n!=='Otra área'&&names.has(norm(n));return `<button type="button" data-act="add-zone-n" data-v="${esc(n)}" aria-pressed="${on}" id="zq-${esc(norm(n).replace(/[^a-z]+/g,''))}">${on?'✓ ':'+ '}${esc(n)}</button>`}).join('')}</div></div></div>
  ${planEditor(p)}
  <div class="bar" style="margin-top:12px"><span class="chip ${c('salida')?'c-ok':'c-warn'}">Salidas de emergencia: ${c('salida')}</span><span class="chip ${c('extintor')?'c-ok':'c-warn'}">Extintores: ${c('extintor')}</span><span class="chip ${c('punto')?'c-ok':'c-warn'}">Punto de encuentro: ${c('punto')}</span></div>
  <div class="wiz-nav" style="margin-top:18px"><button class="btn ghost" type="button" data-act="onb-back">Atrás</button><span class="bar"><button class="lnk" type="button" data-act="onb-next">Lo haré después</button><button class="btn" type="button" data-act="onb-next" id="bOnb2">Siguiente</button></span></div>`}
 const auto=tareas(e).filter(t=>!t.mine),mine=L('tareas').filter(t=>t.eid===e.id&&!t.hecha).sort((a,b)=>String(a.creada).localeCompare(String(b.creada))),ya=new Set(mine.map(t=>norm(t.t)));
 return top+`<div class="narrow" style="margin:0 auto"><div class="card form"><h1>Tus tareas</h1>
 <div><b>Pendientes de seguridad que ya detectamos (${auto.length})</b><ul class="chkl" style="margin-top:8px">${auto.slice(0,4).map(t=>`<li><span>${esc(t.t)}</span></li>`).join('')}${auto.length>4?`<li><span class="meta">y ${auto.length-4} más</span></li>`:''}</ul><p class="note">Ya están en tu lista. Te avisaremos antes de cada vencimiento.</p></div>
 <div><b>Agrega otras tareas</b><div class="seg" style="margin-top:8px">${SUG.map(g=>{const on=ya.has(norm(g));return `<button type="button" data-act="task-sug" data-v="${esc(g)}" aria-pressed="${on}" ${on?'disabled':''}>${on?'✓ ':'+ '}${esc(g)}</button>`}).join('')}</div></div>
 ${taskForm('fTask2')}
 ${mine.length?`<div><b>Tus tareas (${mine.length})</b><ul class="chkl" style="margin-top:8px">${mine.map(t=>`<li><span>${esc(t.t)}${t.fecha?` <small class="meta">· ${fd(t.fecha)}</small>`:''}</span><button class="lnk danger" type="button" data-act="task-del" data-id="${esc(t.id)}">Quitar</button></li>`).join('')}</ul></div>`:''}
 <div class="wiz-nav"><button class="btn ghost" type="button" data-act="onb-back">Atrás</button><button class="btn" type="button" data-act="onb-done" id="bOnb3">Terminar</button></div></div></div>`}
function vInicio(){
 const e=emp();if(!e)return regEmp();
 const o=obStats(e),ts=tareas(e),pct=o.total?Math.round(o.ok/o.total*100):0,p=planOf(e.id);
 const sols=L('solicitudes').filter(s=>s.eid===e.id&&s.estado!=='realizada').sort((a,b)=>String(a.agendada||a.fecha).localeCompare(String(b.agendada||b.fecha)));
 const vacs=L('vacantes').filter(v=>v.eid===e.id&&v.estado!=='cerrada'),cs=L('candidatos').filter(c=>c.consentimiento);
 const fit=vacs.length?cs.filter(c=>vacs.some(v=>match(c,v).score>=80)).length:0;
 const auto=ts.filter(t=>!t.mine),mine=ts.filter(t=>t.mine),show=S.allTasks?auto:auto.slice(0,5);
 const li=t=>`<li><span class="dot l${t.lv}" aria-hidden="true"></span><div><b>${esc(t.t)}</b><small>${esc(t.s)}</small></div><span class="bar">${t.mine?`<button class="lnk" type="button" data-act="task-del" data-id="${esc(t.id)}" aria-label="Quitar tarea ${esc(t.t)}">Quitar</button>`:''}<button class="btn sm ${t.mine?'sec':''}" type="button" data-act="${t.a}" data-k="${esc(t.k||'')}" data-v="${esc(t.v||'')}" data-id="${esc(t.id||'')}">${esc(t.b)}</button></span></li>`;
 return `<div class="head"><div><p class="meta">${esc(e.nombre)}</p><h1>${ts.length?`Tienes ${ts.length} ${ts.length===1?'tarea pendiente':'tareas pendientes'}`:'Todo está al día'}</h1></div><button class="lnk" type="button" data-act="emp-edit" id="bEmpEdit">Datos de la empresa</button></div>
 <div class="split"><div>
  <div class="card progress"><div class="pr-top"><b>${pct} %</b><span>de tus documentos de seguridad y salud están al día</span></div><div class="meter big" role="img" aria-label="${pct} por ciento"><i style="width:${pct}%"></i></div></div>
  ${auto.length?`<ol class="tasks">${show.map(li).join('')}</ol>${auto.length>5&&!S.allTasks?`<p><button class="lnk" type="button" data-act="all-tasks">Ver las ${auto.length} tareas de seguridad</button></p>`:''}`:`<div class="done-all">${CHECK.replace('viewBox','width="36" height="36" viewBox')}<div><b>Tus documentos y tu planta están al día.</b><br><span class="meta">Te avisaremos aquí antes de que venza algo.</span></div></div>`}
  <div class="bar" style="justify-content:space-between;margin:26px 0 12px"><h2 style="margin:0">Tus tareas</h2><button class="btn sm ghost" type="button" data-act="task-new" id="bTaskNew">+ Agregar tarea</button></div>
  ${mine.length?`<ol class="tasks">${mine.map(li).join('')}</ol>`:'<p class="meta">Anota aquí lo que tu equipo tiene que hacer, como revisar extintores o hacer un simulacro.</p>'}
 </div>
 <div class="tiles">
  <a class="card tile" href="#planta"><div class="fig">${p.zonas.length?isoSVG(p,{W:700,H:394,label:'Vista 3D de la planta'}):'<div class="big-ph" style="display:grid;place-items:center;height:100%;color:var(--mut)">Aún no has dibujado tu planta</div>'}</div><div class="tx"><div><b>Mi planta</b><span>${p.zonas.length?`${p.zonas.length} áreas · ${p.elementos.filter(x=>x.t==='extintor').length} extintores`:'Dibújala en minutos'}</span></div><span class="go">Abrir →</span></div></a>
  <a class="card tile small" href="#capacitar"><div class="tx"><div><b>${sols[0]?'Próxima capacitación: '+fd(sols[0].agendada||sols[0].fecha):'Capacita a tu equipo'}</b><span>${sols[0]?esc(arr(sols[0].modulos).map(id=>VR.find(m=>m.id===id)?.t||id).join(', ')):'Con realidad virtual, en tu empresa'}</span></div><span class="go">→</span></div></a>
  <a class="card tile small" href="#contratar"><div class="tx"><div><b>${vacs.length?`${fit} ${fit===1?'persona encaja':'personas encajan'} con tus vacantes`:'Contrata talento con discapacidad'}</b><span>${vacs.length?`${vacs.length} ${vacs.length===1?'vacante abierta':'vacantes abiertas'}`:'Publica una vacante y te mostramos quién encaja'}</span></div><span class="go">→</span></div></a>
 </div></div>`;
}

/* ---------- EMPRESA · DOCUMENTOS ---------- */
function vDocs(){const e=emp();if(!e)return regEmp();
 const l=obligs(e),docs=L('documentos').filter(d=>d.eid===e.id).sort((a,b)=>String(b.fecha).localeCompare(String(a.fecha))),rk=riesgos(e.id),urg=rk.filter(r=>nivel(r)>=3).length;
 const btn=(t,a,k,id,cls='btn sm')=>`<button class="${cls}" type="button" data-act="${a}" data-k="${k}" ${id?`data-id="${esc(id)}"`:''}>${t}</button>`;
 const ORD={venc:0,pend:1,pv:2,proc:3,ok:4,na:5};const rows=[...l].sort((a,b)=>ORD[a.sit]-ORD[b.sit]).map(x=>{const d=x.tpl&&docs.find(y=>y.tpl===x.tpl);const [lab,cls]=SIT[x.sit];let main='',sec='';
  if(x.sit==='na')sec=btn('Sí aplica','ob-undo-na',x.k,'','lnk');
  else if(x.sit==='pend'){main=x.tpl?btn('Preparar','ob-build',x.k):btn('Ya lo tengo','ob-done',x.k);if(x.tpl)sec=btn('Ya lo tengo','ob-done',x.k,'','lnk')}
  else if(x.sit==='proc'){main=btn('Ya lo registré','ob-done',x.k);sec=d?btn('Ver borrador','doc-open',x.k,d.id,'lnk'):btn('Seguir preparando','ob-build',x.k,'','lnk')}
  else if(x.sit==='venc'||x.sit==='pv'){main=x.tpl?btn('Renovar','ob-build',x.k):btn('Ya lo renové','ob-done',x.k);if(x.tpl)sec=btn('Ya lo renové','ob-done',x.k,'','lnk')}
  else sec=(d?btn('Ver','doc-open',x.k,d.id,'lnk'):'')+btn('Cambiar fecha','ob-done',x.k,'','lnk');
  const when=x.venc?(x.sit==='venc'?'Venció el ':'Vence el ')+fd(x.venc):x.h;
  return `<li class="row"><div><b>${esc(x.n)}</b><small>${esc(when)}</small></div><span class="chip ${cls}">${lab}</span><div class="bar end">${sec}${main}</div></li>`}).join('');
 return `<div class="head"><div><p class="meta">${esc(e.nombre)} · ${N(e.trabajadores)} trabajadores</p><h1>Documentos de seguridad y salud</h1><p class="meta">Lo que pide el Ministerio del Trabajo a una empresa de tu tamaño.</p></div></div>
 <ul class="rows">${rows}</ul>
 <a class="card row-link" href="#riesgos"><div><b>Riesgos de tu empresa</b><span class="meta">${rk.length?`${rk.length} identificados${urg?` · ${urg} necesitan atención`:''}`:'Aún no has anotado ninguno'}</span></div><span class="btn sm">${rk.length?'Ver riesgos':'Empezar'}</span></a>
 <h2>Otros documentos útiles</h2><div class="quick">${QUICK.map(([id,t])=>`<button class="qbtn" type="button" data-act="build" data-v="${id}">${esc(t)}</button>`).join('')}</div>
 ${docs.length?`<details class="src"><summary>Documentos que ya preparaste (${docs.length})</summary><ul class="rows" style="margin-top:8px">${docs.map(d=>`<li class="row"><div><b>${esc(d.titulo)}</b><small>${fd(d.fecha)}</small></div><span></span><div class="bar end"><button class="btn sm ghost" type="button" data-act="doc-open" data-id="${esc(d.id)}">Abrir</button></div></li>`).join('')}</ul></details>`:''}
 <details class="src"><summary>¿De dónde salen estos requisitos?</summary><p>Del Reglamento de Seguridad y Salud en el Trabajo (Decreto Ejecutivo 255, Registro Oficial del 9 de mayo de 2024) y del Acuerdo Ministerial MDT-2024-196, que fija qué registra cada empresa en el SUT (la plataforma del Ministerio del Trabajo) según su número de trabajadores y cada cuánto se renueva. El comité de seguridad corresponde a centros de trabajo con 50 o más personas. Te avisamos 60 días antes de cada vencimiento. Los borradores deben revisarlos y firmarlos el responsable de seguridad y el representante legal.</p></details>`;
}
function field(f,v,e){const id='g-'+f.n;
 if(f.t==='textarea')return `<label class="f" for="${id}">${esc(f.l)}<textarea name="${f.n}" id="${id}" rows="4">${esc(v)}</textarea></label>`;
 if(f.t==='select')return `<label class="f" for="${id}">${esc(f.l)}<select name="${f.n}" id="${id}">${opt(f.o(e),v)}</select></label>`;
 if(f.t==='checks')return `<fieldset><legend>${esc(f.l)}</legend><div class="seg">${f.o(e).map(o=>`<label><input type="checkbox" name="${f.n}" value="${esc(o)}" ${arr(v).includes(o)?'checked':''}>${esc(o)}</label>`).join('')}</div></fieldset>`;
 return `<label class="f" for="${id}">${esc(f.l)}<input type="${f.t}" name="${f.n}" id="${id}" value="${esc(v)}"></label>`}
function openBuilder(tpl,ob,docId){const t=TPL.find(x=>x.id===tpl);if(!t)return;const d=docId&&S.d.documentos[docId];
 S.gen={tpl,ob:ob||null,md:d?String(d.md||''):'',doc:d?docId:null,edit:false,busy:false,vals:null,ctrl:null};renderBuilder()}
function renderBuilder(){const t=TPL.find(x=>x.id===S.gen.tpl),e=emp();if(!t||!e)return;
 if(!S.gen.md){openDlg(t.t,`<p class="meta">${esc(t.d)}</p><p style="margin:10px 0 16px">Ya usamos los datos de tu empresa, tus riesgos y tu planta. Completa lo que falta:</p><form data-form="gen" id="fGen" class="form">${t.f.map(f=>field(f,f.def?f.def(e):(f.t==='checks'?[]:''),e)).join('')}</form>`,`<button class="btn ghost" type="button" data-act="dlg-close">Cancelar</button><button class="btn" type="submit" form="fGen" id="bGen">Crear documento</button>`);return}
 const busy=S.gen.busy;
 openDlg(t.t,`<div class="review">${WARN}<span>Es un borrador. Revísalo con tu responsable de seguridad antes de firmarlo y registrarlo.</span></div>${S.gen.edit?`<label class="f" for="bMd">Texto del documento<textarea id="bMd" class="mono" data-lock="1">${esc(S.gen.md)}</textarea></label>`:`<div class="paper" id="paper">${md2html(S.gen.md)}</div>`}`,
  S.gen.edit?`<button class="btn ghost" type="button" data-act="b-editcancel">Cancelar</button><button class="btn" type="button" data-act="b-editsave">Guardar cambios</button>`:
  `${sample?`<button class="btn ghost" type="button" data-act="${busy?'b-stop':'b-ia'}">${busy?'Detener':'Mejorar redacción con IA'}</button>`:''}<button class="btn ghost" type="button" data-act="b-edit" ${busy?'disabled':''}>Editar texto</button>${downloads?`<button class="btn" type="button" data-act="b-dl" ${busy?'disabled':''}>Descargar en Word</button>`:`<button class="btn" type="button" data-act="b-copy">Copiar texto</button>`}`)}
function saveGenDoc(){const t=TPL.find(x=>x.id===S.gen.tpl),e=emp();if(!t||!e||!S.gen.md)return;if(S.gen.md.length>200000){toast('El documento es demasiado grande para guardarlo.');return}
 if(!S.gen.doc)S.gen.doc=gid();const prev=S.d.documentos[S.gen.doc]||{};put('documentos',S.gen.doc,{...prev,eid:prev.eid||e.id,tpl:t.id,titulo:t.t,md:S.gen.md,fecha:hoy(),estado:prev.estado||'borrador',autor:S.uid})}

/* ---------- EMPRESA · RIESGOS ---------- */
function vRiesgos(){const e=emp();if(!e)return regEmp();
 const rows=riesgos(e.id).sort((a,b)=>nivel(b)-nivel(a)),urg=rows.filter(r=>nivel(r)>=3).length,cnt={};rows.forEach(r=>{cnt[r.p+r.c]=(cnt[r.p+r.c]||0)+1});
 const heat=`<div class="heat" role="table" aria-label="Mapa de calor"><div></div>${Object.values(CONSP).map(c=>`<div class="ax">${c}</div>`).join('')}${['A','M','B'].map(p=>`<div class="ax">${PROBP[p]}</div>${Object.keys(CONS).map(c=>{const n=NIV[p][c];return `<div class="hc" style="background:${NIVELES[n].c};color:${NIVELES[n].t}">${cnt[p+c]||0}<small>${NIVP[n]}</small></div>`}).join('')}`).join('')}</div>`;
 return `<a class="back" href="#documentos">← Documentos</a><div class="head"><div><h1>Riesgos de tu empresa</h1><p class="meta">${rows.length?(urg?`${urg} de ${rows.length} necesitan atención pronto`:`${rows.length} riesgos anotados, ninguno alto`):'Anota lo que podría lastimar a alguien en tu empresa'}</p></div><button class="btn" type="button" data-act="risk-new" id="bRiskNew">+ Agregar riesgo</button></div>
 ${rows.length?`<div class="grid g2">${rows.map(r=>`<article class="card risk"><div class="bar">${lvlP(nivel(r))}<span class="meta">${esc(r.area)}</span></div><h3>${esc(r.peligro)}</h3><p class="meta">${esc(RTP[r.tipo]||r.tipo)}</p><p><b>Qué haremos:</b> ${esc(r.control||'Falta decidirlo')}</p>${r.resp||r.plazo?`<p class="meta">${r.resp?'Responsable: '+esc(r.resp):''}${r.resp&&r.plazo?' · ':''}${r.plazo?'Hasta el '+fd(r.plazo):''}</p>`:''}<div class="bar" style="margin-top:auto"><button class="btn sm ghost" type="button" data-act="risk-edit" data-id="${esc(r.id)}">Editar</button><button class="lnk danger" type="button" data-act="risk-del" data-id="${esc(r.id)}" aria-label="Eliminar ${esc(r.peligro)}">Eliminar</button></div></article>`).join('')}</div>`:`<div class="card" style="text-align:center;padding:32px"><p>Empieza por lo más evidente: máquinas, químicos, cargas pesadas, caídas.</p><button class="btn" type="button" data-act="risk-new">Agregar el primer riesgo</button></div>`}
 ${rows.length?`<details class="src"><summary>Ver mapa de calor (vista técnica)</summary>${heat}</details><p style="margin-top:14px"><button class="btn ghost" type="button" data-act="build" data-v="matriz">Descargar la matriz de riesgos</button></p>`:''}`;
}
function dlgRisk(e,r){const v=r||{p:'M',c:'D',tipo:'Mecánico'};const zs=planOf(e.id).zonas;
 openDlg(r?'Editar riesgo':'Nuevo riesgo',`<form data-form="riesgo" id="fRisk" class="form" data-id="${esc(r?.id||'')}">
 <label class="f" for="rk-pel">¿Qué podría pasar?<input id="rk-pel" name="peligro" required value="${esc(v.peligro)}" placeholder="Ej.: cortes con la cuchilla de la cortadora"></label>
 <div class="row2"><label class="f" for="rk-area">¿Dónde?<input id="rk-area" name="area" required value="${esc(v.area)}" list="rk-zl" placeholder="Ej.: área de corte"><datalist id="rk-zl">${zs.map(z=>`<option value="${esc(z.n)}">`).join('')}</datalist></label>
 <label class="f" for="rk-tipo">¿De qué tipo es?<select id="rk-tipo" name="tipo">${opt(RTIPOS.map(t=>[t,RTP[t]]),v.tipo)}</select></label></div>
 <fieldset><legend>¿Qué tan probable es?</legend><div class="seg">${Object.entries(PROBP).map(([k,l])=>`<label><input type="radio" name="p" value="${k}" ${v.p===k?'checked':''}>${l}</label>`).join('')}</div></fieldset>
 <fieldset><legend>Si pasa, ¿qué tan grave sería?</legend><div class="seg">${Object.entries(CONSP).map(([k,l])=>`<label><input type="radio" name="c" value="${k}" ${v.c===k?'checked':''}>${l}</label>`).join('')}</div></fieldset>
 <p>Nivel del riesgo: <span id="rkLv">${lvlP(NIV[v.p][v.c])}</span></p>
 <label class="f" for="rk-ctl">¿Qué haremos para evitarlo?<textarea id="rk-ctl" name="control" rows="2" placeholder="Ej.: instalar una guarda y usar guantes anticorte">${esc(v.control)}</textarea></label>
 <div class="row2"><label class="f" for="rk-resp">¿Quién se encarga?<input id="rk-resp" name="resp" value="${esc(v.resp)}"></label><label class="f" for="rk-plazo">¿Hasta cuándo?<input id="rk-plazo" type="date" name="plazo" value="${esc(v.plazo)}"></label></div></form>`,
 `<button class="btn ghost" type="button" data-act="dlg-close">Cancelar</button><button class="btn" type="submit" form="fRisk">Guardar</button>`)}

/* ---------- EMPRESA · MI PLANTA ---------- */
const pmode=()=>S.tool==='walk'?'recorrer':S.v3d?'3d':'plano';
const saveTxt=()=>S.dirty?'Guardando…':`${CHECK} Cambios guardados`;
function vPlanta(){const e=emp();if(!e)return regEmp();const p=curPlan(),al=checks(p).filter(c=>c.alert),cur=pmode(),empty=!p.zonas.length&&!p.elementos.length;
 return `<div class="head"><div><p class="meta">${esc(e.nombre)}</p><h1>Mi planta</h1></div><div class="bar"><span class="save" id="saveSt" aria-live="polite">${saveTxt()}</span><div class="seg big" role="group" aria-label="Cómo ver la planta">${[['plano','Plano'],['3d','3D'],['recorrer','Recorrer']].map(([k,l])=>`<button type="button" data-act="pmode" data-v="${k}" aria-pressed="${k===cur}" id="pm-${k}">${l}</button>`).join('')}</div></div></div>
 ${S.cmp?`<div class="alert" style="background:var(--sel);border-color:transparent"><span><b>Comparando con cómo estaba el ${fdt(S.d.versiones[S.cmp]?.fecha)}</b></span><button class="btn sm" type="button" data-act="cmp-end">Terminar</button></div>`:al.length&&cur!=='recorrer'?`<div class="alert"><span>${WARN}<b>${al.length} ${al.length===1?'lugar queda lejos':'lugares quedan lejos'} de un extintor o de una salida.</b></span><button class="btn sm ${S.showAl?'':'sec'}" type="button" data-act="show-al" aria-pressed="${S.showAl}" id="bShowAl">${S.showAl?'Ocultar':'Mostrar en el plano'}</button></div>`:''}
 ${planEditor(p)}`}
function planEditor(p){const cur=pmode(),empty=!p.zonas.length&&!p.elementos.length;return `<div class="ins"><div class="planbox" id="planBox" style="--ar:${cur==='plano'?((p.ancho+2)/(p.alto+2)).toFixed(3):'1.25'}"><div class="cv" id="planCv"></div>${empty?'<div style="position:absolute;left:0;right:0;top:44%;text-align:center;color:var(--mut);pointer-events:none;padding:0 16px">Tu planta está vacía. Empieza con “+ Área”.</div>':''}
 ${cur!=='plano'?`<div class="ovl l"><button type="button" data-act="rot" data-d="-1" aria-label="Girar a la izquierda">⟲</button><button type="button" data-act="rot" data-d="1" aria-label="Girar a la derecha">⟳</button></div>`:''}
 ${cur==='recorrer'?`<div class="ovl r dpad" role="group" aria-label="Caminar"><span></span><button type="button" data-act="mv" data-d="up" aria-label="Adelante">↑</button><span></span><button type="button" data-act="mv" data-d="left" aria-label="Izquierda">←</button><button type="button" data-act="mv" data-d="down" aria-label="Atrás">↓</button><button type="button" data-act="mv" data-d="right" aria-label="Derecha">→</button></div><div class="hud" id="hud"></div>`:''}</div>
 <aside class="card side-sec" id="insSide">${plSide(p)}</aside></div>`}
const distLi=(l,n,u,none)=>`<li><span>${l}: <b style="white-space:nowrap">${n?esc(n.n)+' a '+nf(n.d)+' m':none}</b></span><span class="chip ${!n||n.d>u?'c-bad':'c-ok'}">${!n||n.d>u?'Lejos':'Bien'}</span></li>`;
function walkInfo(){const p=S.plan;if(!p||!S.avatar)return '';const av=S.avatar,z=zoneAt(p,av),ne=nearest(av,p.elementos.filter(x=>x.t==='extintor')),ns=nearest(av,p.elementos.filter(x=>x.t==='salida'));
 return `<ul class="chkl"><li><span>Estás en: <b>${esc(z?z.n:'un pasillo o afuera')}</b></span></li>${distLi('Salida más cercana',ns,p.umbral.salida,'ninguna')}${distLi('Extintor más cercano',ne,p.umbral.extintor,'ninguno')}</ul>`}
function plSide(p){const cur=pmode();
 if(S.cmp){const v=S.d.versiones[S.cmp],df=v?diff(v,p):[];return `<h3>Qué cambió</h3>${df.length?`<ul class="chkl">${df.map(d=>`<li><span>${esc(d.txt)}</span><span class="chip ${d.t==='add'?'c-ok':d.t==='del'?'c-bad':'c-info'}">${{add:'Nuevo',del:'Retirado',mov:'Movido',mod:'Cambio'}[d.t]}</span></li>`).join('')}</ul>`:'<p class="meta">No hay diferencias.</p>'}<p class="note">En el plano, lo que estaba antes aparece con línea punteada.</p>`}
 if(cur==='recorrer')return `<h3>Recorre tu planta</h3><p>Camina con las flechas o tocando el piso.</p><div id="walkInfo">${walkInfo()}</div>`;
 const s=S.sel,z=s&&s.k==='z'&&p.zonas.find(x=>x.id===s.id),el=s&&s.k==='e'&&p.elementos.find(x=>x.id===s.id);
 if(z||el){const o=z||el,pt=z?{x:z.x+z.w/2,y:z.y+z.h/2}:el,fs=fotosDe(o.id);
  const ne=nearest(pt,p.elementos.filter(x=>x.t==='extintor'&&x.id!==o.id)),ns=nearest(pt,p.elementos.filter(x=>x.t==='salida'&&x.id!==o.id));
  return `<button class="lnk" type="button" data-act="desel" id="bDesel" style="justify-self:start">← Listo</button>
  <h3>${z?'Área':esc(ET[el.t][0])}</h3>
  <label class="f" for="pz-n">Nombre<input id="pz-n" data-lock="1" data-act="p-f" data-f="n" value="${esc(o.n)}"></label>
  ${z?`<div class="row2"><label class="f" for="pz-w">Ancho (m)<input id="pz-w" type="number" step="0.5" min="1" data-lock="1" data-act="p-f" data-f="w" value="${z.w}"></label><label class="f" for="pz-h">Largo (m)<input id="pz-h" type="number" step="0.5" min="1" data-lock="1" data-act="p-f" data-f="h" value="${z.h}"></label></div>`:(cur==='plano'?'<p class="note">Arrástralo en el plano hasta su lugar.</p>':'')}
  <ul class="chkl">${el&&el.t==='salida'?'':distLi('Salida más cercana',ns,p.umbral.salida,'ninguna')}${el&&el.t==='extintor'?'':distLi('Extintor más cercano',ne,p.umbral.extintor,'ninguno')}</ul>
  <div><b>Fotos${fs.length?' ('+fs.length+')':''}</b>${fs.length?`<div class="thumbs" style="margin-top:8px">${fs.map(f=>`<button type="button" data-act="foto-ver" data-id="${esc(f.id)}" aria-label="Ver foto del ${esc(fd(f.fecha))}"><img src="${f.src}" alt=""></button>`).join('')}</div>`:''}<div><label class="btn ghost sm" style="margin-top:8px">${fs.length?'Agregar más fotos':'Agregar fotos'}<input type="file" accept="image/*" multiple data-act="foto-up" data-ref="${esc(o.id)}" hidden></label></div></div>
  <button class="lnk danger" type="button" data-act="p-del" style="justify-self:start">Eliminar ${z?'esta área':'este elemento'}</button>`}
 return `<h3>Agregar a la planta</h3><button class="btn wide" type="button" data-act="add-zone" id="bAddZone">+ Área</button>
  <div class="addgrid">${Object.entries(ET).map(([k,v])=>`<button type="button" data-act="add-el" data-v="${k}" id="ae-${k}">${sym(k,30)}<span>${esc(v[0])}</span></button>`).join('')}</div>
  <p class="note">Toca un área o un elemento del plano para cambiarlo o subir fotos.</p>
  <div class="bar"><button class="lnk" type="button" data-act="hist">Historial de cambios</button><button class="lnk" type="button" data-act="pl-cfg">Tamaño y distancias</button></div>`}
function plan2D(p,bw=900,bh=560){
 const A=p.ancho,B=p.alto,ppm=Math.min(bw/(A+2),bh/(B+2)),fs=Math.max(.3,Math.min(13/ppm,(Math.max(A,B*1.45)+2)/45)),es=fs*1.9,sel=S.sel||{};
 const al=S.showAl?new Set(checks(p).filter(c=>c.alert).map(c=>c.id)):new Set(),fot=new Set(L('fotos').filter(f=>f.eid===S.eid).map(f=>f.ref));
 let g='';for(let x=0;x<=A;x++)g+=`<line x1="${x}" y1="0" x2="${x}" y2="${B}" class="${x%5?'g1':'g5'}"/>`;for(let y=0;y<=B;y++)g+=`<line x1="0" y1="${y}" x2="${A}" y2="${y}" class="${y%5?'g1':'g5'}"/>`;
 let s=`<svg viewBox="-1 -1 ${A+2} ${B+2}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plano de la planta"><rect x="0" y="0" width="${A}" height="${B}" fill="var(--bg)" stroke="var(--mut)" stroke-width="1" vector-effect="non-scaling-stroke"/>${g}<g font-size="${fs}">`;
 p.zonas.forEach((z,i)=>{const on=sel.k==='z'&&sel.id===z.id;s+=`<g data-z="${esc(z.id)}" style="cursor:${S.v3d?'pointer':'move'}"><rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" fill="${ZC[i%ZC.length]}" fill-opacity=".5" stroke="${on?'var(--blue)':'var(--ink)'}" stroke-width="${on?3.5:1.4}" vector-effect="non-scaling-stroke"/>${al.has(z.id)?`<rect x="${z.x+.15}" y="${z.y+.15}" width="${z.w-.3}" height="${z.h-.3}" fill="none" stroke="var(--red)" stroke-width="3" stroke-dasharray="8 5" vector-effect="non-scaling-stroke"/>`:''}<text x="${z.x+fs*.45}" y="${z.y+fs*1.25}" class="zl">${esc(z.n)}</text><text x="${z.x+fs*.45}" y="${z.y+fs*2.3}" class="za" font-size="${fs*.82}">${nf(z.w*z.h,0)} m²${fot.has(z.id)?' · con fotos':''}</text>${on?`<rect data-h="${esc(z.id)}" x="${z.x+z.w-fs*.8}" y="${z.y+z.h-fs*.8}" width="${fs*1.6}" height="${fs*1.6}" rx="${fs*.3}" fill="var(--blue)" stroke="var(--bg)" stroke-width="2" vector-effect="non-scaling-stroke" style="cursor:nwse-resize"><title>Arrastra para cambiar el tamaño</title></rect>`:''}</g>`});
 if(S.cmp){const v=S.d.versiones[S.cmp];if(v){const cz=Object.fromEntries(p.zonas.map(z=>[z.id,z])),ce=Object.fromEntries(p.elementos.map(x=>[x.id,x]));
  for(const z of (Array.isArray(v.zonas)?v.zonas:[])){const c=cz[z.id];if(!c||c.x!==N(z.x)||c.y!==N(z.y)||c.w!==N(z.w)||c.h!==N(z.h))s+=`<rect x="${N(z.x)}" y="${N(z.y)}" width="${N(z.w)}" height="${N(z.h)}" fill="none" stroke="${c?'var(--mut)':'var(--red)'}" stroke-width="2" stroke-dasharray="6 4" vector-effect="non-scaling-stroke" pointer-events="none"/>`}
  for(const x of (Array.isArray(v.elementos)?v.elementos:[])){const c=ce[x.id];if(!c)s+=`<g pointer-events="none"><circle cx="${N(x.x)}" cy="${N(x.y)}" r="${es*.6}" fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/><path d="M${N(x.x)-es*.35} ${N(x.y)-es*.35}l${es*.7} ${es*.7}m0 ${-es*.7}l${-es*.7} ${es*.7}" stroke="var(--red)" stroke-width="2" vector-effect="non-scaling-stroke"/></g>`;
   else if(Math.hypot(c.x-N(x.x),c.y-N(x.y))>.05)s+=`<g pointer-events="none"><circle cx="${N(x.x)}" cy="${N(x.y)}" r="${es*.5}" fill="none" stroke="var(--mut)" stroke-width="2" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/><line x1="${N(x.x)}" y1="${N(x.y)}" x2="${c.x}" y2="${c.y}" stroke="var(--mut)" stroke-width="2" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/></g>`}}}
 for(const el of p.elementos){const on=sel.k==='e'&&sel.id===el.id;s+=`<g data-e="${esc(el.id)}" style="cursor:move">${al.has(el.id)?`<circle cx="${el.x}" cy="${el.y}" r="${es*.95}" fill="none" stroke="var(--red)" stroke-width="3" vector-effect="non-scaling-stroke"/>`:''}${on?`<circle cx="${el.x}" cy="${el.y}" r="${es*.85}" fill="var(--sel)" stroke="var(--blue)" stroke-width="3" vector-effect="non-scaling-stroke"/>`:''}${S.pulse===el.id?`<circle class="pulse" cx="${el.x}" cy="${el.y}" r="${es*1.1}" fill="none" stroke="var(--blue)" vector-effect="non-scaling-stroke"/>`:''}<use href="#s-${el.t}" x="${el.x-es/2}" y="${el.y-es/2}" width="${es}" height="${es}"/><text x="${el.x}" y="${el.y+es*.5+fs*.85}" text-anchor="middle" class="el" font-size="${fs*.72}">${esc(el.n)}</text></g>`}
 return s+'</g></svg>'}
function drawPlan(){const cv=$('#planCv');if(!cv||!S.plan)return;const bw=cv.clientWidth||900,bh=cv.clientHeight||560;
 cv.innerHTML=S.v3d?isoSVG(S.plan,{rot:S.rot,W:bw,H:bh,avatar:S.tool==='walk'?S.avatar:null,near:S.tool==='walk',sel:S.sel,store:true}):plan2D(S.plan,bw,bh);
 const h=$('#hud');if(h&&S.avatar){const p=S.plan,av=S.avatar,ne=nearest(av,p.elementos.filter(x=>x.t==='extintor')),ns=nearest(av,p.elementos.filter(x=>x.t==='salida'));h.innerHTML=`<span class="${!ns||ns.d>p.umbral.salida?'al':''}">Salida: ${ns?nf(ns.d)+' m':'ninguna'}</span><span class="${!ne||ne.d>p.umbral.extintor?'al':''}">Extintor: ${ne?nf(ne.d)+' m':'ninguno'}</span>`}
 const w=$('#walkInfo');if(w)w.innerHTML=walkInfo();updSave()}
const updSave=()=>{const st=$('#saveSt');if(st)st.innerHTML=saveTxt()};
const paintSide=()=>{const sd=$('#insSide');if(sd&&S.plan)sd.innerHTML=plSide(S.plan)};
let saveT=0;
function markDirty(){S.dirty=true;S.planEid=S.eid;updSave();clearTimeout(saveT);saveT=setTimeout(savePlan,1200)}
function savePlan(){clearTimeout(saveT);if(!S.dirty||!S.plan||!S.planEid)return;const eid=S.planEid;
 const vs=L('versiones').filter(v=>v.eid===eid),last=vs.reduce((m,v)=>String(v.fecha)>m?String(v.fecha):m,''),prev=S.d.planos[eid];
 if(prev&&(!last||Date.now()-new Date(last).getTime()>12*3600e3)){const c=cleanPlan(prev);put('versiones',gid(),{eid,fecha:new Date().toISOString(),nota:'Cómo estaba antes de los cambios del '+fd(hoy()),autor:S.uid,zonas:c.zonas,elementos:c.elementos})}
 put('planos',eid,{...S.plan,actualizado:hoy()});S.dirty=false;updSave()}
const flushPlan=()=>{if(S.dirty)savePlan()};
function freeSpot(p,w,h){for(let y=0;y+h<=p.alto;y++)for(let x=0;x+w<=p.ancho;x++)if(!p.zonas.some(z=>x<z.x+z.w&&x+w>z.x&&y<z.y+z.h&&y+h>z.y))return {x,y};const y=p.alto;p.alto=Math.min(300,p.alto+h+1);return {x:0,y}}
function freePt(p,b){for(let r=0;r<12;r++)for(let k=0;k<(r?8:1);k++){const a=k*Math.PI/4,x=Math.max(.5,Math.min(p.ancho-.5,b.x+Math.cos(a)*r*1.5)),y=Math.max(.5,Math.min(p.alto-.5,b.y+Math.sin(a)*r*1.5));if(!p.elementos.some(e=>Math.hypot(e.x-x,e.y-y)<1.6))return {x:snap(x,.25),y:snap(y,.25)}}return {x:snap(b.x,.25),y:snap(b.y,.25)}}
function bindPlan(){const box=$('#planBox');if(!box)return;
 box.addEventListener('pointerdown',ev=>{if(ev.button>0||ev.target.closest('.ovl'))return;const p=S.plan,pt0=svgPt(ev);if(!pt0)return;const pt=clampP(pt0),t=ev.target.closest('[data-h],[data-e],[data-z]');
  if(S.tool==='walk'){S.avatar={x:snap(pt.x,.25),y:snap(pt.y,.25)};drawPlan();return}
  if(S.cmp)return;S.pulse=null;
  if(t&&t.dataset.h&&!S.v3d)S.drag={k:'h',id:t.dataset.h,moved:false};
  else if(t&&t.dataset.e){const el=p.elementos.find(x=>x.id===t.dataset.e);if(!el)return;S.sel={k:'e',id:el.id};if(!S.v3d)S.drag={k:'e',id:el.id,dx:pt.x-el.x,dy:pt.y-el.y,moved:false}}
  else if(t&&t.dataset.z){const z=p.zonas.find(x=>x.id===t.dataset.z);if(!z)return;S.sel={k:'z',id:z.id};if(!S.v3d)S.drag={k:'z',id:z.id,dx:pt.x-z.x,dy:pt.y-z.y,moved:false}}
  else S.sel=null;
  if(S.drag)box.setPointerCapture(ev.pointerId);drawPlan();paintSide()});
 box.addEventListener('pointermove',ev=>{if(!S.drag)return;const pt0=svgPt(ev);if(!pt0)return;const pt=clampP(pt0),p=S.plan,d=S.drag;
  if(d.k==='e'){const el=p.elementos.find(x=>x.id===d.id);if(!el)return;el.x=snap(pt.x-d.dx,.25);el.y=snap(pt.y-d.dy,.25)}
  else if(d.k==='z'){const z=p.zonas.find(x=>x.id===d.id);if(!z)return;z.x=Math.max(0,Math.min(p.ancho-z.w,snap(pt.x-d.dx)));z.y=Math.max(0,Math.min(p.alto-z.h,snap(pt.y-d.dy)))}
  else if(d.k==='h'){const z=p.zonas.find(x=>x.id===d.id);if(!z)return;z.w=Math.max(1,snap(pt.x-z.x));z.h=Math.max(1,snap(pt.y-z.y))}
  d.moved=true;markDirty();cancelAnimationFrame(bindPlan.r);bindPlan.r=requestAnimationFrame(drawPlan)});
 const up=()=>{if(S.drag){const m=S.drag.moved;S.drag=null;if(m){drawPlan();paintSide()}}};
 box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up)}
function moveKey(dx,dy){const p=S.plan;if(!p)return false;
 if(S.tool==='walk'){if(!S.avatar)S.avatar={x:p.ancho/2,y:p.alto/2};let u=dx,v=dy;for(let i=0;i<S.rot;i++){const t=u;u=v;v=-t}S.avatar=clampP({x:S.avatar.x+u*.5,y:S.avatar.y+v*.5});drawPlan();return true}
 if(S.sel&&!S.v3d){const o=S.sel.k==='e'?p.elementos.find(x=>x.id===S.sel.id):p.zonas.find(x=>x.id===S.sel.id);if(!o)return false;o.x=Math.max(0,o.x+dx*.5);o.y=Math.max(0,o.y+dy*.5);markDirty();drawPlan();clearTimeout(moveKey.t);moveKey.t=setTimeout(paintSide,400);return true}
 return false}
function dlgHist(){const vs=L('versiones').filter(v=>v.eid===S.eid).sort((a,b)=>String(b.fecha).localeCompare(String(a.fecha)));
 openDlg('Historial de cambios',`<p class="meta">Guardamos cómo estaba tu planta antes de cada día de cambios.</p><ul class="chkl" style="margin:12px 0">${vs.map(v=>`<li><span><b>${fdt(v.fecha)}</b><br><small>${esc(v.nota)}</small></span><span class="bar"><button class="btn sm" type="button" data-act="cmp" data-id="${esc(v.id)}">Comparar con hoy</button><button class="lnk" type="button" data-act="restore" data-id="${esc(v.id)}">Volver a esta versión</button></span></li>`).join('')||'<li>Todavía no hay versiones guardadas.</li>'}</ul>
 <form data-form="version" id="fVer" class="form"><label class="f" for="ver-n">Guardar cómo está ahora <small>Opcional: escribe qué cambió</small><input id="ver-n" name="nota" placeholder="Ej.: se reubicó el extintor de costura"></label></form>`,`<button class="btn ghost" type="button" data-act="dlg-close">Cerrar</button><button class="btn" type="submit" form="fVer">Guardar versión</button>`)}
function dlgCfg(){const p=S.plan;openDlg('Tamaño y distancias',`<form data-form="plcfg" id="fCfg" class="form"><div class="row2"><label class="f" for="cf-a">Ancho del terreno (m)<input id="cf-a" name="ancho" type="number" min="5" max="300" value="${p.ancho}"></label><label class="f" for="cf-l">Largo del terreno (m)<input id="cf-l" name="alto" type="number" min="5" max="300" value="${p.alto}"></label></div>
 <div class="row2"><label class="f" for="cf-e">Distancia máxima a un extintor (m)<input id="cf-e" name="uext" type="number" min="1" value="${p.umbral.extintor}"></label><label class="f" for="cf-s">Distancia máxima a una salida (m)<input id="cf-s" name="usal" type="number" min="1" value="${p.umbral.salida}"></label></div>
 <p class="note">Son valores de alerta internos. Ajústalos a lo que pida el Cuerpo de Bomberos de tu ciudad. Las distancias se miden en línea recta.</p></form>`,`<button class="btn ghost" type="button" data-act="dlg-close">Cancelar</button><button class="btn" type="submit" form="fCfg">Guardar</button>`)}

/* ---------- EMPRESA · CONTRATAR (y Talento para ACT) ---------- */
function candCard(c,m,link,vid){return `<article class="card cand"><div class="ch"><div class="av" aria-hidden="true">${revealed(c)?esc(ini(c.nombre)):'··'}</div><div><h3>${esc(candName(c))}</h3><p class="meta">${esc(c.titular||'')} · ${esc(c.ciudad||'')}</p></div></div>
 ${m?`<div><div class="sc"><b>${m.score} %</b><span>${scLbl(m.score,m)}</span></div><div class="meter" role="img" aria-label="${m.score} por ciento"><i style="width:${m.score}%;background:${scCol(m.score)}"></i></div></div>`:''}
 <div class="tags">${chips(arr(c.modalidad))}${c.mostrarTipo?chips(arr(c.tipos),'c-info'):''}</div><p class="sk">${esc(arr(c.habilidades).slice(0,3).join(' · '))}</p>
 <div class="bar" style="margin-top:auto"><button class="btn sm ghost" type="button" data-act="cand-ver" data-id="${esc(c.id)}" data-vac="${esc(vid||'')}">Ver perfil</button>${vid?(link?`<span class="chip c-ok">${link.tipo==='invitacion'?'Invitada':'Se postuló'}</span>`:`<button class="btn sm" type="button" data-act="invitar" data-id="${esc(c.id)}" data-vac="${esc(vid)}" id="inv-${esc(c.id)}">Invitar</button>`):''}</div></article>`}
function peopleRes(vac){const q=norm(S.q),ps=L('postulaciones');
 let cs=L('candidatos').filter(c=>c.consentimiento).filter(c=>!q||norm([c.titular,arr(c.habilidades).join(' '),c.ciudad,revealed(c)?c.nombre:''].join(' ')).includes(q)).map(c=>({c,m:vac?match(c,vac):null}));
 if(vac)cs.sort((a,b)=>b.m.score-a.m.score);
 if(!cs.length)return '<p class="meta">No encontramos personas con esa búsqueda.</p>';
 return `<div class="grid g3">${cs.map(({c,m})=>candCard(c,m,vac&&ps.find(p=>p.cand===c.id&&p.vac===vac.id),vac&&vac.estado!=='cerrada'?vac.id:'')).join('')}</div>`}
const peopleBlock=vac=>`<label class="f" for="tq-q" style="max-width:420px;margin-bottom:14px">Buscar por puesto o habilidad<input id="tq-q" type="search" data-act="tq" value="${esc(S.q)}" placeholder="Ej.: contabilidad, bodega"></label><div id="tRes">${peopleRes(vac)}</div>`;
function vContratar(){const isAct=S.role==='act'&&!S.ws,e=emp();if(!isAct&&!e)return regEmp();
 const vacs=L('vacantes').filter(v=>isAct||v.eid===S.eid).sort((a,b)=>(a.estado==='cerrada')-(b.estado==='cerrada')||String(b.fecha).localeCompare(String(a.fecha)));
 const sel=vacs.find(v=>v.id===S.vac)||vacs[0];S.vac=sel?sel.id:null;
 const cs=L('candidatos').filter(c=>c.consentimiento),ps=L('postulaciones'),q=isAct?null:cuota(e);
 let h=`<div class="head"><div><p class="meta">${isAct?'Bolsa de empleo de ACT':esc(e.nombre)}</p><h1>${isAct?'Talento':'Contratar talento'}</h1><p class="meta">${cs.length} personas con discapacidad buscan empleo.</p></div>${isAct?'':`<button class="btn" type="button" data-act="vac-new" id="bVacNew">+ Nueva vacante</button>`}</div>`;
 if(q&&q.aplica)h+=`<div class="card quota"><div><p class="meta" style="margin:0">Cuota de inclusión que pide la ley</p><b>${q.cuenta} de ${q.req}</b> <span class="meta">${q.gap?(q.gap===1?'· te falta 1 persona':`· te faltan ${q.gap} personas`):'· cumples la cuota'}</span></div><div class="dots" aria-hidden="true">${Array.from({length:Math.max(q.req,q.cuenta)},(_,i)=>`<i class="${i<q.cuenta?'f':''}"></i>`).join('')}</div><div class="bar"><button class="lnk" type="button" data-act="emp-edit">Actualizar mis números</button><button class="lnk" type="button" data-act="cuota-info">¿Cómo se calcula?</button></div></div>`;
 if(!vacs.length)return h+(isAct?peopleBlock(null):`<div class="card" style="text-align:center;padding:32px"><h2 style="margin-top:0">Publica tu primera vacante</h2><p class="meta">Cuéntanos qué pide el puesto y te mostramos a las personas que encajan.</p><p><button class="btn" type="button" data-act="vac-new">Publicar vacante</button></p></div><h2>Personas que buscan empleo</h2>${peopleBlock(null)}`);
 h+=`<h2 style="margin-top:6px">${isAct?'Vacantes':'Tus vacantes'}</h2><div class="vchips" role="group" aria-label="Vacantes">${vacs.map(v=>{const n=ps.filter(p=>p.vac===v.id).length;return `<button type="button" data-act="vac-sel" data-id="${esc(v.id)}" aria-pressed="${v.id===S.vac}" id="vs-${esc(v.id)}"><b>${esc(v.titulo)}</b><small>${isAct?esc(empName(v.eid))+' · ':''}${v.estado==='cerrada'?'Cerrada':n?n+(n===1?' persona interesada':' personas interesadas'):'Abierta'}</small></button>`}).join('')}</div>
 <div class="bar" style="margin:8px 0"><span class="meta">${esc(sel.ciudad||'')}${arr(sel.modalidad).length?' · '+esc(arr(sel.modalidad).join(', ')):''}</span><button class="lnk" type="button" data-act="vac-edit" data-id="${esc(sel.id)}">Editar vacante</button><button class="lnk" type="button" data-act="vac-toggle" data-id="${esc(sel.id)}">${sel.estado==='cerrada'?'Volver a abrir':'Cerrar vacante'}</button></div>`;
 const mine=ps.filter(p=>p.vac===sel.id).sort((a,b)=>String(b.fecha).localeCompare(String(a.fecha)));
 if(mine.length)h+=`<h2>Personas interesadas</h2><ul class="rows">${mine.map(p=>{const c=S.d.candidatos[p.cand]?{...S.d.candidatos[p.cand],id:p.cand}:null,m=c?match(c,sel):null;return `<li class="row"><div><b>${c?esc(candName(c)):'Perfil retirado'}</b><small>${p.tipo==='invitacion'?'La invitaste':'Se postuló'} el ${fd(p.fecha)}${m?' · encaja '+m.score+' %':''}</small></div><select data-act="post-estado" data-id="${esc(p.id)}" aria-label="Estado">${opt(EPOST,p.estado)}</select><div class="bar end">${c?`<button class="btn sm ghost" type="button" data-act="cand-ver" data-id="${esc(c.id)}" data-vac="${esc(sel.id)}">Ver perfil</button>`:''}</div></li>`}).join('')}</ul>`;
 return h+`<h2>Personas que encajan con “${esc(sel.titulo)}”</h2>`+peopleBlock(sel)}
function candDetail(c,vac){const m=vac?match(c,vac):null;
 return `<div class="ch" style="margin-bottom:12px"><div class="av">${revealed(c)?esc(ini(c.nombre)):'··'}</div><div><h3>${esc(candName(c))}</h3><p class="meta">${esc(c.titular||'')} · ${esc(c.ciudad||'')} · puede empezar ${c.disponibilidad==='Inmediata'?'ya mismo':'en '+esc(c.disponibilidad||'—')}</p></div></div>
 ${revealed(c)?'':`<div class="review">${WARN}<span>Perfil reservado: verás su nombre cuando se postule o acepte tu invitación.</span></div>`}
 <p><b>Experiencia:</b> ${esc(c.experiencia||'—')}</p><p><b>Formación:</b> ${esc(c.educacion||'—')}</p>
 <div class="tags" style="margin:10px 0">${chips(arr(c.habilidades))}</div>
 <p><b>Le ayuda a trabajar mejor:</b> ${esc(arr(c.ajustes).join(', ')||'No indicó')}</p>
 ${c.mostrarTipo?`<p><b>Discapacidad que decidió contar:</b> ${esc(arr(c.tipos).join(', '))}${c.detalle?'. '+esc(c.detalle):''}</p>`:''}
 ${m?`<h3 style="margin-top:16px">Encaje con “${esc(vac.titulo)}”: ${m.score} %</h3><ul class="chkl" style="margin-top:8px">${m.rows.filter(r=>r.d!=='no').map(r=>`<li><span>${esc(r.l)} <small class="meta">(el puesto lo pide ${r.d==='frecuente'?'mucho':'a veces'})</small></span><span class="chip ${{ok:'c-ok',ajuste:'c-info',conversar:'c-warn',barrera:'c-bad'}[r.r]}">${{ok:'Sin problema',ajuste:'Con un ajuste',conversar:'Conversar ajuste',barrera:'Difícil'}[r.r]}</span></li>`).join('')}</ul>`:''}`}
function dlgVac(){const w=S.wiz,d=w.data,st=['El puesto','Lo que pide el puesto','Lo que puedes ofrecer'];
 let b=`<div class="wiz-top"><span class="meta">Paso ${w.step+1} de 3 · ${st[w.step]}</span><div class="meter"><i style="width:${(w.step+1)/3*100}%"></i></div></div><form data-form="vac" id="fVac" class="form">`;
 if(w.step===0)b+=`<label class="f" for="vc-t">¿Qué puesto quieres cubrir?<input id="vc-t" name="titulo" required value="${esc(d.titulo)}" placeholder="Ej.: auxiliar contable"></label><div class="row2"><label class="f" for="vc-c">Ciudad<input id="vc-c" name="ciudad" value="${esc(d.ciudad)}"></label><label class="f" for="vc-s">Sueldo<input id="vc-s" name="salario" value="${esc(d.salario||'A convenir')}"></label></div><fieldset><legend>Modalidad</legend><div class="seg">${MODS.map(m=>`<label><input type="checkbox" name="modalidad" value="${m}" ${arr(d.modalidad).includes(m)?'checked':''}>${m}</label>`).join('')}</div></fieldset><label class="f" for="vc-d">¿Qué hará la persona? <small>Opcional</small><textarea id="vc-d" name="descripcion" rows="3">${esc(d.descripcion)}</textarea></label>`;
 if(w.step===1)b+=`<p class="meta" style="margin:0">¿Cuánto pide el puesto cada actividad?</p>${DIMS.map(([k,l])=>`<div class="q"><div><b id="vq-${k}">${esc(l)}</b><label class="chk" style="padding:2px 0"><input type="checkbox" name="adapta" value="${k}" ${arr(d.adapta).includes(k)?'checked':''}> <small>Podemos adaptarlo</small></label></div><div class="seg" role="radiogroup" aria-labelledby="vq-${k}">${DEMO_.map(([v,t])=>`<label><input type="radio" name="d-${k}" value="${v}" ${(d.demandas?.[k]||'no')===v?'checked':''}>${t}</label>`).join('')}</div></div>`).join('')}`;
 if(w.step===2)b+=`<fieldset><legend>¿Qué puedes ofrecer para que la persona trabaje cómoda?</legend><div class="seg">${AJ.map(a=>`<label><input type="checkbox" name="accesibilidad" value="${esc(a)}" ${arr(d.accesibilidad).includes(a)?'checked':''}>${esc(a)}</label>`).join('')}</div></fieldset>`;
 openDlg(w.id?'Editar vacante':'Nueva vacante',b+'</form>',`${w.step?'<button class="btn ghost" type="submit" form="fVac" data-dir="back" formnovalidate>Atrás</button>':'<button class="btn ghost" type="button" data-act="dlg-close">Cancelar</button>'}<button class="btn" type="submit" form="fVac" data-dir="next" id="bVacNext">${w.step<2?'Siguiente':w.id?'Guardar cambios':'Publicar vacante'}</button>`)}

/* ---------- EMPRESA · CAPACITAR ---------- */
const SOLTXT=s=>({recibida:'Recibimos tu solicitud. Te contactaremos pronto.',cotizada:'Te enviamos la propuesta por correo.',agendada:'Agendada para el '+fd(s.agendada||s.fecha)+'.',realizada:'Realizada.'}[s.estado]||'Recibida.');
function vCapacitar(){const e=emp();if(!e)return regEmp();const ss=L('solicitudes').filter(s=>s.eid===e.id).sort((a,b)=>String(b.creado).localeCompare(String(a.creado)));
 return `<div class="card vr-hero"><div><p style="opacity:.85;margin:0 0 6px">${esc(e.nombre)}</p><h1>Capacita a tu equipo con realidad virtual</h1><p>Llevamos los visores a tu empresa. Tu equipo practica emergencias y tareas de riesgo sin exponerse.</p></div>${HEADSET}</div>
 ${ss.length?`<h2>Tus capacitaciones</h2><div class="grid g2">${ss.map(s=>{const i=Math.max(0,EVR.findIndex(x=>x[0]===s.estado));return `<article class="card cand"><h3>${esc(arr(s.modulos).map(id=>VR.find(m=>m.id===id)?.t||id).join(' · '))}</h3><p>${esc(SOLTXT(s))}</p><ol class="steps" aria-label="Avance">${EVR.map((x,j)=>`<li class="${j<i?'d':j===i?'c':''}">${x[1]}</li>`).join('')}</ol><p class="sk">${N(s.participantes)} personas · ${esc(s.sede||'')}</p>${s.estado==='realizada'?`<div class="bar"><button class="btn sm ghost" type="button" data-act="sol-reg" data-id="${esc(s.id)}">Preparar lista de asistencia</button></div>`:''}</article>`}).join('')}</div>`:''}
 <h2>Elige un tema</h2><div class="grid g3">${VR.map(m=>`<article class="card vr"><div class="ch"><span class="ic">${icon(m.id)}</span><div><h3>${esc(m.t)}</h3><p class="meta">${m.min} minutos por grupo</p></div></div><p>${esc(m.d)}</p><div class="tags"><span class="chip c-info">${esc(m.acc)}</span></div><div class="bar" style="margin-top:auto"><button class="btn sm" type="button" data-act="vr-open" data-id="${m.id}" id="vr-${m.id}">Solicitar</button></div></article>`).join('')}</div>`}
const estLine=(est,nm)=>nm?`Tiempo estimado: <b>${est.txt}</b> <span class="meta">· ${est.r} ${est.r===1?'grupo':'grupos'} de hasta ${est.v} personas por tema</span>`:'<span class="meta">Elige al menos un tema.</span>';
function dlgVr(sel){const e=emp();openDlg('Solicitar capacitación',`<form data-form="vr" id="fVr" class="form">
 <fieldset><legend>Temas</legend><div class="seg">${VR.map(m=>`<label><input type="checkbox" name="modulos" value="${m.id}" ${sel.includes(m.id)?'checked':''}>${esc(m.t)}</label>`).join('')}</div></fieldset>
 <div class="row2"><label class="f" for="vr-p">¿Cuántas personas?<input id="vr-p" type="number" name="participantes" min="1" max="2000" required value="20"></label><label class="f" for="vr-f">¿Qué fecha te conviene?<input id="vr-f" type="date" name="fecha" required min="${hoy()}"></label></div>
 <label class="f" for="vr-s">¿Dónde?<input id="vr-s" name="sede" required value="${esc(e?.ciudad||'')}" placeholder="Dirección de tu empresa"></label>
 <div class="row2"><label class="f" for="vr-c">Tu nombre<input id="vr-c" name="contacto" required autocomplete="name"></label><label class="f" for="vr-e">Tu correo<input id="vr-e" type="email" name="correo" required autocomplete="email"></label></div>
 <fieldset><legend>¿Alguien necesita una adaptación? <span class="hint">Opcional</span></legend><div class="seg">${['Modo sentado','Intérprete de Lengua de Señas Ecuatoriana','Subtítulos','Apoyo para baja visión'].map(a=>`<label><input type="checkbox" name="acc" value="${a}">${a}</label>`).join('')}</div></fieldset>
 <div class="est" id="vrEst">${estLine(vrEst(sel,20),sel.length)}</div>
 <p class="note">Antes de usar los visores, cada participante responde unas preguntas de salud (por ejemplo, si tiene epilepsia o se marea con facilidad). Quien no pueda usarlos hace la versión en pantalla.</p></form>`,`<button class="btn ghost" type="button" data-act="dlg-close">Cancelar</button><button class="btn" type="submit" form="fVr" id="bVr">Enviar solicitud</button>`)}

/* ---------- PERSONA CANDIDATA ---------- */
const myCand=()=>S.d.candidatos[myId()]?{...S.d.candidatos[myId()],id:myId()}:null;
function wizPerfil(me){if(!S.wiz||S.wiz.k!=='perfil')S.wiz={k:'perfil',step:0,data:me?JSON.parse(JSON.stringify(me)):{modalidad:['Presencial'],capacidades:{},ajustes:[],tipos:[],visibilidad:'empresas',habilidades:[],disponibilidad:'Inmediata'}};
 const w=S.wiz,d=w.data,st=['Tus datos','El trabajo que buscas','Tu día a día','Lo que te ayuda','Tu privacidad'],T=['¿Cómo te llamas?','¿Qué trabajo buscas?','¿Cómo te va con estas actividades?','¿Qué te ayuda a trabajar mejor?','¿Quién puede ver tu perfil?'];let b='';
 if(w.step===0)b=`<div class="row2"><label class="f" for="cp-n">Nombre completo<input id="cp-n" name="nombre" required value="${esc(d.nombre)}" autocomplete="name"></label><label class="f" for="cp-c">Ciudad donde vives<input id="cp-c" name="ciudad" required value="${esc(d.ciudad)}"></label></div>`;
 if(w.step===1)b=`<label class="f" for="cp-t">Puesto que buscas<input id="cp-t" name="titular" required value="${esc(d.titular)}" placeholder="Ej.: asistente contable"></label>
  <label class="f" for="cp-h">¿Qué sabes hacer? <small>Sepáralo con comas</small><input id="cp-h" name="habilidades" value="${esc(arr(d.habilidades).join(', '))}" placeholder="Ej.: Excel, atención al cliente"></label>
  <label class="f" for="cp-e">Tu experiencia <small>Opcional</small><textarea id="cp-e" name="experiencia" rows="3">${esc(d.experiencia)}</textarea></label>
  <fieldset><legend>¿Cómo prefieres trabajar?</legend><div class="seg">${MODS.map(m=>`<label><input type="checkbox" name="modalidad" value="${m}" ${arr(d.modalidad).includes(m)?'checked':''}>${m}</label>`).join('')}</div></fieldset>
  <fieldset><legend>¿Cuándo puedes empezar?</legend><div class="seg">${['Inmediata','15 días','30 días'].map(m=>`<label><input type="radio" name="disponibilidad" value="${m}" ${d.disponibilidad===m?'checked':''}>${m==='Inmediata'?'Ya mismo':'En '+m}</label>`).join('')}</div></fieldset>`;
 if(w.step===2)b=`<p class="meta" style="margin:0">No es un examen: sirve para mostrarte trabajos donde te vaya bien.</p><div>${DIMS.map(([k,l])=>`<div class="q"><b id="cq-${k}">${esc(l)}</b><div class="seg" role="radiogroup" aria-labelledby="cq-${k}">${CAPO.map(([v,t])=>`<label><input type="radio" name="cap-${k}" value="${v}" ${(d.capacidades?.[k]||'ok')===v?'checked':''}>${t}</label>`).join('')}</div></div>`).join('')}</div>`;
 if(w.step===3)b=`<div class="seg">${AJ.map(a=>`<label><input type="checkbox" name="ajustes" value="${esc(a)}" ${arr(d.ajustes).includes(a)?'checked':''}>${esc(a)}</label>`).join('')}</div>
  <fieldset style="margin-top:10px"><legend>¿Quieres contar qué discapacidad tienes? <span class="hint">Opcional</span></legend><div class="seg">${TIPOS.map(a=>`<label><input type="checkbox" name="tipos" value="${a}" ${arr(d.tipos).includes(a)?'checked':''}>${a}</label>`).join('')}</div>
  <label class="chk"><input type="checkbox" name="mostrarTipo" value="1" ${d.mostrarTipo?'checked':''}> Mostrarlo a las empresas</label></fieldset>`;
 if(w.step===4)b=`<div class="pick"><label><input type="radio" name="visibilidad" value="empresas" ${d.visibilidad!=='anonimo'?'checked':''}><span><b>Todas las empresas</b><small>Ven tu nombre y tu perfil.</small></span></label><label><input type="radio" name="visibilidad" value="anonimo" ${d.visibilidad==='anonimo'?'checked':''}><span><b>Perfil reservado</b><small>Ven tu perfil sin tu nombre. Lo ven solo cuando postulas o aceptas una invitación.</small></span></label></div>
  <label class="chk"><input type="checkbox" name="consent" value="1" required ${d.consentimiento||d.consent?'checked':''}><span>Acepto que ACT use mis datos, incluidos los de salud o discapacidad que decida compartir, solo para ayudarme a conseguir empleo. Puedo borrar mi perfil cuando quiera. <span class="hint">(Ley Orgánica de Protección de Datos Personales, art. 26)</span></span></label>`;
 return `<div class="narrow" style="margin:0 auto"><div class="wiz-top"><span class="meta">Paso ${w.step+1} de 5 · ${st[w.step]}</span><div class="meter"><i style="width:${(w.step+1)*20}%"></i></div></div>
 <form data-form="wiz" id="fWiz" class="card form"><h1 id="wizH" tabindex="-1">${T[w.step]}</h1>${b}
 <div class="wiz-nav">${w.step?'<button class="btn ghost" type="submit" data-dir="back" formnovalidate>Atrás</button>':(me?'<button class="btn ghost" type="button" data-act="wiz-cancel">Cancelar</button>':'<span></span>')}<button class="btn" type="submit" data-dir="next" id="bWizNext">${w.step<4?'Siguiente':'Publicar mi perfil'}</button></div></form></div>`}
function vPerfil(){const me=myCand();if(!me||(S.wiz&&S.wiz.k==='perfil'))return wizPerfil(me);
 const n=L('vacantes').filter(v=>v.estado!=='cerrada'&&match(me,v).score>=60).length;
 return `<div class="head"><div><p class="meta">Mi perfil</p><h1>${esc(me.nombre)}</h1><p class="meta">${esc(me.titular||'')} · ${esc(me.ciudad||'')}</p></div><button class="btn ghost" type="button" data-act="wiz-edit" id="bWizEdit">Editar mi perfil</button></div>
 <div class="split"><div class="card form"><div><b>Sabes hacer</b><div class="tags" style="margin-top:6px">${chips(arr(me.habilidades))||'<span class="meta">Sin indicar</span>'}</div></div><div><b>Te ayuda a trabajar mejor</b><div class="tags" style="margin-top:6px">${chips(arr(me.ajustes),'c-info')||'<span class="meta">Sin indicar</span>'}</div></div><div><b>Quién ve tu perfil</b><p class="meta">${me.visibilidad==='anonimo'?'Perfil reservado: tu nombre se muestra solo a las empresas a las que postulas.':'Todas las empresas registradas.'}</p></div></div>
 <a class="card tile small" href="#empleos"><div class="tx"><div><b>${n} ${n===1?'empleo encaja':'empleos encajan'} contigo</b><span>Míralos y postula con un clic</span></div><span class="go">Ver →</span></div></a></div>
 <p style="margin-top:20px"><button class="lnk danger" type="button" data-act="perfil-del">Borrar mi perfil</button></p>`}
function vEmpleos(){const me=myCand();if(!me)return `<div class="card narrow" style="margin:0 auto;text-align:center;padding:32px"><h1>Primero crea tu perfil</h1><p class="meta">Toma unos 3 minutos. Con él te mostramos los trabajos que mejor encajan contigo.</p><p><a class="btn" href="#perfil">Crear mi perfil</a></p></div>`;
 const ps=L('postulaciones').filter(p=>p.cand===me.id),vs=L('vacantes').filter(v=>v.estado!=='cerrada').map(v=>({v,m:match(me,v)})).sort((a,b)=>b.m.score-a.m.score);
 return `<div class="head"><div><h1>Empleos para ti</h1><p class="meta">Ordenados según cuánto encajan contigo.</p></div></div>${vs.length?`<div class="grid g2">${vs.map(({v,m})=>{const ya=ps.some(p=>p.vac===v.id);return `<article class="card cand"><p class="meta" style="margin:0">${esc(empName(v.eid))} · ${esc(v.ciudad||'')}</p><h3>${esc(v.titulo)}</h3><div><div class="sc"><b>${m.score} %</b><span>${scLbl(m.score,m)}</span></div><div class="meter"><i style="width:${m.score}%;background:${scCol(m.score)}"></i></div></div>${v.descripcion?`<p class="sk">${esc(v.descripcion)}</p>`:''}${arr(v.accesibilidad).length?`<p class="sk"><b>Ofrece:</b> ${esc(arr(v.accesibilidad).join(', '))}</p>`:''}${m.bar.length?`<p class="sk"><b>Podría costarte:</b> ${esc(m.bar.join(', ').toLowerCase())}</p>`:''}<div class="bar" style="margin-top:auto">${ya?'<span class="chip c-ok">Ya te postulaste</span>':`<button class="btn sm" type="button" data-act="postular" data-id="${esc(v.id)}" id="po-${esc(v.id)}">Postular</button>`}</div></article>`}).join('')}</div>`:'<div class="card" style="padding:28px;text-align:center"><p>Aún no hay vacantes abiertas. Vuelve pronto.</p></div>'}`}
function vMisPost(){const me=myCand();if(!me)return vEmpleos();const ps=L('postulaciones').filter(p=>p.cand===me.id).sort((a,b)=>String(b.fecha).localeCompare(String(a.fecha)));
 return `<div class="head"><div><h1>Mis postulaciones</h1></div></div>${ps.length?`<ul class="rows">${ps.map(p=>{const v=S.d.vacantes[p.vac],inv=p.tipo==='invitacion'&&p.estado==='nueva';return `<li class="row"><div><b>${esc(v?.titulo||'Vacante retirada')}</b><small>${esc(empName(p.eid))} · ${fd(p.fecha)}</small></div><span class="chip ${p.estado==='contratado'?'c-ok':inv?'c-warn':p.estado==='descartado'?'':'c-info'}">${inv?'Te invitaron':esc(PSTAT[p.estado]||'Enviada')}</span><div class="bar end">${inv?`<button class="lnk" type="button" data-act="inv-no" data-id="${esc(p.id)}">No, gracias</button><button class="btn sm" type="button" data-act="inv-ok" data-id="${esc(p.id)}">Aceptar</button>`:''}</div></li>`}).join('')}</ul>`:`<div class="card" style="padding:28px;text-align:center"><p>Todavía no te has postulado.</p><a class="btn" href="#empleos">Ver empleos para mí</a></div>`}`}

/* ---------- EQUIPO ACT ---------- */
function vClientes(){const es=L('empresas').sort((a,b)=>String(a.nombre).localeCompare(String(b.nombre))),ss=L('solicitudes'),nuevas=ss.filter(s=>s.estado==='recibida').length;
 return `<div class="head"><div><p class="meta">Equipo ACT</p><h1>Clientes</h1></div><button class="btn" type="button" data-act="emp-new">+ Nueva empresa</button></div>
 ${nuevas?`<a class="card row-link" href="#solicitudes" style="margin:0 0 16px"><div><b>${nuevas} ${nuevas===1?'solicitud nueva':'solicitudes nuevas'} de capacitación</b><span class="meta">Esperan tu respuesta</span></div><span class="btn sm">Ver</span></a>`:''}
 ${es.length?`<ul class="rows">${es.map(e=>{const o=obStats(e),pend=o.venc.length+o.pend.length;return `<li class="row"><div><b>${esc(e.nombre)}</b><small>${esc(e.ciudad||'')} · ${N(e.trabajadores)} trabajadores · ${o.ok} de ${o.total} documentos al día</small></div><span class="chip ${o.venc.length?'c-bad':o.pv.length||pend?'c-warn':'c-ok'}">${o.venc.length?o.venc.length+(o.venc.length===1?' vencido':' vencidos'):o.pv.length?o.pv.length+' por vencer':pend?pend+(pend===1?' pendiente':' pendientes'):'Al día'}</span><div class="bar end"><button class="btn sm" type="button" data-act="open-emp" data-id="${esc(e.id)}">Abrir cuenta</button></div></li>`}).join('')}</ul>`:'<p class="meta">Aún no hay empresas.</p>'}`}
function vSolicitudes(){const ss=L('solicitudes');
 const card=s=>{const ms=arr(s.modulos),est=vrEst(ms,N(s.participantes));return `<article class="card cand"><p class="meta" style="margin:0">${esc(s.empresa||empName(s.eid))}</p><h3>${esc(ms.map(id=>VR.find(m=>m.id===id)?.t||id).join(' · '))}</h3><p class="sk">${N(s.participantes)} personas · ${s.agendada?'agendada '+fd(s.agendada):'prefiere '+fd(s.fecha)} · ${esc(s.sede||'')} · ${est.txt}</p>${arr(s.acc).length||s.accTxt?`<p class="sk"><b>Adaptaciones:</b> ${esc([...arr(s.acc),s.accTxt].filter(Boolean).join(', '))}</p>`:''}<p class="sk">${esc(s.contacto||'')} · ${esc(s.correo||'')}</p>
 <label class="f">Estado<select data-act="sol-f" data-f="estado" data-id="${esc(s.id)}">${opt(EVR,s.estado)}</select></label><label class="f">Fecha agendada<input type="date" data-act="sol-f" data-f="agendada" data-id="${esc(s.id)}" value="${esc(isD(s.agendada)?s.agendada:'')}"></label><label class="f">Notas<textarea rows="2" data-lock="1" data-act="sol-f" data-f="notas" data-id="${esc(s.id)}">${esc(s.notas)}</textarea></label></article>`};
 return `<div class="head"><div><p class="meta">Equipo ACT</p><h1>Solicitudes de capacitación</h1></div></div><div class="kan">${EVR.map(([k,l])=>`<div><h3>${l} · ${ss.filter(s=>s.estado===k).length}</h3>${ss.filter(s=>s.estado===k).sort((a,b)=>String(a.agendada||a.fecha).localeCompare(String(b.agendada||b.fecha))).map(card).join('')||'<p class="meta" style="padding:4px">Ninguna</p>'}</div>`).join('')}</div>
 <div class="row2" style="max-width:420px;margin-top:20px"><label class="f" for="cfg-v">Visores disponibles<input id="cfg-v" type="number" min="1" max="100" data-act="cfg-vis" value="${visor()}"><small>Con este número estimamos grupos y tiempos.</small></label></div>`}
const VIEWS={inicio:vInicio,documentos:vDocs,riesgos:vRiesgos,planta:vPlanta,contratar:vContratar,capacitar:vCapacitar,perfil:vPerfil,empleos:vEmpleos,postulaciones:vMisPost,clientes:vClientes,solicitudes:vSolicitudes,talento:vContratar};

/* ---------- eventos ---------- */
function after(){if($('#planBox')){drawPlan();bindPlan()}}
const BOOLS=new Set(['mostrarTipo','consent']);
function collect(f,data){const fm=new FormData(f),names=[...new Set([...f.elements].map(el=>el.name).filter(Boolean))];
 for(const n of names){const el=[...f.elements].find(x=>x.name===n);
  if(n.startsWith('cap-')){(data.capacidades=data.capacidades||{})[n.slice(4)]=String(fm.get(n)||'ok');continue}
  if(n.startsWith('d-')){(data.demandas=data.demandas||{})[n.slice(2)]=String(fm.get(n)||'no');continue}
  if(el.type==='checkbox'&&BOOLS.has(n)){data[n]=!!fm.get(n);continue}
  if(el.type==='checkbox'){data[n]=fm.getAll(n).map(String);continue}
  data[n]=String(fm.get(n)??'').trim()}
 return data}
function obOf(k){const e=emp();return e?obligs(e).find(o=>o.k===k):null}
function setOb(k,patch){const e=emp();if(!e)return;const items={...(S.d.obligaciones[e.id]?.items||{})};items[k]={...(items[k]||{}),...patch};put('obligaciones',e.id,{items})}
function dlgObDone(x){openDlg(x.n,`<form data-form="obdone" id="fOb" class="form" data-k="${x.k}"><p>¿En qué fecha lo registraste en el SUT, la plataforma del Ministerio del Trabajo?</p><label class="f" for="ob-f">Fecha de registro<input id="ob-f" type="date" name="fecha" required max="${hoy()}" value="${esc(x.fecha||hoy())}"></label>${x.m?`<p class="meta">Te avisaremos antes de que venza (dura ${x.m} meses).</p>`:''}</form>`,`${x.cond?`<button class="btn ghost" type="button" data-act="ob-na" data-k="${x.k}">No aplica a mi empresa</button>`:''}<button class="btn" type="submit" form="fOb">Guardar</button>`)}
async function dl(md,name){if(!downloads){toast('Las descargas no están disponibles aquí.');return}
 const fn=String(name).replace(/[\\/:*?"<>|]+/g,'').replace(/\s+/g,' ').trim().slice(0,120).replace(/[.\s]+$/,'')||'documento';
 try{await downloads.save({filename:fn+'.docx',data:md2docx(md)})}
 catch(err){const c=err&&err.code;if(c==='declined')return;if(c==='rate_limited')toast('Ya hay una descarga esperando confirmación.');else if(c==='unavailable'||c==='host_unavailable'){downloads=null;toast('Aquí no se pueden descargar archivos; copia el texto.');renderBuilder()}else toast('No se pudo descargar el archivo.')}}
document.addEventListener('click',async ev=>{const t=ev.target.closest('[data-act]');if(!t)return;const a=t.dataset.act,id=t.dataset.id,e=emp();
 switch(a){
 case 'home':ev.preventDefault();if(S.role)go(navFor()[0][0]);break;
 case 'role':S.role=t.dataset.v;S.ws=false;S.wiz=null;saveUI();go(navFor()[0][0]);break;
 case 'role-reset':flushPlan();S.role=null;S.ws=false;S.wiz=null;saveUI();history.replaceState(null,'',location.pathname+location.search);render();break;
 case 'big':setFs(!S.fs);saveUI();render();break;
 case 'dlg-close':closeDlg();break;
 case 'confirm-yes':{const f=S.confirm;S.confirm=null;closeDlg();if(f)f();break}
 case 'go':go(t.dataset.v);break;
 case 'go-al':S.showAl=true;S.tool='sel';S.v3d=false;S.cmp=null;go('planta');break;
 case 'all-tasks':S.allTasks=true;render();break;
 case 'task-new':dlgTask();break;
 case 'task-done':{const t2=S.d.tareas[id];if(t2){put('tareas',id,{...t2,hecha:true,hechaEl:hoy()});toast('¡Bien! Tarea completada.')}break}
 case 'task-del':{const t2=S.d.tareas[id];if(t2)confirmDlg('¿Quitar la tarea “'+String(t2.t||'')+'”?','Quitar',()=>del('tareas',id));break}
 case 'task-sug':{if(!e)break;put('tareas',gid(),{eid:e.id,t:t.dataset.v,fecha:'',resp:'',hecha:false,creada:new Date().toISOString()});toast('Tarea agregada.');break}
 case 'onb-new':S.onb={step:1,eid:null};render();window.scrollTo(0,0);break;
 case 'onb-pick':{const v=$('#onbSel')?.value;if(!v||!S.d.empresas[v])break;S.eid=v;S.picked=true;S.onb=null;saveUI();subFotos();go('inicio');break}
 case 'onb-cancel':S.onb=null;render();break;
 case 'onb-next':flushPlan();if(S.onb){S.onb.step=Math.min(3,S.onb.step+1);S.sel=null;render();window.scrollTo(0,0)}break;
 case 'onb-back':flushPlan();if(S.onb){S.onb.step=Math.max(1,S.onb.step-1);S.sel=null;render();window.scrollTo(0,0)}break;
 case 'onb-done':flushPlan();S.picked=true;S.onb=null;saveUI();go('inicio');toast('¡Tu empresa está lista! Esta es tu lista de tareas.');break;
 case 'add-zone-n':{const p=S.plan,q=ZQ.find(z=>z[0]===t.dataset.v);if(!p||!q)break;S.v3d=false;S.tool='sel';const ex=q[0]!=='Otra área'&&p.zonas.find(z=>norm(z.n)===norm(q[0]));if(ex){S.sel={k:'z',id:ex.id};render();break}
  const w=Math.min(q[1],p.ancho),h=Math.min(q[2],p.alto),sp=freeSpot(p,w,h),z={id:gid(),n:q[0]==='Otra área'?'Área '+(p.zonas.length+1):q[0],x:sp.x,y:sp.y,w,h};p.zonas.push(z);S.sel={k:'z',id:z.id};markDirty();render();document.getElementById(t.id)?.focus({preventScroll:true});break}
 case 'emp-edit':if(e)dlgEmp(e);break;
 case 'emp-new':dlgEmp(null);break;
 case 'open-emp':S.eid=id;S.ws=true;saveUI();subFotos();go('inicio');break;
 case 'ws-exit':flushPlan();S.ws=false;saveUI();go('clientes');break;
 case 'ob-main':{const x=obOf(t.dataset.k);if(!x)break;if(x.tpl&&x.sit!=='proc')openBuilder(x.tpl,x.k);else dlgObDone(x);break}
 case 'ob-build':{const x=obOf(t.dataset.k);if(x&&x.tpl)openBuilder(x.tpl,x.k);break}
 case 'ob-done':{const x=obOf(t.dataset.k);if(x)dlgObDone(x);break}
 case 'ob-na':setOb(t.dataset.k,{estado:'noaplica'});closeDlg();toast('Marcado como “no aplica”.');break;
 case 'ob-undo-na':setOb(t.dataset.k,{estado:'pendiente'});break;
 case 'build':openBuilder(t.dataset.v,null);break;
 case 'doc-open':{const d=S.d.documentos[id];if(d)openBuilder(TPL.some(x=>x.id===d.tpl)?d.tpl:'politica',null,id);break}
 case 'b-dl':{const tp=TPL.find(x=>x.id===S.gen.tpl);await dl(S.gen.md,(tp?tp.t:'documento')+' - '+(e?.nombre||''));break}
 case 'b-copy':try{await navigator.clipboard.writeText(S.gen.md);toast('Texto copiado.')}catch{toast('No se pudo copiar desde aquí.')}break;
 case 'b-edit':S.gen.edit=true;renderBuilder();break;
 case 'b-editcancel':S.gen.edit=false;renderBuilder();break;
 case 'b-editsave':{const ta=$('#bMd');if(ta)S.gen.md=ta.value;S.gen.edit=false;saveGenDoc();renderBuilder();toast('Cambios guardados.');break}
 case 'b-stop':S.gen.ctrl?.abort();break;
 case 'b-ia':{const tp=TPL.find(x=>x.id===S.gen.tpl);if(!tp||!sample||!e)break;const base=S.gen.md;S.gen.busy=true;renderBuilder();const ctrl=new AbortController();S.gen.ctrl=ctrl;
  try{const r=await sample(iaPrompt(tp,e,base),{modelTier:'default',signal:ctrl.signal,onText:({text})=>{if(text&&text!=='Thinking...'){S.gen.md=text;const p=$('#paper');if(p)p.innerHTML=md2html(text)}}});if(r&&r.text)S.gen.md=String(r.text).replace(/^```(?:markdown)?\s*|\s*```$/g,'');saveGenDoc();toast('Redacción mejorada. Revísala antes de usarla.')}
  catch(err){if(err&&err.code==='not_granted'){sample=null;toast('La mejora con IA no está disponible aquí.')}else if(err&&err.code==='rate_limited')toast('Espera un momento e inténtalo de nuevo.');else if(!ctrl.signal.aborted)toast('No se pudo mejorar con IA. Se mantiene tu borrador.');S.gen.md=base}
  S.gen.busy=false;S.gen.ctrl=null;if($('#dlg').open)renderBuilder();break}
 case 'risk-new':if(e)dlgRisk(e,null);break;
 case 'risk-edit':if(e)dlgRisk(e,riesgos(e.id).find(r=>r.id===id));break;
 case 'risk-del':if(e)confirmDlg('¿Eliminar este riesgo?','Eliminar',()=>put('riesgos',e.id,{filas:riesgos(e.id).filter(r=>r.id!==id)}));break;
 case 'pmode':{const v=t.dataset.v;S.sel=null;S.pulse=null;if(v==='plano'){S.v3d=false;S.tool='sel'}else if(v==='3d'){S.v3d=true;S.tool='sel'}else{S.v3d=true;S.tool='walk';S.cmp=null;if(!S.avatar&&S.plan){const s=S.plan.elementos.find(x=>x.t==='puesto');S.avatar=s?{x:s.x,y:s.y}:{x:S.plan.ancho/2,y:S.plan.alto/2}}}render();document.getElementById('pm-'+v)?.focus();break}
 case 'rot':S.rot=(S.rot+N(t.dataset.d)+4)%4;drawPlan();break;
 case 'mv':{const d={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[t.dataset.d];moveKey(d[0],d[1]);break}
 case 'show-al':S.showAl=!S.showAl;render();break;
 case 'add-zone':{const p=S.plan;if(!p)break;S.v3d=false;S.tool='sel';S.cmp=null;const w=Math.min(6,p.ancho),h=Math.min(5,p.alto),sp=freeSpot(p,w,h),z={id:gid(),n:'Área '+(p.zonas.length+1),x:sp.x,y:sp.y,w,h};p.zonas.push(z);S.sel={k:'z',id:z.id};markDirty();render();setTimeout(()=>{const i=$('#pz-n');if(i){i.focus({preventScroll:innerWidth<1060});i.select()}if(innerWidth<1060)$('#planBox')?.scrollIntoView({block:'center',behavior:'smooth'})},30);break}
 case 'add-el':{const p=S.plan,k=t.dataset.v;if(!p||!ET[k])break;S.v3d=false;S.tool='sel';S.cmp=null;const zs=S.sel&&S.sel.k==='z'&&p.zonas.find(z=>z.id===S.sel.id),base=zs?{x:zs.x+zs.w/2,y:zs.y+zs.h/2}:{x:p.ancho/2,y:p.alto/2},n=p.elementos.filter(x=>x.t===k).length+1,j=p.elementos.length%5-2;
  const fp=freePt(p,base);void j;const el={id:gid(),t:k,n:ET[k][1]+'-'+n,x:fp.x,y:fp.y};p.elementos.push(el);S.sel={k:'e',id:el.id};S.pulse=el.id;markDirty();render();if(innerWidth<1060)$('#planBox')?.scrollIntoView({block:'center',behavior:'smooth'});toast(ET[k][0]+' agregado: arrástralo hasta su lugar.');break}
 case 'desel':S.sel=null;S.pulse=null;drawPlan();paintSide();break;
 case 'p-del':{const p=S.plan;if(!p||!S.sel)break;if(S.sel.k==='z')p.zonas=p.zonas.filter(z=>z.id!==S.sel.id);else p.elementos=p.elementos.filter(x=>x.id!==S.sel.id);S.sel=null;markDirty();render();break}
 case 'hist':dlgHist();break;
 case 'pl-cfg':if(S.plan)dlgCfg();break;
 case 'cmp':S.cmp=id||null;S.v3d=false;S.tool='sel';S.sel=null;closeDlg();render();break;
 case 'cmp-end':S.cmp=null;render();break;
 case 'restore':{const v=S.d.versiones[id];if(!v||!S.plan)break;confirmDlg('¿Volver a esta versión? La planta quedará como estaba ese día.','Volver a esta versión',()=>{const c=cleanPlan({...S.plan,zonas:v.zonas,elementos:v.elementos});S.plan.zonas=c.zonas;S.plan.elementos=c.elementos;S.sel=null;S.cmp=null;markDirty();render();toast('Listo: la planta volvió a esa versión.')});break}
 case 'foto-ver':{const f=S.d.fotos[id];if(!f||!okSrc(f.src))break;openDlg('Foto del '+fd(f.fecha),`<img class="photo-big" src="${f.src}" alt="Foto del lugar"><label class="f" style="margin-top:12px" for="ft-n">Nota<input id="ft-n" data-act="foto-nota" data-id="${esc(id)}" value="${esc(f.nota)}" placeholder="Ej.: extintor sin señalización"></label>`,`<button class="btn ghost" type="button" data-act="foto-del" data-id="${esc(id)}">Eliminar foto</button><button class="btn" type="button" data-act="dlg-close">Cerrar</button>`);break}
 case 'foto-del':confirmDlg('¿Eliminar esta foto?','Eliminar',()=>del('fotos',id));break;
 case 'vac-new':S.wiz={k:'vac',step:0,id:null,data:{modalidad:['Presencial'],demandas:{},adapta:[],accesibilidad:[],ciudad:e?.ciudad||''}};dlgVac();break;
 case 'vac-edit':{const v=S.d.vacantes[id];if(!v)break;S.wiz={k:'vac',step:0,id,data:JSON.parse(JSON.stringify(v))};dlgVac();break}
 case 'vac-sel':S.vac=id;render();document.getElementById('vs-'+id)?.focus();break;
 case 'vac-toggle':{const v=S.d.vacantes[id];if(v){put('vacantes',id,{...v,estado:v.estado==='cerrada'?'abierta':'cerrada'});toast(v.estado==='cerrada'?'Vacante abierta de nuevo.':'Vacante cerrada.')}break}
 case 'cand-ver':{const c=S.d.candidatos[id];if(!c)break;const vid=t.dataset.vac,vac=vid&&S.d.vacantes[vid]?{...S.d.vacantes[vid],id:vid}:null,linked=vac&&L('postulaciones').some(p=>p.cand===id&&p.vac===vid);
  openDlg('Perfil',candDetail({...c,id},vac),`${vac&&!linked&&vac.estado!=='cerrada'&&S.role!=='candidato'?`<button class="btn" type="button" data-act="invitar" data-id="${esc(id)}" data-vac="${esc(vid)}">Invitar a “${esc(vac.titulo)}”</button>`:''}<button class="btn ghost" type="button" data-act="dlg-close">Cerrar</button>`);break}
 case 'invitar':{const v=S.d.vacantes[t.dataset.vac],c=S.d.candidatos[id];if(!v||!c)break;if(L('postulaciones').some(p=>p.cand===id&&p.vac===t.dataset.vac)){toast('Ya está vinculada a esta vacante.');break}
  put('postulaciones',gid(),{vac:t.dataset.vac,cand:id,eid:v.eid,tipo:'invitacion',estado:'nueva',msg:`Hola, tu perfil encaja con la vacante de ${v.titulo}. Nos gustaría conocerte.`,fecha:hoy(),revelado:false});closeDlg();toast('Invitación enviada. Te avisaremos si la acepta.');break}
 case 'cuota-info':openDlg('¿Cómo se calcula la cuota?',`<p>La Ley Orgánica de las Personas con Discapacidad (Registro Oficial, 4.º Suplemento 73, 3 de julio de 2025) pide que las empresas con 25 o más trabajadores tengan al menos un 4 % de personas con discapacidad, considerando distintos tipos de discapacidad.</p><p>Las personas sustitutas (familiares a cargo de una persona con discapacidad) pueden cubrir hasta el 25 % de esa cuota.</p><p class="note">Calculamos de forma conservadora: redondeamos la cuota hacia arriba y el tope de sustitutos hacia abajo. Confirma el criterio con el Ministerio del Trabajo.</p>`);break;
 case 'vr-open':dlgVr([id]);break;
 case 'sol-reg':{const s=S.d.solicitudes[id];if(!s)break;const m=VR.find(x=>x.id===arr(s.modulos)[0]),t2=TPL.find(x=>x.id==='capacitacion');S.gen={tpl:'capacitacion',ob:null,md:'',doc:null,edit:false,busy:false,vals:null,ctrl:null};
  openDlg(t2.t,`<p style="margin-bottom:16px">Completa los participantes y te armamos la lista para firmar.</p><form data-form="gen" id="fGen" class="form">${t2.f.map(f=>field(f,{tema:m?m.t:'Otro',fecha:isD(s.agendada)?s.agendada:hoy(),duracion:String(m?m.min:45),facilitador:'Equipo ACT',lugar:String(s.sede||'')}[f.n]??(f.def?f.def(e):''),e)).join('')}</form>`,`<button class="btn ghost" type="button" data-act="dlg-close">Cancelar</button><button class="btn" type="submit" form="fGen">Crear lista</button>`);break}
 case 'postular':{const v=S.d.vacantes[id],me=myCand();if(!v||!me)break;const doIt=()=>{put('postulaciones',gid(),{vac:id,cand:me.id,eid:v.eid,tipo:'postulacion',estado:'nueva',msg:'',fecha:hoy(),revelado:true});toast('¡Listo! Te postulaste a '+String(v.titulo||'')+'.')};
  if(me.visibilidad==='anonimo')confirmDlg('Al postular, '+empName(v.eid)+' verá tu nombre y tu perfil completo.','Postular',doIt);else doIt();break}
 case 'inv-ok':case 'inv-no':{const p=S.d.postulaciones[id];if(p)put('postulaciones',id,{...p,estado:a==='inv-ok'?'revision':'descartado',revelado:a==='inv-ok'?true:!!p.revelado});toast(a==='inv-ok'?'Aceptaste la invitación. La empresa ya puede ver tu perfil.':'Invitación rechazada.');break}
 case 'wiz-edit':S.wiz=null;S.wiz={k:'perfil',step:0,data:JSON.parse(JSON.stringify(myCand()||{}))};render();$('#wizH')?.focus();break;
 case 'wiz-cancel':S.wiz=null;S.editing=false;render();break;
 case 'perfil-del':confirmDlg('¿Borrar tu perfil? Las empresas dejarán de verlo y se retira tu consentimiento.','Borrar mi perfil',()=>{del('candidatos',myId());S.wiz=null;toast('Tu perfil fue borrado.')});break;
 }
});
document.addEventListener('change',async ev=>{const t=ev.target;
 if(t.id==='eid'){if(t.value==='__new'){t.value=S.eid||'';flushPlan();S.onb={step:1,eid:null};render();window.scrollTo(0,0);return}flushPlan();S.eid=t.value;S.sel=null;S.cmp=null;S.avatar=null;S.vac=null;S.allTasks=false;saveUI();subFotos();render();return}
 const a=t.dataset&&t.dataset.act;if(!a)return;const e=emp();
 switch(a){
 case 'onb-size':{const p=S.plan;if(!p)break;const v=Math.min(300,Math.max(5,N(t.value,p[t.dataset.f])));p[t.dataset.f]=v;markDirty();render();break}
 case 'post-estado':{const p=S.d.postulaciones[t.dataset.id];if(p)put('postulaciones',t.dataset.id,{...p,estado:t.value});break}
 case 'p-f':{const p=S.plan;if(!p||!S.sel)break;const o=S.sel.k==='z'?p.zonas.find(z=>z.id===S.sel.id):p.elementos.find(x=>x.id===S.sel.id);if(!o)break;const f=t.dataset.f;
  if(f==='n')o.n=t.value.trim().slice(0,60)||o.n;else o[f]=Math.max(1,Math.min(f==='w'?p.ancho:p.alto,N(t.value,o[f])));markDirty();drawPlan();break}
 case 'foto-up':{if(!e)break;const files=[...(t.files||[])].slice(0,8);if(!files.length)break;toast('Subiendo fotos…');let n=0;for(const f of files){try{const src=await compress(f);if(okSrc(src)){put('fotos',gid(),{eid:e.id,ref:t.dataset.ref,src,fecha:hoy(),nota:'',autor:S.uid});n++}}catch{}}toast(n?`${n} ${n===1?'foto subida':'fotos subidas'}.`:'No se pudieron leer las imágenes.');setTimeout(paintSide,50);break}
 case 'foto-nota':{const f=S.d.fotos[t.dataset.id];if(f)put('fotos',t.dataset.id,{...f,nota:t.value.slice(0,200)});break}
 case 'sol-f':{const s=S.d.solicitudes[t.dataset.id];if(s)put('solicitudes',t.dataset.id,{...s,[t.dataset.f]:t.dataset.f==='notas'?t.value.slice(0,1000):t.value});break}
 case 'cfg-vis':put('config','act',{...(S.d.config.act||{}),visores:Math.max(1,Math.min(100,Math.round(N(t.value,4))))});break;
 }
});
document.addEventListener('input',ev=>{const t=ev.target;
 if(t.closest('form[data-form]')||t.matches('[data-lock]'))S.editing=true;
 if(t.id==='tq-q'){S.q=t.value;const r=$('#tRes');if(r){const vac=S.vac&&S.d.vacantes[S.vac]&&(S.role==='act'&&!S.ws||S.d.vacantes[S.vac].eid===S.eid)?{...S.d.vacantes[S.vac],id:S.vac}:null;r.innerHTML=peopleRes(vac)}}
 const fr=t.closest('#fRisk');if(fr&&(t.name==='p'||t.name==='c')){const fm=new FormData(fr);$('#rkLv').innerHTML=lvlP(NIV[fm.get('p')]?.[fm.get('c')]??0)}
 const fv=t.closest('#fVr');if(fv){const fm=new FormData(fv),ms=fm.getAll('modulos').map(String),pt=Math.max(1,N(fm.get('participantes'),1));$('#vrEst').innerHTML=estLine(vrEst(ms,pt),ms.length)}
});
document.addEventListener('focusout',ev=>{if(ev.target.matches&&ev.target.matches('[data-lock]'))setTimeout(()=>{if(!document.activeElement?.matches?.('[data-lock]')&&!document.activeElement?.closest?.('form[data-form]')){S.editing=false;if(S.pending)render()}},0)});
document.addEventListener('submit',ev=>{const f=ev.target.closest('form[data-form]');if(!f)return;ev.preventDefault();const fm=new FormData(f),k=f.dataset.form,e=emp(),g=n=>String(fm.get(n)??'').trim(),dir=ev.submitter&&ev.submitter.dataset.dir;
 if(k!=='wiz'&&k!=='vac')S.editing=false;
 switch(k){
 case 'empresa':{const id=f.dataset.id||(norm(g('nombre')).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40)||'empresa')+'-'+gid().slice(-4),prev=S.d.empresas[id]||{};
  put('empresas',id,{...prev,nombre:g('nombre').slice(0,120),ciudad:g('ciudad').slice(0,60),actividad:g('actividad').slice(0,140),trabajadores:Math.max(1,Math.round(N(g('trabajadores'),1))),riesgo:['bajo','medio','alto'].includes(g('riesgo'))?g('riesgo'):'medio',pcd:fm.has('pcd')?Math.max(0,Math.round(N(g('pcd')))):N(prev.pcd),sustitutos:fm.has('sustitutos')?Math.max(0,Math.round(N(g('sustitutos')))):N(prev.sustitutos),ruc:prev.ruc||''});
  flushPlan();S.eid=id;saveUI();subFotos();closeDlg();if(S.onb){S.onb.eid=id;S.onb.step=2;S.sel=null;S.plan=null;render();window.scrollTo(0,0);break}toast(f.dataset.id?'Datos guardados.':'Empresa registrada.');break}
 case 'task':{if(!e)break;const tx=g('t').slice(0,140);if(!tx)break;put('tareas',gid(),{eid:e.id,t:tx,fecha:isD(g('fecha'))?g('fecha'):'',resp:g('resp').slice(0,80),hecha:false,creada:new Date().toISOString()});f.reset();closeDlg();toast('Tarea agregada.');break}
 case 'obdone':{const d=g('fecha');if(!isD(d))break;setOb(f.dataset.k,{estado:'registrado',fecha:d});closeDlg();toast('Listo, quedó al día.');break}
 case 'gen':{const tp=TPL.find(x=>x.id===S.gen.tpl);if(!tp||!e)break;const vals={_tpl:tp.id};for(const x of tp.f)vals[x.n]=x.t==='checks'?fm.getAll(x.n).map(String):String(fm.get(x.n)??'');
  S.gen.vals=vals;S.gen.md=tp.g(e,vals).join('\n');saveGenDoc();if(S.gen.ob){const x=obOf(S.gen.ob);if(x&&x.estado==='pendiente')setOb(x.k,{estado:'proceso'})}renderBuilder();toast('Listo. Lo guardamos en tus documentos.');break}
 case 'riesgo':{if(!e)break;const rows=riesgos(e.id),id=f.dataset.id||gid(),old=rows.find(x=>x.id===id)||{},area=g('area').slice(0,80),z=planOf(e.id).zonas.find(z=>norm(z.n)===norm(area));
  const r={...old,id,area,zona:z?z.id:(old.zona||''),actividad:old.actividad||'',peligro:g('peligro').slice(0,160),tipo:RTIPOS.includes(g('tipo'))?g('tipo'):'Mecánico',p:PROB[g('p')]?g('p'):'M',c:CONS[g('c')]?g('c'):'D',control:g('control').slice(0,500),resp:g('resp').slice(0,80),plazo:isD(g('plazo'))?g('plazo'):''};
  const i=rows.findIndex(x=>x.id===id);if(i>=0)rows[i]=r;else rows.push(r);put('riesgos',e.id,{filas:rows});closeDlg();toast('Riesgo guardado.');break}
 case 'version':{if(!e||!S.plan)break;flushPlan();put('versiones',gid(),{eid:e.id,fecha:new Date().toISOString(),nota:g('nota').slice(0,200)||'Guardada a mano',autor:S.uid,zonas:S.plan.zonas,elementos:S.plan.elementos});closeDlg();toast('Versión guardada.');break}
 case 'plcfg':{const p=S.plan;if(!p)break;p.ancho=Math.min(300,Math.max(5,N(g('ancho'),p.ancho)));p.alto=Math.min(300,Math.max(5,N(g('alto'),p.alto)));p.umbral.extintor=Math.max(1,N(g('uext'),p.umbral.extintor));p.umbral.salida=Math.max(1,N(g('usal'),p.umbral.salida));markDirty();closeDlg();render();break}
 case 'vac':{const w=S.wiz;if(!w||w.k!=='vac')break;collect(f,w.data);if(dir==='back'){w.step=Math.max(0,w.step-1);dlgVac();break}if(w.step<2){w.step++;dlgVac();break}
  S.editing=false;const d=w.data,eid=w.id?(S.d.vacantes[w.id]?.eid||S.eid):S.eid;if(!eid){toast('Primero elige una empresa.');break}const dem={};DIMS.forEach(([dk])=>{const v=d.demandas?.[dk];dem[dk]=['no','ocasional','frecuente'].includes(v)?v:'no'});const prev=w.id?S.d.vacantes[w.id]:{};const vid=w.id||gid();
  put('vacantes',vid,{...prev,eid,titulo:String(d.titulo||'').slice(0,100),ciudad:String(d.ciudad||'').slice(0,60),modalidad:arr(d.modalidad).filter(m=>MODS.includes(m)),descripcion:String(d.descripcion||'').slice(0,800),salario:String(d.salario||'').slice(0,60),demandas:dem,adapta:arr(d.adapta).filter(x=>DIMS.some(y=>y[0]===x)),accesibilidad:arr(d.accesibilidad).filter(x=>AJ.includes(x)),estado:prev?.estado||'abierta',fecha:prev?.fecha||hoy()});
  S.wiz=null;S.vac=vid;closeDlg();toast(w.id?'Vacante actualizada.':'Vacante publicada. Estas son las personas que encajan.');break}
 case 'vr':{if(!e)break;const ms=fm.getAll('modulos').map(String).filter(x=>VR.some(m=>m.id===x));if(!ms.length){toast('Elige al menos un tema.');break}
  put('solicitudes',gid(),{eid:e.id,empresa:e.nombre,modulos:ms,participantes:Math.max(1,Math.round(N(g('participantes'),1))),fecha:isD(g('fecha'))?g('fecha'):'',franja:'',sede:g('sede').slice(0,160),espacio:0,acc:fm.getAll('acc').map(String),accTxt:'',contacto:g('contacto').slice(0,80),cargo:'',correo:g('correo').slice(0,120),telefono:'',estado:'recibida',agendada:'',notas:'',creado:hoy()});closeDlg();toast('Solicitud enviada. Te contactaremos pronto.');window.scrollTo(0,0);break}
 case 'wiz':{const w=S.wiz;if(!w)break;collect(f,w.data);if(dir==='back'){w.step=Math.max(0,w.step-1);render();$('#wizH')?.focus();break}if(w.step<4){w.step++;render();$('#wizH')?.focus();window.scrollTo(0,0);break}
  if(!w.data.consent){toast('Necesitamos tu autorización para publicar el perfil.');break}S.editing=false;const d=w.data,caps={};DIMS.forEach(([dk])=>{const v=d.capacidades?.[dk];caps[dk]=['ok','apoyo','no'].includes(v)?v:'ok'});const prev=S.d.candidatos[myId()],hab=Array.isArray(d.habilidades)?d.habilidades:String(d.habilidades||'').split(',');
  put('candidatos',myId(),{nombre:String(d.nombre||'').slice(0,100),ciudad:String(d.ciudad||'').slice(0,60),titular:String(d.titular||'').slice(0,100),experiencia:String(d.experiencia||'').slice(0,1200),educacion:String(d.educacion||'').slice(0,140),disponibilidad:['Inmediata','15 días','30 días'].includes(d.disponibilidad)?d.disponibilidad:'Inmediata',habilidades:hab.map(s=>String(s).trim()).filter(Boolean).slice(0,15),modalidad:arr(d.modalidad).filter(m=>MODS.includes(m)),capacidades:caps,ajustes:arr(d.ajustes).filter(x=>AJ.includes(x)),tipos:arr(d.tipos).filter(x=>TIPOS.includes(x)),detalle:String(d.detalle||'').slice(0,400),mostrarTipo:!!d.mostrarTipo,visibilidad:d.visibilidad==='anonimo'?'anonimo':'empresas',consentimiento:prev?.consentimiento||{fecha:hoy(),version:'1'},actualizado:hoy()});
  S.wiz=null;toast('¡Listo! Tu perfil está publicado.');go('empleos');break}
 }
 if(S.pending&&!S.editing)render();
});
document.getElementById('dlg').addEventListener('close',()=>{if(S.wiz&&S.wiz.k==='vac')S.wiz=null;S.gen.ctrl?.abort();S.editing=false;S.confirm=null;if(S.pending)render()});
document.addEventListener('keydown',ev=>{if(!$('#planBox')||inField(ev.target)||$('#dlg').open)return;
 const k={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[ev.key];if(k){if(moveKey(k[0],k[1]))ev.preventDefault();return}
 if((ev.key==='Delete'||ev.key==='Backspace')&&S.sel&&!S.v3d){$('[data-act="p-del"]')?.click();ev.preventDefault()}
 if(ev.key==='Escape'&&S.sel){S.sel=null;drawPlan();paintSide()}});
function inField(t){return t&&t.closest&&t.closest('input,select,textarea,[contenteditable]')}
window.addEventListener('resize',()=>{if(!$('#planBox'))return;clearTimeout(drawPlan.t);drawPlan.t=setTimeout(drawPlan,120)});
window.addEventListener('hashchange',()=>{S.editing=false;flushPlan();route();render()});
window.addEventListener('pagehide',flushPlan);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flushPlan()});

/* ---------- arranque ---------- */
async function init(){
 const ui=LS.get('act-ui2',{});if(NAVS[ui.role])S.role=ui.role;if(ui.eid)S.eid=String(ui.eid);if(ui.fs)setFs(1);S.ws=!!ui.ws&&S.role==='act';S.picked=!!ui.picked;
 route();render();
 const use=n=>(window.claude&&typeof window.claude.use==='function')?Promise.resolve(window.claude.use(n)).catch(()=>null):Promise.resolve(null);
 const [db,user,smp,dlc]=await Promise.all([use('db'),use('user'),use('sample'),use('downloads')]);
 sample=smp||null;downloads=dlc||null;S.user=user||null;
 if(user){try{const id=await user.id();if(id)S.uid=String(id)}catch{}try{if((await user.can('data.write'))===false)S.canWrite=false}catch{}}
 if(db){S.db=db;S.mode='db';subscribe()}
 else{S.mode='local';const loc=LS.get('act-local-v1',null),base=loc&&loc.empresas?loc:seed();for(const c of [...COLS,'fotos'])S.d[c]=base[c]&&typeof base[c]==='object'?base[c]:{}}
 render();
}
init();
}
</script>
</body>
</html>
