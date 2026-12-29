/* Robot Vacuum Card — animated robot vacuum with self-wash / auto-empty base for Home Assistant.
 * The robot rests on its dock, drives out and cleans with spinning side brushes, returns, then the base washes the mop,
 * empties the dust bin and dries. Styles: futuristic, industrial, sport, retro. `demo: true` loops the whole sequence. */
const RVC_VERSION = "1.0.2";
(()=>{ if(!document.getElementById('hac-font-2')){ const l=document.createElement('link'); l.id='hac-font-2'; l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700;900&family=Rajdhani:wght@500;700&family=Righteous&display=swap'; document.head.appendChild(l); } })();

const RVC_T = {
  it:{dock:'In base',chg:'In carica',clean:'In pulizia',ret:'Rientro in base',wash:'Lavaggio mop',empty:'Svuotamento',dry:'Asciugatura',pause:'In pausa',idle:'Fermo',err:'Errore',un:'Non disponibile',
    prog:'pulito',bat:'batteria',chgL:'in carica',area:'Area',time:'Tempo',batt:'Batteria',cnt:'Pulizie',
    mb:'Spazzola',sb:'Laterale',fl:'Filtro',cw:'Pulita',dw:'Sporca',ok:'OK',low:'Bassa',miss:'Assente',full:'Piena',suc:'Aspirazione',
    start:'Avvia',pause2:'Pausa',resume:'Riprendi',home:'Torna alla base',sure:'Tocca di nuovo per confermare',map:'Mappa',
    lv:{quiet:'Silenzioso',silent:'Silenzioso',gentle:'Delicato',standard:'Standard',balanced:'Bilanciato',medium:'Medio',strong:'Forte',turbo:'Turbo',max:'Max',max_plus:'Max+'},
    rooms:['Soggiorno','Cucina','Corridoio','Camera']},
  en:{dock:'Docked',chg:'Charging',clean:'Cleaning',ret:'Returning',wash:'Washing mop',empty:'Emptying bin',dry:'Drying mop',pause:'Paused',idle:'Idle',err:'Error',un:'Unavailable',
    prog:'done',bat:'battery',chgL:'charging',area:'Area',time:'Time',batt:'Battery',cnt:'Cleans',
    mb:'Main brush',sb:'Side brush',fl:'Filter',cw:'Clean',dw:'Dirty',ok:'OK',low:'Low',miss:'Missing',full:'Full',suc:'Suction',
    start:'Start',pause2:'Pause',resume:'Resume',home:'Return to dock',sure:'Tap again to confirm',map:'Map',
    lv:{quiet:'Quiet',silent:'Silent',gentle:'Gentle',standard:'Standard',balanced:'Balanced',medium:'Medium',strong:'Strong',turbo:'Turbo',max:'Max',max_plus:'Max+'},
    rooms:['Living room','Kitchen','Hallway','Bedroom']}
};
/* Optional sensors: config key -> auto-detected id ('%' = the vacuum's object id), and vacuum attributes used as fallback */
const RVC_E = {battery:'sensor.%_battery_level',progress:'sensor.%_cleaning_progress',room:'sensor.%_current_room',area:'sensor.%_cleaned_area',time:'sensor.%_cleaning_time',
  main_brush:'sensor.%_main_brush_left',side_brush:'sensor.%_side_brush_left',filter:'sensor.%_filter_left',clean_water:'sensor.%_clean_water_tank_status',
  dirty_water:'sensor.%_dirty_water_tank_status',wash_base:'sensor.%_self_wash_base_status',auto_empty:'sensor.%_auto_empty_status',count:'sensor.%_cleaning_count',
  suction:'select.%_suction_level',error:'sensor.%_error',map:'camera.%_map'};
const RVC_A = {battery:['battery_level','battery'],progress:['cleaning_progress'],area:['cleaned_area'],time:['cleaning_time'],main_brush:['main_brush_left'],
  side_brush:['side_brush_left'],filter:['filter_left'],clean_water:['clean_water_tank_status'],dirty_water:['dirty_water_tank_status'],auto_empty:['auto_empty_status'],count:['cleaning_count']};

const RVC_S = {
  futuristic:{acc:'#00E5FF',tx:'#dff8ff',mu:'#8fb6cc',er:'#FF4D6D',f:'Orbitron,"Segoe UI",Roboto,sans-serif',n:'Orbitron,ui-monospace,Menlo,monospace',
    bg:'radial-gradient(120% 90% at 0% 0%,#00E5FF22 0%,transparent 55%),linear-gradient(160deg,#060d1f,#0a1530 60%,#050a18)',
    deco:'background:repeating-linear-gradient(0deg,#ffffff06 0 1px,transparent 1px 18px),repeating-linear-gradient(90deg,#ffffff06 0 1px,transparent 1px 18px)',
    bd:'1px solid #00E5FF66',r:'18px',sh:'0 0 14px #00E5FF2a',sha:'0 0 26px #00E5FF55',
    pc:{dock:'#5CFFB0',clean:'#00E5FF',ret:'#C77DFF',wash:'#4DA6FF',empty:'#FFB547',dry:'#FF8A3D',pause:'#FFD84A',idle:'#dff8ff',err:'#FF4D6D',un:'#6f8aa3'},
    tk:{c:'#00E5FFb0',d:'#C77DFF99',fr:'#00E5FF99',bg:'#02060f',cap:'#00E5FF66',r:4},
    css:`ha-card::after{content:"";position:absolute;left:0;right:0;height:40%;top:-40%;background:linear-gradient(180deg,transparent,#00E5FF10,transparent);animation:rvScan 5s linear infinite;pointer-events:none}
@keyframes rvScan{to{top:110%}}
.ph{text-shadow:0 0 12px var(--pc)}
.tl{background:#00E5FF0d;border:1px solid #00E5FF33;border-radius:8px}.tl b,.it b{color:#effdff}
.ft{background:#00E5FF08;border:1px solid #00E5FF26;border-radius:12px}
.bt{border:1.5px solid #00E5FF;color:#00E5FF;background:#00E5FF14;box-shadow:0 0 10px #00E5FF55,inset 0 0 10px #00E5FF22;border-radius:10px}
.bt.b2{border-color:#C77DFF;color:#C77DFF;background:#C77DFF14;box-shadow:0 0 10px #C77DFF55,inset 0 0 10px #C77DFF22}
.mp{border:1px solid #00E5FF55;color:#00E5FF;border-radius:8px;background:#00E5FF0d}
.rc b{color:#f2fdff;text-shadow:0 0 12px var(--pc)}`},
  industrial:{acc:'#E0A800',tx:'#f3e7c4',mu:'#c2b48e',er:'#ff3b30',f:'"Arial Black","Arial Bold",Arial,sans-serif',n:'"Courier New",Courier,monospace',
    bg:'linear-gradient(160deg,#4a4d52,#2c2e32 60%,#1f2023)',
    deco:'background:'+['14px 14px','calc(100% - 14px) 14px','14px calc(100% - 14px)','calc(100% - 14px) calc(100% - 14px)'].map(p=>`radial-gradient(circle at ${p},#9a9ea6 0 3px,#3a3c40 3.5px 4.5px,transparent 5px)`).join(',')+',repeating-linear-gradient(90deg,#ffffff05 0 2px,transparent 2px 6px)',
    bd:'3px solid #6b6e74',r:'10px',sh:'0 4px 16px #0009',sha:'0 4px 16px #0009,0 0 18px #E0A80044',
    pc:{dock:'#9BD35A',clean:'#E0A800',ret:'#f3e7c4',wash:'#5aa0e6',empty:'#ffb000',dry:'#FF6A2A',pause:'#E0A800',idle:'#f3e7c4',err:'#ff3b30',un:'#8d8778'},
    tk:{c:'#3a7cc4',d:'#8a6a3a',fr:'#c4c8ce',bg:'#141414',cap:'url(#gbs)',r:2},
    css:`ha-card{padding:16px 20px 22px}
.hz{position:absolute;left:0;right:0;bottom:0;height:7px;background:repeating-linear-gradient(-45deg,#E0A800 0 10px,#111 10px 20px);background-size:28px 7px;animation:rvHz 1s linear infinite}
.act .hz{display:block}@keyframes rvHz{to{background-position:28px 0}}
.nm,.ph{text-shadow:0 1px 0 #000}.hd{padding:0 10px}
.tl{background:#1b1c1f;border:2px solid #0d0d0e;border-radius:4px;box-shadow:inset 0 1px 0 #ffffff12}.tl b,.it b{color:#ffb000}
.ft{background:repeating-linear-gradient(90deg,#ffffff05 0 2px,transparent 2px 5px),linear-gradient(#3a3c40,#2a2c30);border:1px solid #111;border-radius:5px;box-shadow:inset 0 1px 0 #ffffff1c,0 2px 5px #0009}
.bt{border:2px solid #1a1a1a;color:#1a1a1a;background:linear-gradient(#f0d27a,#b88a2a);box-shadow:inset 0 1px 0 #fff8,0 2px 0 #000a;border-radius:6px}
.bt.b2{background:linear-gradient(#e0474c,#a01216);color:#fff;text-shadow:0 1px 0 #0008}
.mp{background:#1b1c1f;color:#E0A800;border:1px solid #000;border-radius:3px}
.rc b{color:#ffb000;background:#0d0d0d;border:1px solid #000;padding:4px 6px 2px;border-radius:3px;box-shadow:inset 0 2px 4px #000;text-shadow:0 0 6px #ffb00080;font-size:20px;font-weight:700}
.rc em{color:#E0A800;position:absolute;bottom:15px;font-size:6.5px;letter-spacing:.8px;margin:0}`},
  sport:{acc:'#FF2A2A',tx:'#ffffff',mu:'#b4b4b4',er:'#FF2A2A',f:'Rajdhani,"Segoe UI",Roboto,sans-serif',n:'Orbitron,ui-monospace,Menlo,monospace',
    bg:'linear-gradient(135deg,#151515,#0a0a0a)',
    deco:'background:repeating-linear-gradient(45deg,#ffffff07 0 4px,transparent 4px 8px),repeating-linear-gradient(-45deg,#00000040 0 4px,transparent 4px 8px),linear-gradient(180deg,transparent 0 calc(100% - 16px),#FF2A2A calc(100% - 16px) calc(100% - 12px),transparent calc(100% - 12px) calc(100% - 8px),#FF6A00 calc(100% - 8px) calc(100% - 5px),transparent calc(100% - 5px))',
    bd:'1px solid #FF2A2A88',r:'14px',sh:'0 0 14px #FF2A2A2a',sha:'0 0 24px #FF2A2A66',
    pc:{dock:'#22DD5F',clean:'#FF2A2A',ret:'#FF6A00',wash:'#2A8CFF',empty:'#FFB000',dry:'#FF8A00',pause:'#FFD000',idle:'#ffffff',err:'#FF2A2A',un:'#7a7a7a'},
    tk:{c:'#2A8CFF',d:'#a0703a',fr:'#ffffffaa',bg:'#0a0a0a',cap:'#FF2A2A',r:2},
    css:`ha-card{padding-bottom:28px}
.nm{font-size:14px}.ph{font-size:22px;font-style:italic;text-shadow:0 0 10px var(--pc)}.rm{font-size:14px}
.tl{background:linear-gradient(135deg,#ffffff12,#ffffff04);border-left:3px solid #FF2A2A;border-radius:3px;transform:skewX(-8deg)}.tl>*{transform:skewX(8deg)}
.tl b{font-style:italic;color:#fff}.it b{font-style:italic}.tl em,.it em{font-size:10.5px;letter-spacing:1px}
.ft{background:linear-gradient(135deg,#ffffff0d,#ffffff03);border:1px solid #ffffff14;border-radius:6px}
.bt{border:none;color:#fff;background:linear-gradient(135deg,#FF2A2A,#FF6A00);transform:skewX(-12deg);border-radius:4px;box-shadow:0 0 12px #FF2A2A66;font-size:15px}
.bt>*{transform:skewX(12deg)}.bt.b2{background:#1c1c1c;box-shadow:inset 0 0 0 1.5px #FF6A00;color:#FF6A00}
.mp{background:#ffffff0d;color:#FF6A00;transform:skewX(-12deg);border-radius:3px;font-size:12px}
.rc b{font-style:italic;color:#fff;text-shadow:0 0 10px #FF2A2A}.rc em{font-size:9px}`},
  retro:{acc:'#2a9d8f',tx:'#3d2b1f',mu:'#7a6450',er:'#d1342f',f:'Righteous,"Trebuchet MS",sans-serif',n:'Righteous,"Trebuchet MS",sans-serif',
    bg:'linear-gradient(165deg,#f3e9d2,#e6d9bb)',
    deco:'background:linear-gradient(180deg,#fbfcfd 0,#c9ccd1 2px,#9ea3ab 4px,#e4e6ea 6px,transparent 6px),radial-gradient(120% 80% at 100% 0%,#ffffff66,transparent 60%)',
    bd:'2px solid #c9ccd1',r:'22px',sh:'0 10px 24px #3d2b1f45,0 2px 5px #3d2b1f26,inset 0 1px 0 #fff',sha:'0 10px 24px #3d2b1f45,0 2px 5px #3d2b1f26,inset 0 1px 0 #fff,0 0 0 1px #2a9d8f66',
    pc:{dock:'#2f7d4f',clean:'#1f8577',ret:'#b3741f',wash:'#3d7ea6',empty:'#a0581c',dry:'#d05a3e',pause:'#b3741f',idle:'#3d2b1f',err:'#d1342f',un:'#9a8670'},
    tk:{c:'#3d7ea6',d:'#8a5a3a',fr:'#9ea3ab',bg:'#fffaf0',cap:'url(#gcr)',r:7},
    css:`ha-card{padding-top:16px}.nm,.ph,.rm,.tl em,.it em,.rc em{font-weight:400}
.tl{background:#fffaf0;border:1.5px solid #d9c9a3;border-radius:12px;box-shadow:inset 0 -2px 0 #efe3c8}
.ft{background:#fffaf0b0;border:1.5px solid #d9c9a3;border-radius:16px;box-shadow:inset 0 -2px 0 #efe3c8}
.bt{border:2px solid #c9ccd1;color:#fffaf0;background:linear-gradient(#36b2a3,#22867a);box-shadow:inset 0 1px 0 #ffffff66,0 3px 0 #1b6b61,0 6px 10px #3d2b1f33;border-radius:999px;font-weight:400;text-shadow:0 1px 0 #0003}
.bt.b2{background:linear-gradient(#f08a6e,#d0573a);box-shadow:inset 0 1px 0 #ffffff66,0 3px 0 #a8432b,0 6px 10px #3d2b1f33}
.mp{background:#efe3c8;color:#6b5442;border-radius:999px;border:1px solid #d9c9a3;font-weight:400}
.rc{justify-content:flex-end;padding-bottom:7px}.rc b{font-size:15px;font-weight:400}.rc b svg{width:17px;height:17px}.rc em{font-size:7px;margin-top:2px}
.un .sc{filter:grayscale(.8) brightness(.96)}`}
};

/* ---- small helpers ---- */
const rvEsc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rvHas=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const rvNk=s=>s==null?'':String(s).toLowerCase().trim().replace(/[\s-]+/g,'_');
const rvCap=s=>{ s=String(s==null?'':s).replace(/_/g,' '); return s.charAt(0).toUpperCase()+s.slice(1); };
const rvName=s=>{ s=String(s||'').replace(/\s+/g,' ').trim(); const w=s.split(' '),h=w.length/2;
  return w.length>1&&w.length%2===0&&w.slice(0,h).join(' ').toLowerCase()===w.slice(h).join(' ').toLowerCase()?w.slice(0,h).join(' '):s; };
const rvXY=(r,a)=>{ const d=a*Math.PI/180; return [(r*Math.sin(d)).toFixed(2),(-r*Math.cos(d)).toFixed(2)]; };
const rvArc=(r,a0,a1)=>{ const p=rvXY(r,a0),q=rvXY(r,a1); return `M${p[0]} ${p[1]}A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${q[0]} ${q[1]}`; };
const rvTk=(r1,r2,n,a0,st)=>{ let d=''; for(let i=0;i<n;i++){ const p=rvXY(r1,a0+i*st),q=rvXY(r2,a0+i*st); d+=`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`; } return d; };
const rvMix=t=>`rgb(255,${Math.round(42+64*t)},${Math.round(42*(1-t))})`;
/* motion along a polyline (constant speed) */
const rvPoly=pts=>{ let L=0; const c=[0]; for(let i=1;i<pts.length;i++){ L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]); c.push(L); } return {pts,c,L}; };
const rvAt=(P,f)=>{ const d=Math.max(0,Math.min(1,f))*P.L; let i=1; while(i<P.c.length-1&&P.c[i]<d) i++;
  const a=P.pts[i-1],b=P.pts[i]||a,s=P.c[i]-P.c[i-1],t=s>0?(d-P.c[i-1])/s:1; return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]; };
const rvKf=(n,P)=>`@keyframes ${n}{${P.pts.map((p,i)=>`${P.L?(P.c[i]/P.L*100).toFixed(2):i?100:0}%{transform:translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)}`).join('')}}`;

/* Scene geometry (viewBox 320 x 190): dock spot, lawn-mower route, way back */
const RV_D=[56,143],RV_R1=[150,160],RV_FL=['clean','pause','idle','err','ret'],RV_ST=['wash','empty','dry'];
const RV_PATH=rvPoly([[142,167],[286,167],[286,154],[142,154],[142,141],[286,141],[286,128],[142,128],[142,167]]);
const RV_PD='M142 167H286V154H142V141H286V128H142V167';
const RV_SEQ=[['dock',2],['clean',11],['ret',4],['wash',4],['empty',4],['dry',3]];
const RV_DIRT=(()=>{ let s=11,o=''; const r=()=>(s=(s*9301+49297)%233280)/233280;
  for(let i=0;i<48;i++){ const x=132+r()*164,y=120+r()*56,k=r(); o+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${k<.18?2.3:1.2}" ry="${k<.18?1.2:.7}"/>`; } return o; })();

const RV_I={
  bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  drop:'<path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z"/>',
  fan:'<path d="M12 10.4c-.6-4 .4-7.4 3.4-7.4 2.2 0 3 2.2 1.2 4.2zM13.6 12c4-.6 7.4.4 7.4 3.4 0 2.2-2.2 3-4.2 1.2zM12 13.6c.6 4-.4 7.4-3.4 7.4-2.2 0-3-2.2-1.2-4.2zM10.4 12c-4 .6-7.4-.4-7.4-3.4 0-2.2 2.2-3 4.2-1.2z"/><circle cx="12" cy="12" r="1.9"/>',
  heat:'<path d="M7 20c-2-3 2-5 0-8s2-5 0-8M12 20c-2-3 2-5 0-8s2-5 0-8M17 20c-2-3 2-5 0-8s2-5 0-8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  ok:'<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>',
  dots:'<circle cx="5" cy="12" r="2.4"/><circle cx="12" cy="12" r="2.4"/><circle cx="19" cy="12" r="2.4"/>',
  pause:'<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>',
  play:'<path d="M8 5v14l11-7z"/>',
  home:'<path d="M12 3 2 12h3v8h5v-6h4v6h5v-8h3z"/>',
  warn:'<path d="M12 2 1 21h22zM11 9v6h2V9zm0 8v2h2v-2z" fill-rule="evenodd"/>',
  pin:'<path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.6A2.6 2.6 0 1 1 12 6.4a2.6 2.6 0 0 1 0 5.2z"/>',
  map:'<path d="M9 3 3 5.3v15.6l6-2.3 6 2.3 6-2.3V3l-6 2.3zm0 2.2 6 2.3v11.2l-6-2.3z" fill-rule="evenodd"/>',
  mb:'<rect x="-7.5" y="-3.6" width="15" height="7.2" rx="3.6"/><path d="M-3.6-3.6l2 7.2M.6-3.6l2 7.2M4.6-3.2l1.4 5"/>',
  sb:'<path d="M0 0V-7.6M0 0l6.6 3.8M0 0l-6.6 3.8"/><circle r="1.7"/>',
  fl:'<rect x="-6.6" y="-5.6" width="13.2" height="11.2" rx="1.6"/><path d="M-2.2-5.6v11.2M2.2-5.6v11.2M-6.6 0h13.2"/>'
};

/* Shapes for the base windows (tanks and dust bin) */
const rR=(x,y,w,h,r)=>a=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${a}/>`;
const rE=(cx,cy,r)=>a=>`<circle cx="${cx}" cy="${cy}" r="${r}" ${a}/>`;
const rP=(x,y,w,h)=>a=>`<path d="M${x+4} ${y}h${w-4}l-4 ${h}h-${w-4}z" ${a}/>`;
const rvWin=(id,sh,b,f,col,cls,fr)=>{ const y=(b[1]+b[3]*(1-f)).toFixed(1);
  return `<clipPath id="${id}">${sh('')}</clipPath>${sh(`fill="${fr.bg}"`)}<g clip-path="url(#${id})">${f>0?`<g class="lv ${cls}"><rect x="${b[0]-3}" y="${y}" width="${b[2]+6}" height="${(b[3]*f+3).toFixed(1)}" fill="${col}"/><rect x="${b[0]-3}" y="${y}" width="${b[2]+6}" height="1.3" fill="#fff" opacity=".5"/></g>`:''}<path d="M${(b[0]+b[2]*.35).toFixed(1)} ${b[1]-2}l-${(b[2]*.3).toFixed(1)} ${(b[3]*.9).toFixed(1)}" stroke="#fff" stroke-opacity=".16" stroke-width="3"/></g>${sh(fr.st)}`; };
/* Robot drawn around (0,0) = centre of its top: shadow, side brushes, body band, top, deco, LED, lidar turret */
const rvBr=(c,x)=>`<g transform="translate(${x} 12) scale(1 .42)"><g class="sb${x>0?' r':''}"><path d="M0 0V-12M0 0l10.4 6M0 0l-10.4 6" stroke="${c}" stroke-width="1.9" stroke-linecap="round"/><circle r="2.7" fill="${c}"/></g></g>`;
const rvBot=k=>`<ellipse cy="15" rx="34" ry="7" fill="#000" opacity="${k.so||.32}"/>${rvBr(k.br,-24)}${rvBr(k.br,24)}<path d="M-30 0v8a30 11 0 0 0 60 0V0z" fill="${k.band}"/>${k.bump}<ellipse rx="30" ry="11" fill="${k.top}" ${k.rim}/>${k.deco}<ellipse class="led" cy="6.6" rx="2.7" ry="1.1" fill="${k.led}"/>${k.tur}`;
const RV_TUR=(s,t,a)=>`<path d="M-8.5-8v5a8.5 3.2 0 0 0 17 0v-5z" fill="${s}"/><ellipse cy="-8" rx="8.5" ry="3.2" fill="${t}" ${a}/>`;
const RV_BUMP=(s,w,a='')=>`<path d="M-30 4a30 11 0 0 0 60 0" fill="none" stroke="${s}" stroke-width="${w}" ${a}/>`;
const RV_PLAT='M14 142H98L110 162H2Z';

/* ---- the four scenes: floor, base station, robot ---- */
const RVC_P = {
  futuristic:{
    defs:'<linearGradient id="sfb" x2="0" y2="1"><stop offset="0" stop-color="#11284f"/><stop offset="1" stop-color="#050b1a"/></linearGradient><linearGradient id="sff" gradientUnits="userSpaceOnUse" x1="0" y1="112" x2="0" y2="190"><stop offset="0" stop-color="#020611"/><stop offset="1" stop-color="#0b1d3c"/></linearGradient><pattern id="sfp" width="20" height="10" patternUnits="userSpaceOnUse" patternTransform="translate(0 112) skewX(-42)"><path d="M0 .5H20M.5 0V10" stroke="#00E5FF" stroke-opacity=".22" fill="none"/></pattern><radialGradient id="srt" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#1f4682"/><stop offset="1" stop-color="#071228"/></radialGradient>',
    fl:'<rect y="112" width="320" height="78" fill="url(#sff)"/><rect y="112" width="320" height="78" fill="url(#sfp)"/><path d="M0 112.5H320" stroke="#00E5FF" stroke-opacity=".55" class="ng"/>',
    tr:['url(#sff)','url(#sfp)'],sh:'#00E5FF',so:.08,dirt:'#7f9bb5',ic:'#00E5FF',wa:'#4DA6FF',du:'#C77DFF',ht:'#FF8A3D',zc:'#8fb6cc',
    rd:'M24 146V114a10 10 0 0 1 10-10h44a10 10 0 0 1 10 10v32z',
    base:o=>{ const fr={bg:'#02060f',st:'fill="none" stroke="#00E5FF" stroke-opacity=".7"'};
      return `<rect x="16" y="12" width="80" height="136" rx="12" fill="url(#sfb)" stroke="#00E5FF" stroke-width="1.4" class="ng"/><path d="M32 16.5h48" stroke="#C77DFF" stroke-width="2" stroke-linecap="round" class="vg"/>
${rvWin('w1',rR(24,22,28,30,5),[24,22,28,30],o.lc,'#00E5FFb0','lvc',fr)}${rvWin('w2',rR(60,22,28,30,5),[60,22,28,30],o.ld,'#C77DFF99','lvd',fr)}
<rect x="30" y="57" width="52" height="16" rx="4" fill="#02060f" stroke="#00E5FF" stroke-opacity=".4"/>${o.ico}${rvWin('w3',rR(34,78,44,20,5),[34,78,44,20],o.du,'#7fa6c0aa','lvu',fr)}
<path d="${RVC_P.futuristic.rd}" fill="#02060f" stroke="#00E5FF" stroke-opacity=".35"/><path d="M36 108.5h40" stroke="${o.act?o.pc:'#123a62'}" stroke-width="2" stroke-linecap="round"${o.act?' class="pul"':''}/>
<path d="${RV_PLAT}" fill="#081733" stroke="#00E5FF" stroke-opacity=".45"/><path d="M2 162H110v3H2z" fill="#00E5FF" opacity=".75" class="ng"/>`; },
    bot:rvBot({band:'#081430',bump:RV_BUMP('#00E5FF',1.6,'class="ng"'),top:'url(#srt)',rim:'stroke="#00E5FF" stroke-opacity=".75"',deco:'<ellipse rx="22" ry="7.8" fill="none" stroke="#C77DFF" stroke-opacity=".5"/><path d="M-20-3.5a22 7.8 0 0 1 12-4" stroke="#fff" stroke-opacity=".35" fill="none" stroke-linecap="round"/>',led:'#00E5FF',br:'#7fe9ff',
      tur:RV_TUR('#1a0f33','#2b1650','stroke="#C77DFF" class="vg"')})
  },
  industrial:{
    defs:'<linearGradient id="sfb" x2="1"><stop offset="0" stop-color="#55595f"/><stop offset=".5" stop-color="#7b7f86"/><stop offset="1" stop-color="#45484d"/></linearGradient><pattern id="sbr" width="6" height="3" patternUnits="userSpaceOnUse"><path d="M0 1h6" stroke="#fff" stroke-opacity=".07"/></pattern><linearGradient id="sff" gradientUnits="userSpaceOnUse" x1="0" y1="112" x2="0" y2="190"><stop offset="0" stop-color="#24262a"/><stop offset="1" stop-color="#3c3f44"/></linearGradient><pattern id="sfp" width="12" height="8" patternUnits="userSpaceOnUse" patternTransform="translate(0 112) skewX(-42)"><path d="M2 4.6l3.6-1.8M8 6.2l3.6 1.8" stroke="#000" stroke-opacity=".45" stroke-width="1.5" stroke-linecap="round"/><path d="M2 3.8l3.6-1.8M8 5.4l3.6 1.8" stroke="#70747b" stroke-width="1.4" stroke-linecap="round"/></pattern><linearGradient id="srt" x2="0" y2="1"><stop offset="0" stop-color="#a4aab2"/><stop offset="1" stop-color="#5b6068"/></linearGradient>',
    fl:'<rect y="112" width="320" height="78" fill="url(#sff)"/><rect y="112" width="320" height="78" fill="url(#sfp)"/><path d="M0 117H320" stroke="#E0A800" stroke-width="2.4" stroke-dasharray="12 7" opacity=".55"/><path d="M0 112.5H320" stroke="#111" stroke-width="1.5"/>',
    tr:['url(#sff)','url(#sfp)'],sh:'#ffffff',so:.06,dirt:'#c9b98f',ic:'#E0A800',wa:'#5aa0e6',du:'#d6c69a',ht:'#FF6A2A',zc:'#c2b48e',
    rd:'M24 146V106h64v40z',
    base:o=>{ const fr={bg:'#0b0b0c',st:'fill="none" stroke="#111" stroke-width="3"'},rv=p=>p.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.2" fill="#c4c8ce" stroke="#2a2b2e"/>`).join('');
      return `<rect x="37" y="5" width="6" height="9" fill="#222"/><rect x="69" y="5" width="6" height="9" fill="#222"/><rect x="33" y="2.5" width="46" height="6" rx="3" fill="url(#gbs)" stroke="#1a1a1a"/>
<rect x="16" y="12" width="80" height="136" rx="4" fill="url(#sfb)" stroke="#1c1d20" stroke-width="2.5"/><rect x="16" y="12" width="80" height="136" rx="4" fill="url(#sbr)"/>${rv([[21.5,17.5],[90.5,17.5],[21.5,95],[90.5,95]])}
${rvWin('w1',rR(24,22,28,30,2),[24,22,28,30],o.lc,'#3a7cc4','lvc',fr)}${rvWin('w2',rR(60,22,28,30,2),[60,22,28,30],o.ld,'#8a6a3a','lvd',fr)}
<rect x="30" y="57" width="52" height="16" rx="1.5" fill="#0d0805" stroke="#000" stroke-width="1.5"/><path d="M34.5 61v8M37.5 61v8" stroke="#3a2a10" stroke-width="1.4"/>${o.ico}<circle cx="76.5" cy="65" r="2.6" fill="${o.act?'#ff3b1a':'#4a1410'}" stroke="url(#gbs)"${o.act?' class="bl"':''}/>
${rvWin('w3',rR(34,77,44,19,2),[34,77,44,19],o.du,'#8d8170','lvu',fr)}<rect x="16" y="99" width="80" height="4.5" fill="url(#ghp)"/>
<path d="${RVC_P.industrial.rd}" fill="#0b0b0c" stroke="#111" stroke-width="2.5"/>
<path d="${RV_PLAT}" fill="#55595f" stroke="#1c1d20" stroke-width="1.5"/><path d="${RV_PLAT}" fill="url(#sfp)"/><path d="M2 162H110v3.5H2z" fill="${o.act?'url(#ghp)':'#2a2b2e'}" stroke="#111" stroke-width=".6"/>`; },
    bot:rvBot({band:'#2a2b2e',bump:RV_BUMP('url(#ghp)',3.2),top:'url(#srt)',rim:'stroke="#1c1d20" stroke-width="1.2"',
      deco:'<ellipse rx="30" ry="11" fill="url(#sbr)"/><g fill="#d4d8de" stroke="#2a2b2e" stroke-width=".5"><circle cx="-18" cy="-4" r="1.3"/><circle cx="18" cy="-4" r="1.3"/><circle cx="-18" cy="4.5" r="1.3"/><circle cx="18" cy="4.5" r="1.3"/></g>',
      led:'#ffb000',br:'#E0A800',tur:RV_TUR('#8a6a1f','url(#gbs)','stroke="#1a1a1a" stroke-width=".6"')})
  },
  sport:{
    defs:'<pattern id="scf" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#121212"/><path d="M0 0h3v3H0zM3 3h3v3H3z" fill="#222"/></pattern><linearGradient id="sgs" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="srg" x2="1"><stop offset="0" stop-color="#FF2A2A"/><stop offset="1" stop-color="#FF6A00"/></linearGradient><linearGradient id="sff" gradientUnits="userSpaceOnUse" x1="0" y1="112" x2="0" y2="190"><stop offset="0" stop-color="#0b0b0b"/><stop offset="1" stop-color="#1d1d1d"/></linearGradient><pattern id="sfp" width="36" height="13" patternUnits="userSpaceOnUse" patternTransform="translate(0 112) skewX(-42)"><path d="M3 6.5h15" stroke="#fff" stroke-opacity=".1" stroke-width="1.3"/></pattern><pattern id="sck" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0h3v3H0zM3 3h3v3H3z" fill="#fff"/></pattern><radialGradient id="srt" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#ff6a5a"/><stop offset=".5" stop-color="#e01818"/><stop offset="1" stop-color="#7a0606"/></radialGradient><clipPath id="stc"><ellipse rx="30" ry="11"/></clipPath>',
    fl:'<rect y="112" width="320" height="78" fill="url(#sff)"/><rect y="112" width="320" height="78" fill="url(#sfp)"/><path d="M136 112h9l-27 78h-9z" fill="url(#sck)" opacity=".5"/><rect y="111" width="320" height="2.5" fill="url(#srg)"/>',
    tr:['url(#sff)','url(#sfp)'],sh:'#ffffff',so:.05,dirt:'#a8a8a8',ic:'#ffffff',wa:'#2A8CFF',du:'#FF6A00',ht:'#FF8A00',zc:'#b4b4b4',
    rd:'M26 146V112l8-8h44l8 8v34z',
    base:o=>{ const fr={bg:'#050505',st:'fill="none" stroke="#FF2A2A" stroke-opacity=".85" stroke-width="1.3"'};
      return `<path d="M16 148V32L36 12H96V148Z" fill="url(#scf)" stroke="#FF2A2A" stroke-opacity=".85" stroke-width="1.4"/><path d="M16 60L64 12h9L16 69z" fill="#FF2A2A"/><path d="M16 75L79 12h6L16 81z" fill="#FF6A00"/><path d="M16 148V32L36 12H96V148Z" fill="url(#sgs)"/>
${rvWin('w1',rP(24,22,29,30),[24,22,29,30],o.lc,'#2A8CFF','lvc',fr)}${rvWin('w2',rP(59,22,29,30),[59,22,29,30],o.ld,'#a0703a','lvd',fr)}
<path d="M33 57h50l-3 16H30z" fill="#050505" stroke="#333"/>${o.ico}${rvWin('w3',rP(34,78,44,20),[34,78,44,20],o.du,'#777','lvu',fr)}
<path d="${RVC_P.sport.rd}" fill="#050505" stroke="#333"/><path d="M38 107.5h36" stroke="${o.act?o.pc:'#3a1010'}" stroke-width="2.2" stroke-linecap="round"${o.act?' class="pul"':''}/>
<path d="${RV_PLAT}" fill="#161616" stroke="#333"/><path d="M2 162h64v3.5H2z" fill="#FF2A2A"/><path d="M68 162h42v3.5H68z" fill="#FF6A00"/>`; },
    bot:rvBot({band:'#101010',bump:RV_BUMP('url(#srg)',2.4),top:'url(#srt)',rim:'stroke="#000" stroke-opacity=".5"',
      deco:'<g clip-path="url(#stc)" fill="#fff"><path d="M-9.5-12h5l-2.4 24h-5z"/><path d="M1.5-12h5l-2.4 24h-5z"/></g><ellipse cx="-13" cy="-4.5" rx="9" ry="2.3" fill="#fff" opacity=".28"/>',
      led:'#ffffff',br:'#FF6A00',tur:RV_TUR('#0a0a0a','#1d1d1d','stroke="#FF2A2A"')})
  },
  retro:{
    defs:'<linearGradient id="sfb" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e2d2ae"/></linearGradient><pattern id="sfp" width="22" height="11" patternUnits="userSpaceOnUse" patternTransform="translate(0 112) skewX(-42)"><rect width="22" height="11" fill="#f7efdc"/><path d="M0 0h11v5.5H0zM11 5.5h11V11H11z" fill="#2a9d8f" fill-opacity=".42"/></pattern><radialGradient id="srt" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#e2d2ae"/></radialGradient><linearGradient id="sfw" x2="0" y2="1"><stop offset="0" stop-color="#3d2b1f" stop-opacity="0"/><stop offset="1" stop-color="#3d2b1f" stop-opacity=".16"/></linearGradient>',
    fl:'<rect y="112" width="320" height="78" fill="url(#sfp)"/><rect y="112" width="320" height="78" fill="url(#sfw)"/><rect y="108.5" width="320" height="4.5" fill="url(#gcr)"/>',
    tr:['url(#sfp)'],sh:'#ffffff',so:.22,dirt:'#6e4a2e',ic:'#7fe0d2',wa:'#3d9ad1',du:'#8a5a3a',ht:'#e76f51',zc:'#8a7560',
    rd:'M26 146V120C26 110 32 106 42 106H70C80 106 86 110 86 120V146Z',
    base:o=>{ const fr={bg:'#3d2b1f',st:'fill="none" stroke="#8e939b" stroke-width=".9"'};
      return `<path d="M16 148V42C16 22 26 12 46 12H66C86 12 96 22 96 42V148Z" fill="url(#sfb)" stroke="#cdb98e" stroke-width="1.5"/><path d="M34 16.5h44" stroke="#fff" stroke-opacity=".9" stroke-width="2" stroke-linecap="round"/>
<circle cx="38" cy="36" r="14" fill="url(#gcr)"/><circle cx="74" cy="36" r="14" fill="url(#gcr)"/>${rvWin('w1',rE(38,36,11.2),[26.8,24.8,22.4,22.4],o.lc,'#3d9ad1','lvc',fr)}${rvWin('w2',rE(74,36,11.2),[62.8,24.8,22.4,22.4],o.ld,'#9a6a40','lvd',fr)}
<rect x="16" y="54" width="80" height="4" fill="url(#gcr)"/><circle cx="24" cy="66" r="4.2" fill="url(#gbt)"/><circle cx="88" cy="66" r="4.2" fill="url(#gbk)"/>
<rect x="34" y="60" width="44" height="13" rx="6.5" fill="#3d2b1f" stroke="url(#gcr)" stroke-width="1.8"/>${o.ico}
<circle cx="56" cy="87" r="12" fill="url(#gcr)"/>${rvWin('w3',rE(56,87,9.4),[46.6,77.6,18.8,18.8],o.du,'#b08a64','lvu',fr)}<rect x="16" y="100" width="80" height="3" fill="url(#gcr)"/>
<path d="${RVC_P.retro.rd}" fill="#3d2b1f"/><path d="M40 110h32" stroke="${o.act?o.pc:'#5a4130'}" stroke-width="2" stroke-linecap="round"${o.act?' class="pul"':''}/>
<path d="${RV_PLAT}" fill="#efe3c8" stroke="#cdb98e"/><path d="M2 162H110v3.5H2z" fill="url(#gcr)"/>`; },
    bot:rvBot({so:.22,band:'url(#gcr)',bump:RV_BUMP('#e76f51',1.8),top:'url(#srt)',rim:'stroke="#cdb98e"',
      deco:'<ellipse rx="23" ry="8.2" fill="none" stroke="#b9bdc4" stroke-width="1.6"/><ellipse cx="-11" cy="-5" rx="10" ry="2.6" fill="#fff" opacity=".55"/>',
      led:'#e76f51',br:'#3d2b1f',tur:'<ellipse cy="-3" rx="9.6" ry="3.5" fill="url(#gcr)"/><path d="M-8.2-3.5a8.2 6.6 0 0 1 16.4 0a8.2 2.7 0 0 1-16.4 0z" fill="url(#gbt)"/><ellipse cx="-3" cy="-7" rx="2.6" ry="1.1" fill="#fff" opacity=".5"/>'})
  }
};

/* One whole scene. o: pc colour, chg, levels (lc, ld, du), mv (motion) or pos, trail ('a' animated or 0..1) */
function rvScene(st,ph,o){
  const P=RVC_P[st],F=RV_FL.includes(ph),pc=o.pc,m=o.mv;
  let kf='',rs;
  if(m){ const d0=-(m.off||0),an=[];
    if(m.a){ kf=rvKf('rvA',m.a); an.push(`rvA ${m.ad.toFixed(2)}s linear ${d0.toFixed(2)}s both`); }
    if(m.b){ kf+=rvKf('rvB',m.b); an.push(`rvB ${m.bd}s linear ${(m.ad+d0).toFixed(2)}s infinite`); }
    const p=m.a?m.a.pts[0]:rvAt(m.b,((m.off||0)%m.bd)/m.bd); rs=`transform:translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px);animation:${an.join(',')}`; }
  else rs=`transform:translate(${o.pos[0].toFixed(1)}px,${o.pos[1].toFixed(1)}px)`;
  let tr='';
  if(F){ const L=RV_PATH.L.toFixed(1),lp=o.trail==='l',ts=lp||o.trail==='a'?`stroke-dasharray:${L};stroke-dashoffset:${L};animation:${lp?'rvTl':'rvTr'} ${m.bd}s linear ${(m.ad-(m.off||0)).toFixed(2)}s ${lp?'infinite':'both'}`:`stroke-dasharray:${L};stroke-dashoffset:${(RV_PATH.L*(1-o.trail)).toFixed(1)}`;
    if(lp){ const z=RV_PATH.L-RV_PATH.c[7]; kf+=`@keyframes rvTl{0%{stroke-dashoffset:${L}}${(RV_PATH.c[7]/RV_PATH.L*100).toFixed(2)}%{stroke-dashoffset:${z.toFixed(1)};opacity:1}100%{stroke-dashoffset:0;opacity:0}}`; }
    tr=`<g fill="${P.dirt}">${RV_DIRT}</g>`+[...P.tr,P.sh].map((p,i)=>`<path d="${RV_PD}" fill="none" stroke="${p}"${i===P.tr.length?` stroke-opacity="${P.so}"`:''} stroke-width="25" stroke-linecap="round" stroke-linejoin="round" style="${ts}"/>`).join(''); }
  const di={dock:o.chg?'bolt':'ok',clean:'dots',ret:'dots',wash:'drop',empty:'fan',dry:'heat',pause:'pause',idle:'dots',err:'warn'}[ph];
  const dc=di==='fan'?'spin':di==='bolt'||di==='warn'||di==='drop'||di==='heat'?'pul':ph==='clean'||ph==='ret'?'bl':'';
  const ico=di?`<g transform="translate(56 65)" fill="${P.ic}" style="color:${P.ic}"><g class="${dc}"><g transform="scale(.44) translate(-12 -12)">${RV_I[di]}</g></g></g>`:'';
  const base=P.base({lc:o.lc,ld:o.ld,du:o.du,act:RV_ST.includes(ph)||ph==='clean'||ph==='ret'||o.chg,pc,ico});
  let back='',front='',ov='';
  if(ph==='wash') back=`<path d="${P.rd}" fill="${P.wa}" opacity=".3" class="pul"/><ellipse cx="56" cy="160" rx="46" ry="6.5" fill="${P.wa}" opacity=".55" class="pul"/>`+[[33,0],[44,.6],[57,1.2],[69,.3],[79,1.6],[51,1.9],[38,1.1],[74,.9]].map(([x,d],i)=>`<circle cx="${x}" cy="131" r="${(1.3+(i%3)*.7).toFixed(1)}" fill="${P.wa}" fill-opacity=".25" stroke="${P.wa}" stroke-width="1" class="bub" style="animation-delay:-${d}s"/>`).join('');
  if(ph==='dry') back=`<path d="${P.rd}" fill="${P.ht}" opacity=".22" class="pul"/><ellipse cx="56" cy="159" rx="44" ry="6" fill="${P.ht}" opacity=".35" class="pul"/>`+[38,56,74].map((x,i)=>`<path d="M${x} 131q-3-4 0-8t0-8t0-8" fill="none" stroke="${P.ht}" stroke-width="1.7" stroke-linecap="round" class="hw" style="animation-delay:-${(i*.7).toFixed(1)}s"/>`).join('');
  if(ph==='empty'){ back=`<path d="${P.rd}" fill="${P.du}" opacity=".18" class="pul"/>`;
    front=`<path d="M56 133V99" stroke="${P.du}" stroke-width="7" stroke-opacity=".16" stroke-linecap="round"/><path d="M56 133V99" stroke="${P.du}" stroke-width="1.6" stroke-dasharray="2 5" class="duct"/>`+[0,.23,.46,.69,.92,1.15].map((d,i)=>`<circle cx="${(52.5+(i*2.9)%7).toFixed(1)}" cy="133" r="${i%2?1.6:1.1}" fill="${P.du}" class="pt" style="animation-delay:-${d}s"/>`).join(''); }
  if(ph==='ret'&&m){ const p=m.a.pts; front=''; back=`<path d="M${p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')}" fill="none" stroke="${pc}" stroke-width="1.6" stroke-linecap="round" opacity=".75" class="gd"/>`; }
  if(ph==='pause') ov=`<g class="bl" fill="${pc}"><rect x="-6.5" y="-37" width="4.5" height="12" rx="1.2"/><rect x="2" y="-37" width="4.5" height="12" rx="1.2"/></g>`;
  if(ph==='err') ov=`<g class="bl"><path d="M0-43l11 19h-22z" fill="${pc}" stroke="#000" stroke-opacity=".35"/><path d="M0-37v7M0-27.3v.4" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></g>`;
  if(ph==='dock') ov=o.chg?`<g transform="translate(-7 -41) scale(.58)" fill="${pc}" class="pul">${RV_I.bolt}</g>`
    :`<g fill="${P.zc}" font-family="Arial,sans-serif" font-weight="700"><text x="17" y="-15" font-size="14" class="zz">z</text><text x="28" y="-27" font-size="10.5" class="zz" style="animation-delay:-1.5s">z</text></g>`;
  return `<svg viewBox="0 0 320 190" class="sc ${ph}${o.chg?' chg':''}" aria-hidden="true"><defs>${P.defs}</defs>${kf?`<style>${kf}</style>`:''}${P.fl}${tr}<g class="bs">${base}</g>${back}<g class="bot" style="${rs}"><g class="bi">${P.bot}${ov}</g></g>${front}</svg>`;
}

/* Progress ring (96 px): k = p progress, b battery, c charging, s station busy (spinner) */
const A38=rvArc(38,-135,135),A31=rvArc(31,-135,135),A35=rvArc(35,-135,135),A20=rvArc(20,-135,135),A17=rvArc(17,-135,135);
const RVC_RING = {
  futuristic:k=>`<circle r="47" fill="none" stroke="#00E5FF" stroke-opacity=".22"/><path d="${rvTk(42.5,45.5,28,-135,10)}" stroke="#C77DFF" stroke-opacity=".5"/><path d="${A38}" fill="none" stroke="#00E5FF" stroke-opacity=".12" stroke-width="7" stroke-linecap="round"/>`+
    (k==='s'?`<g class="spin"><path d="${rvArc(38,0,80)}" fill="none" style="stroke:var(--pc);filter:drop-shadow(0 0 4px var(--pc))" stroke-width="7" stroke-linecap="round"/></g>`
      :`<path id="rva" class="rva${k==='c'?' pul':''}" d="${A38}" pathLength="100" fill="none" style="stroke:${k==='p'?'url(#gfr)':'var(--pc)'};stroke-dasharray:0 100;filter:drop-shadow(0 0 3px var(--pc))" stroke-width="7" stroke-linecap="round"/>`),
  industrial:k=>`<circle r="48" fill="url(#gbz)" stroke="#1a1a1a" stroke-width="1.2"/>${[45,135,225,315].map(a=>{ const p=rvXY(45,a); return `<circle cx="${p[0]}" cy="${p[1]}" r="1.6" fill="#5a4a1e"/>`; }).join('')}<circle r="41" fill="#141414" stroke="#000" stroke-width="1.5"/><path d="${rvTk(36,40,11,-135,27)}" stroke="#E0A800" stroke-width="1.4"/><path d="${A31}" fill="none" stroke="#2a2b2e" stroke-width="8"/>`+
    (k==='s'?`<g class="spin"><path d="${rvArc(31,0,75)}" fill="none" stroke="url(#ghp)" stroke-width="8"/></g>`
      :`<path id="rva" class="rva${k==='c'?' pul':''}" d="${A31}" pathLength="100" fill="none" style="stroke:var(--pc);stroke-dasharray:0 100" stroke-width="8"/>`),
  sport:k=>{ let s=''; for(let i=0;i<24;i++){ const a=-135+i*11.25; s+=`<path d="${rvArc(39,a+1.3,a+10)}" style="--c:${k==='p'?rvMix(i/23):'var(--pc)'}${k==='s'?`;animation-delay:${(i*.055).toFixed(2)}s`:''}"/>`; }
    return `<circle r="48" fill="#0a0a0a" stroke="#2a2a2a"/><path d="${rvTk(44,47.5,10,-135,30)}" stroke="#fff" stroke-opacity=".45" stroke-width="1.2"/><path d="${rvArc(45.5,105,135)}" fill="none" stroke="#FF2A2A" stroke-width="2.5"/><g id="rvs" class="sg${k==='s'?' ch':''}" fill="none" stroke-width="9">${s}</g>`; },
  retro:k=>`<circle r="48" fill="url(#gcr)"/><circle r="43.5" fill="#fffaf0" stroke="#d9c9a3"/><path d="${A35}" fill="none" stroke="#eadfc6" stroke-width="5"/>${k==='s'?'':`<path id="rva" class="rva" d="${A35}" pathLength="100" fill="none" style="stroke:var(--pc);stroke-dasharray:0 100" stroke-width="5"/>`}<path d="${rvTk(38.5,42,11,-135,27)}" stroke="#3d2b1f"/><path d="${rvTk(40,42,41,-135,6.75)}" stroke="#3d2b1f" stroke-width=".4"/><g id="rvn" class="ndl${k==='s'?' wob':''}" style="transform:rotate(-135deg)"><path d="M0 7V-33" stroke="#e76f51" stroke-width="2.4" stroke-linecap="round"/></g><circle r="5.5" fill="url(#gbk)"/><circle r="1.9" fill="url(#gcr)"/>`
};
/* Consumable gauges (46 px) */
const RVC_G = {
  futuristic:(v,w,ic)=>{ const c=w?'#FF4D6D':'#00E5FF'; return `<path d="${A20}" fill="none" stroke="#00E5FF" stroke-opacity=".14" stroke-width="4" stroke-linecap="round"/>${v>0?`<path d="${A20}" pathLength="100" stroke-dasharray="${v.toFixed(1)} 100" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" style="filter:drop-shadow(0 0 2px ${c})"/>`:''}<g fill="none" stroke="${w?c:'#9fdcf0'}" stroke-width="1.4" stroke-linecap="round">${ic}</g>`; },
  industrial:(v,w)=>`<circle r="24" fill="url(#gbz)" stroke="#1a1a1a"/><circle r="20" fill="#141414" stroke="#000"/><path d="${rvTk(15,18.5,11,-135,27)}" stroke="#E0A800" stroke-width="1.2"/><path d="${rvArc(17,-135,-108)}" stroke="#c0161c" stroke-width="3" fill="none"/>${v!=null?`<path d="M0 4V-16" stroke="${w?'#ff3b30':'#ffb000'}" stroke-width="2" stroke-linecap="round" transform="rotate(${(-135+2.7*v).toFixed(1)})"/>`:''}<circle r="3.4" fill="url(#gbs)" stroke="#1a1a1a" stroke-width=".8"/>`,
  sport:(v,w,ic)=>{ let s=''; const n=v==null?0:Math.round(v/100*12); for(let i=0;i<12;i++){ const a=-135+i*22.5; s+=`<path d="${rvArc(19,a+2,a+20)}" stroke="${i<n?(w?'#FF2A2A':rvMix(i/11)):'#ffffff14'}"/>`; }
    return `<g fill="none" stroke-width="6">${s}</g><g fill="none" stroke="${w?'#FF2A2A':'#fff'}" stroke-width="1.4" stroke-linecap="round">${ic}</g>`; },
  retro:(v,w)=>`<circle r="24" fill="url(#gcr)"/><circle r="20.5" fill="#fffaf0" stroke="#d9c9a3" stroke-width=".8"/><path d="${rvArc(16,-108,135)}" stroke="#2a9d8f" stroke-width="3" fill="none"/><path d="${rvArc(16,-135,-108)}" stroke="#e76f51" stroke-width="3" fill="none"/><path d="${rvTk(11.5,13.5,11,-135,27)}" stroke="#3d2b1f" stroke-width=".8"/>${v!=null?`<path d="M0 3V-15" stroke="${w?'#d1342f':'#3d2b1f'}" stroke-width="1.8" stroke-linecap="round" transform="rotate(${(-135+2.7*v).toFixed(1)})"/>`:''}<circle r="3.2" fill="url(#gbk)"/>`
};
/* Suction level indicator */
const RVC_SU = {
  futuristic:(l,n)=>{ let s=''; const bw=(52-(n-1)*4)/n; for(let i=0;i<n;i++){ const h=8+20*i/Math.max(1,n-1); s+=`<rect x="${(4+i*(bw+4)).toFixed(1)}" y="${(31-h).toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="1.5" fill="${i<l?'#00E5FF':'#00E5FF22'}"${i<l?' style="filter:drop-shadow(0 0 3px #00E5FF)"':''}/>`; } return s; },
  industrial:(l,n)=>{ let s='<rect x="1" y="2" width="58" height="31" rx="3" fill="#141414" stroke="#000"/>'; const g=56/n; for(let i=0;i<n;i++){ const x=(2+g*i+g/2).toFixed(1); s+=`<circle cx="${x}" cy="13" r="${Math.min(5,g/2-1.5).toFixed(1)}" fill="${i<l?'#ffb000':'#3a2a10'}" stroke="#000"${i<l?' style="filter:drop-shadow(0 0 3px #ffb000)"':''}/><text x="${x}" y="29" text-anchor="middle" font-family="Courier New,monospace" font-weight="700" font-size="8" fill="#c2b48e">${i+1}</text>`; } return s; },
  sport:(l,n)=>{ let s=''; const bw=(52-(n-1)*4)/n; for(let i=0;i<n;i++){ const h=8+20*i/Math.max(1,n-1),x=6+i*(bw+4); s+=`<path d="M${(x+4).toFixed(1)} ${(31-h).toFixed(1)}h${bw.toFixed(1)}l-4 ${h.toFixed(1)}h-${bw.toFixed(1)}z" fill="${i<l?rvMix(i/Math.max(1,n-1)):'#ffffff14'}"/>`; } return s; },
  retro:(l,n)=>{ let s='<circle cx="30" cy="18" r="12.5" fill="url(#gcr)"/><circle cx="30" cy="18" r="10.5" fill="url(#gbk)"/>'; const A=i=>n>1?-70+140*i/(n-1):0;
    for(let i=0;i<n;i++){ const p=rvXY(15.5,A(i)); s+=`<circle cx="${(30+ +p[0]).toFixed(1)}" cy="${(18+ +p[1]).toFixed(1)}" r="1.6" fill="${i===l-1?'#e76f51':'#2a9d8f'}"/>`; }
    return s+(l>0?`<path d="M30 18V9" stroke="#f3e9d2" stroke-width="2.2" stroke-linecap="round" transform="rotate(${A(l-1).toFixed(1)} 30 18)"/>`:''); }
};
const RVC_TK=(S,k,s)=>{ const C=S.tk,f=s==null?0:k==='cw'?{ok:.8,low:.22,miss:0}[s]:{ok:.3,full:.95,miss:0}[s],w=k==='cw'?s==='low'||s==='miss':s==='full'||s==='miss',fr=w?S.er:C.fr;
  return `<svg viewBox="0 0 28 36" width="26" height="34"><rect x="9" y="1.5" width="10" height="5.5" rx="1.5" fill="${C.cap}"/><rect x="4" y="6.5" width="20" height="27.5" rx="${C.r}" fill="${C.bg}" stroke="${fr}" stroke-width="1.6"/>${f>0?`<rect x="6.5" y="${(9+22.5*(1-f)).toFixed(1)}" width="15" height="${(22.5*f).toFixed(1)}" rx="${Math.min(3,C.r)}" fill="${k==='cw'?C.c:C.d}"/>`:''}${w?`<path d="M14 13v8.5M14 26v.4" stroke="${S.er}" stroke-width="2.8" stroke-linecap="round"/>`:''}</svg>`; };
const RV_DEFS='<linearGradient id="gbs" x2="0" y2="1"><stop offset="0" stop-color="#f0d27a"/><stop offset="1" stop-color="#a87a22"/></linearGradient><radialGradient id="gbz" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#f3d88a"/><stop offset=".7" stop-color="#b88a2a"/><stop offset="1" stop-color="#6b4f12"/></radialGradient><linearGradient id="gcr" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".45" stop-color="#c9ccd1"/><stop offset=".55" stop-color="#9ea3ab"/><stop offset="1" stop-color="#e9ebee"/></linearGradient><radialGradient id="gbk" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8a5a3a"/><stop offset="1" stop-color="#2b1a10"/></radialGradient><radialGradient id="gbt" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#6fd0c3"/><stop offset="1" stop-color="#1b6b61"/></radialGradient><pattern id="ghp" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="10" fill="#E0A800"/><rect x="5" width="5" height="10" fill="#111"/></pattern><linearGradient id="gfr" x2="1" y2="1"><stop offset="0" stop-color="#00E5FF"/><stop offset="1" stop-color="#C77DFF"/></linearGradient>';
const rvSvg=(i,c='')=>`<svg viewBox="0 0 24 24" aria-hidden="true"${c?` class="${c}"`:''}>${RV_I[i]}</svg>`;

class RobotVacuumCard extends HTMLElement {
  static getStubConfig(h){ const s=(h&&h.states)||{},e=Object.keys(s).find(k=>k.startsWith('vacuum.')); return e?{entity:e}:{entity:'vacuum.robot',demo:true}; }
  setConfig(c){
    if(!c||(!c.entity&&!c.demo)) throw new Error('robot-vacuum-card: "entity" (your vacuum.* entity) is required');
    this.c=Object.assign({style:'futuristic',lang:'it'},c);
    this._p=String(c.entity||'vacuum.robot').split('.').pop();
    if(!this.shadowRoot){ this.attachShadow({mode:'open'}); this.shadowRoot.addEventListener('click',e=>this._click(e)); }
    if(!this._t0) this._t0=Date.now();
    this._k={}; this._arm=null;
    if(this._h) this._render();
  }
  getCardSize(){ return 6; }
  getGridOptions(){ return {columns:12,rows:'auto'}; }
  connectedCallback(){ if(this._k) this._k.sc=null; if(this._h&&this.c) this._render(); this._go(); }
  disconnectedCallback(){ clearInterval(this._iv); clearTimeout(this._to); clearTimeout(this._at); this._iv=this._to=this._at=null; this._arm=null; }
  set hass(h){ this._h=h; if(!this.c) return; this._render(); this._go(); }
  /* demo: one tick per second, aligned to the demo clock so phase changes land on time */
  _go(){ if(!this.c||!this.c.demo||this._iv||this._to||!this.isConnected||!this._h) return;
    this._to=setTimeout(()=>{ this._to=null; if(!this.isConnected) return; this._render(); this._iv=setInterval(()=>this._render(),1000); },1000-((Date.now()-this._t0)%1000)+15); }

  /* ---- readings ---- */
  _id(k){ const v=this.c[k]; if(v===false||v==='none'||v==='') return null; if(typeof v==='string') return v;
    const id=RVC_E[k].replace('%',this._p); return this._h&&this._h.states[id]?id:null; }
  _get(k,A){ const id=this._id(k);
    if(id){ const st=this._h.states[id],s=st&&st.state; if(s==null||s==='unavailable'||s==='unknown') return {has:1,id,a:(st&&st.attributes)||{}};
      const n=parseFloat(s); return {has:1,id,s:String(s),n:isNaN(n)?null:n,u:(st.attributes||{}).unit_of_measurement,a:st.attributes||{}}; }
    for(const a of RVC_A[k]||[]) if(A[a]!=null&&A[a]!==''){ const n=parseFloat(A[a]); return {has:1,s:String(A[a]),n:isNaN(n)?null:n,a:{}}; }
    return {has:0,a:{}}; }
  _model(){
    const h=this._h,c=this.c,T=this.T,v=h.states[c.entity],A=(v&&v.attributes)||{},s=v?String(v.state):'unavailable',g=k=>this._get(k,A);
    const wb=rvNk(g('wash_base').s),ae=rvNk(g('auto_empty').s),bt=g('battery'),bat=bt.n;
    let ph;
    if(!v||s==='unavailable'||s==='unknown') ph='un';
    else if(s==='error') ph='err';
    else if(ae==='active') ph='empty';
    else if(/wash|add_water/.test(wb)||A.washing===true) ph='wash';
    else if(wb==='drying'||A.drying===true) ph='dry';
    else if(s==='returning'||A.returning===true||A.returning_to_wash===true||A.returning_to_empty===true) ph='ret';
    else if(s==='cleaning'||s==='on') ph=A.docked===true&&A.running===false?'dock':'clean';
    else if(s==='paused') ph='pause';
    else if(s==='docked'||s==='off'||s==='charging') ph='dock';
    else ph=A.docked===true?'dock':'idle';
    const chg=ph==='dock'&&(A.charging===true||rvNk(A.status)==='charging'||(A.charging==null&&bat!=null&&bat<100));
    let et=null;
    if(ph==='err'){ const e=g('error'),es=rvNk(e.s); et=e.a.description&&es!=='no_error'?e.a.description:e.s&&es!=='no_error'?rvCap(e.s):A.error&&!/^no.?error$/i.test(A.error)?String(A.error):T.err; }
    const cons=k=>{ const x=g(k); if(!x.has) return {has:0}; const n=x.n,u=x.u,pct=n!=null&&(!u||u==='%')?Math.max(0,Math.min(100,n)):null;
      return {has:1,pct,txt:n==null?'—':pct!=null?Math.round(pct)+'%':Math.round(n)+' '+rvEsc(u)}; };
    const tank=(k,d)=>{ const x=g(k); if(!x.has) return {has:0}; const t=rvNk(x.s);
      return {has:1,st:!t?null:/full/.test(t)?'full':/not_inst|missing|removed|absent/.test(t)?'miss':/low/.test(t)?'low':'ok'}; };
    const sid=this._id('suction'),sg=g('suction'); let suc={has:0};
    if(sid||A.fan_speed!=null){ const st=sid&&h.states[sid],opts=((st&&st.attributes&&st.attributes.options)||A.fan_speed_list||A.suction_level_list||[]).map(rvNk),cur=sid?sg.s:A.fan_speed,ck=rvNk(cur);
      suc={has:1,n:Math.max(2,Math.min(6,opts.length||4)),l:Math.min(6,opts.indexOf(ck)+1),t:cur==null?'—':T.lv[ck]||rvCap(cur)}; }
    const tm=g('time');
    return {ph,chg,et,bat,name:c.name||rvName(A.friendly_name)||c.entity,prog:g('progress').n,hasP:g('progress').has,area:g('area'),time:tm.n==null?null:tm.u==='s'?tm.n/60:tm.u==='h'?tm.n*60:tm.n,
      room:g('room'),count:g('count'),hasT:tm.has,mb:cons('main_brush'),sb:cons('side_brush'),fl:cons('filter'),cw:tank('clean_water'),dw:tank('dirty_water'),suc,cam:this._id('map')};
  }
  /* Demo: dock 2 s, clean 11 s, return 4 s, wash 4 s, empty 4 s, dry 3 s (28 s loop) */
  _demo(){
    const c=this.c,T=this.T,v=this._h&&this._h.states[c.entity],e=((Date.now()-this._t0)/1000)%28;
    let t=e,ph='dock'; for(const [p,d] of RV_SEQ){ if(t<d){ ph=p; break; } t-=d; }
    const f=e<2?0:Math.min(1,(e-2)/11),tl={pct:8,txt:'8%',has:1};
    return {ph,chg:false,et:null,bat:e<2?100:e<13?Math.round(100-28*f):Math.min(100,72+Math.floor((e-13)/3)),
      name:c.name||(v&&rvName(v.attributes.friendly_name))||'Robot',prog:e<2?0:Math.round(f*100),hasP:1,
      area:{has:1,n:Math.round(465*f)/10,u:'m²'},time:Math.round(52*f),hasT:1,room:{has:1,s:T.rooms[ph==='clean'?Math.min(3,Math.floor(f*4)):0]},
      count:{has:1,n:e<13?64:65},mb:{has:1,pct:83,txt:'83%'},sb:{has:1,pct:75,txt:'75%'},fl:tl,cw:{has:1,st:'ok'},dw:{has:1,st:'ok'},
      suc:{has:1,n:4,l:ph==='clean'?4:3,t:ph==='clean'?T.lv.turbo:T.lv.strong},cam:this._id('map')};
  }

  /* ---- actions ---- */
  _click(e){
    const b=e.target.closest('[data-a]');
    if(b){ e.stopPropagation(); this._press(b.dataset.a); return; }
    if(e.target.closest('.art,.nm')) this._more(this.c.entity);
  }
  _more(id){ if(!id) return; const ev=new Event('hass-more-info',{bubbles:true,composed:true}); ev.detail={entityId:id}; this.dispatchEvent(ev); }
  _press(a){
    const c=this.c,h=this._h,m=this._m; if(!m||!h) return;
    if(a==='map'){ this._more(m.cam); return; }
    if((a==='go'&&!m.goOk)||(a==='home'&&!m.homeOk)) return;
    clearTimeout(this._at);
    if(this._arm!==a){ this._arm=a; this._at=setTimeout(()=>{ this._arm=null; this._render(); },3000); }
    else { this._arm=null; if(!c.demo&&c.entity) h.callService('vacuum',a==='home'?'return_to_base':m.mode==='pause'?'pause':'start',{entity_id:c.entity}); }
    this._render();
  }

  /* ---- view ---- */
  _render(){
    const h=this._h,c=this.c; if(!h||!c) return;
    const T=this.T=rvHas(RVC_T,c.lang)?RVC_T[c.lang]:RVC_T.it,st=rvHas(RVC_S,c.style)?c.style:'futuristic',S=RVC_S[st],m=c.demo?this._demo():this._model(),ph=m.ph,r=this.shadowRoot,K=this._k;
    m.mode=ph==='clean'?'pause':ph==='pause'?'resume':'start'; m.goOk=ph!=='un'; m.homeOk=!['un','dock','ret',...RV_ST].includes(ph); this._m=m;
    const ft=[m.mb,m.sb,m.fl,m.cw,m.dw,m.suc].map(x=>x.has?1:0).join('');
    const fk=[st,c.lang,m.name,!!m.cam,m.area.has,m.hasT,ft].join('|');
    if(K.f!==fk){ K.f=fk; K.sc=K.rg=K.ft=K.bt=null; this._frame(st,S,m,ft!=='000000'); }
    const q=i=>r.getElementById(i),set=(i,v)=>{ const e=q(i); if(e&&e.innerHTML!==v) e.innerHTML=v; },card=r.querySelector('ha-card');
    const pc=S.pc[ph],act=ph==='clean'||ph==='ret'||RV_ST.includes(ph);
    card.className=`${st} ${ph}${act?' act':''}`; card.style.setProperty('--pc',pc);
    /* scene: repainted only when the phase changes */
    const sk=[ph,m.chg,m.cw.st,m.dw.st].join('|');
    if(K.sc!==sk){ K.sc=sk; q('sc').innerHTML=this._scene(st,m,pc); }
    /* ring */
    const rk=RV_ST.includes(ph)?'s':ph==='dock'||!m.hasP?(m.chg?'c':'b'):'p';
    if(K.rg!==st+rk){ K.rg=st+rk; q('rg').innerHTML=`<svg viewBox="-50 -50 100 100">${RVC_RING[st](rk)}</svg><div class="rc"><b id="rv"></b><em id="rl"></em></div>`; this._rf=null; }
    const f=ph==='un'?0:rk==='p'?m.prog:rk==='s'?0:m.bat;
    this._ring(st,rk,f==null?0:Math.max(0,Math.min(100,f)));
    const nn=(n,d)=>n.toFixed(d).replace('.',c.lang==='en'?'.':',');
    set('rv',ph==='un'||(rk!=='s'&&f==null)?'—':rk==='s'?rvSvg({wash:'drop',empty:'fan',dry:'heat'}[ph],ph==='empty'?'spin':'pul'):Math.round(f)+'<i>%</i>');
    set('rl',rk==='p'?T.prog:rk==='s'?'':rk==='c'?T.chgL:T.bat);
    /* texts */
    set('ph',T[ph==='dock'&&m.chg?'chg':ph]);
    const rm=q('rm'),er=ph==='err';
    if(rm){ rm.classList.toggle('er',er); set('rm',er?rvSvg('warn')+`<span>${rvEsc(m.et)}</span>`:m.room.has?rvSvg('pin')+`<span>${m.room.s?rvEsc(m.room.s):'—'}</span>`:''); }
    const a=m.area; set('t1',a.n==null?'—':nn(a.n,a.n>=100||Number.isInteger(a.n)?0:1)+`<i>${rvEsc(a.u||'m²')}</i>`);
    const tm=m.time; set('t2',tm==null?'—':tm<60?Math.round(tm)+'<i>min</i>':Math.floor(tm/60)+'<i>h</i> '+String(Math.round(tm%60)).padStart(2,'0'));
    const rb=rk==='b'||rk==='c',cnt=rb&&m.count.has; set('t3l',cnt?T.cnt:T.batt); set('t3',cnt?(m.count.n==null?'—':String(Math.round(m.count.n))):m.bat==null?'—':Math.round(m.bat)+'<i>%</i>');
    const t3=q('t3'); if(t3){ t3.classList.toggle('lo',!cnt&&m.bat!=null&&m.bat<20); t3.parentNode.style.display=rb&&!cnt?'none':''; q('rg').parentNode.classList.toggle('solo',rb&&!cnt&&!m.area.has&&!m.hasT); }
    /* consumables, tanks, suction */
    const fo=[st,c.lang,...['mb','sb','fl'].map(k=>m[k].txt),m.cw.st,m.dw.st,m.suc.l,m.suc.n,m.suc.t].join('|');
    if(K.ft!==fo&&q('ft')){ K.ft=fo; q('ft').innerHTML=this._foot(st,S,m); }
    /* buttons */
    const bk=[st,c.lang,m.mode,m.goOk,m.homeOk,this._arm].join('|');
    if(K.bt!==bk){ K.bt=bk; const B=(a,cl,ok,i,l)=>`<button class="bt ${cl}${this._arm===a?' arm':''}${ok?'':' dis'}" data-a="${a}"${ok?'':' aria-disabled="true"'}>${rvSvg(i)}<span>${this._arm===a?T.sure:l}</span></button>`;
      q('bts').innerHTML=B('go','b1',m.goOk,m.mode==='pause'?'pause':'play',m.mode==='pause'?T.pause2:m.mode==='resume'?T.resume:T.start)+B('home','b2',m.homeOk,'home',T.home); }
  }
  _frame(st,S,m,foot){
    const T=this.T,tl=(l,i,li)=>`<div class="tl"><em${li?` id="${li}"`:''}>${l}</em><b id="${i}"></b></div>`;
    const cm=[...this.shadowRoot.children].filter(n=>n.localName==='card-mod');
    this.shadowRoot.innerHTML=`<style>${this._css(st,S)}</style><ha-card><svg class="dfs" aria-hidden="true"><defs>${RV_DEFS}</defs></svg><span class="hz"></span>
<div class="hd"><div class="nm">${rvEsc(m.name)}</div>${m.cam?`<button class="mp" data-a="map">${rvSvg('map')}<span>${T.map}</span></button>`:''}</div>
<div class="row"><div class="art"><div id="sc"></div><div class="ttl"><div class="ph" id="ph"></div><div class="rm" id="rm"></div></div></div><div class="info">
<div class="mid"><div class="rg" id="rg"></div><div class="tls">${m.area.has?tl(T.area,'t1'):''}${m.hasT?tl(T.time,'t2'):''}${tl(T.batt,'t3','t3l')}</div></div></div></div>
${foot?'<div class="ft" id="ft"></div>':''}<div class="bts" id="bts"></div></ha-card>`;
    cm.forEach(n=>this.shadowRoot.appendChild(n));
  }
  /* Where the robot is now, from the motion of the scene on screen (keeps it continuous across phases) */
  _pos(now){ const s=this._sc; if(!s) return null; const m=s.mv; if(!m) return s.p;
    const e=(now-s.t0)/1000+(m.off||0); return m.a&&e<m.ad?rvAt(m.a,e/m.ad):m.b?rvAt(m.b,((e-m.ad)%m.bd)/m.bd):m.a.pts[m.a.pts.length-1]; }
  _done(now){ const s=this._sc; if(!s) return .45; if(!s.mv) return s.tr; if(!s.mv.b) return 1; const e=(now-s.t0)/1000+(s.mv.off||0)-s.mv.ad; return e<0?0:this.c.demo?Math.min(1,e/s.mv.bd):(e%s.mv.bd)/s.mv.bd; }
  _scene(st,m,pc){
    const ph=m.ph,now=Date.now(),prev=this._sc,onF=prev&&RV_FL.includes(prev.ph),cur=onF?this._pos(now):null,demo=!!this.c.demo;
    const o={pc,chg:m.chg,lc:{ok:.78,low:.2,miss:0}[m.cw.st]??.72,ld:{ok:.28,full:.92,miss:0}[m.dw.st]??.25,du:.35};
    let tr=null;
    if(ph==='clean'){ const bd=demo?9:14;
      if(prev&&prev.ph==='clean'&&prev.mv) o.mv=Object.assign({},prev.mv,{off:(prev.mv.off||0)+(now-prev.t0)/1000});
      else if(prev){ const a=rvPoly([cur||RV_D,RV_PATH.pts[0]]); o.mv={a,ad:Math.max(.6,a.L/44),b:RV_PATH,bd,off:0}; }
      else o.mv={a:null,ad:0,b:RV_PATH,bd,off:demo?Math.max(0,(Date.now()-this._t0)/1000%28-4):Math.min(.95,(m.prog==null?30:m.prog)/100)*bd};
      o.trail=demo?'a':'l'; }
    else if(ph==='ret'){ const p0=cur||[214,150]; o.mv={a:rvPoly(p0[0]>RV_R1[0]+4?[p0,RV_R1,RV_D]:[p0,RV_D]),ad:demo?3.6:7,off:0}; o.trail=tr=1; }
    else if(RV_FL.includes(ph)){ o.pos=cur||[214,147]; o.trail=tr=prev&&prev.ph==='clean'?this._done(now):prev&&onF&&prev.tr!=null?prev.tr:.45; }
    else o.pos=RV_D;
    this._sc={ph,t0:now,mv:o.mv,p:o.pos,tr};
    return rvScene(st,ph,o);
  }
  _ring(st,k,f){ const r=this.shadowRoot; if(this._rf===f) return; const first=this._rf==null; this._rf=f;
    const a=r.getElementById('rva'),n=r.getElementById('rvn'),g=r.getElementById('rvs');
    if(a){ if(first) a.getBoundingClientRect(); a.style.strokeDasharray=(f>0?f.toFixed(1):'0')+' 100'; }
    if(n&&k!=='s'){ if(first) n.getBoundingClientRect(); n.style.transform=`rotate(${(-135+2.7*f).toFixed(1)}deg)`; }
    if(g&&k!=='s'){ const on=Math.round(f/100*24); [...g.children].forEach((p,i)=>p.classList.toggle('on',i<on)); } }
  _foot(st,S,m){
    const T=this.T,G=RVC_G[st],sv=s=>`<svg viewBox="-25 -25 50 50" width="46" height="46">${s}</svg>`;
    const gg=(k,l)=>{ const x=m[k]; if(!x.has) return ''; const w=x.pct!=null&&x.pct<10;
      return `<div class="it${w?' w':''}"><div class="gv${w?' wb':''}">${sv(G(x.pct,w,RV_I[k]))}</div><b>${x.txt}</b><em>${l}</em></div>`; };
    const tk=(k,l)=>{ const x=m[k]; if(!x.has) return ''; const s=x.st,w=k==='cw'?s==='low'||s==='miss':s==='full'||s==='miss';
      return `<div class="it${w?' w':''}"><div class="gv${w?' wb':''}">${RVC_TK(S,k,s)}</div><b>${s?T[s]:'—'}</b><em>${l}</em></div>`; };
    const a=gg('mb',T.mb)+gg('sb',T.sb)+gg('fl',T.fl),b=tk('cw',T.cw)+tk('dw',T.dw),u=m.suc;
    const su=u.has?`<div class="it"><div class="gv"><svg viewBox="0 0 60 34" width="58" height="33">${RVC_SU[st](u.l,u.n)}</svg></div><b>${rvEsc(u.t)}</b><em>${T.suc}</em></div>`:'';
    return [a&&`<div class="grp g3">${a}</div>`,b&&`<div class="grp g2">${b}</div>`,su&&`<div class="grp g1">${su}</div>`].filter(Boolean).join('<i class="sep"></i>');
  }
  _css(st,S){ return `
:host{display:block}
ha-card{display:block;position:relative;overflow:hidden;padding:14px 16px 16px;color:${S.tx};font-family:${S.f};background:${S.bg};border:${S.bd};border-radius:${S.r};box-shadow:${S.sh};container-type:inline-size;--ac:${S.acc};--mu:${S.mu};--er:${S.er};transition:box-shadow .6s}
ha-card.act{box-shadow:${S.sha}}
ha-card::before{content:'';position:absolute;inset:0;${S.deco};pointer-events:none}
.dfs{position:absolute;width:0;height:0;overflow:hidden}
.hz{display:none}
.hd,.row,.ft,.bts{position:relative;z-index:1}
.hd{display:flex;align-items:center;gap:8px;min-height:24px}
.nm{flex:1;min-width:0;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}
.mp{all:unset;flex:none;cursor:pointer;display:flex;align-items:center;gap:5px;font:700 10px ${S.f};letter-spacing:1px;text-transform:uppercase;padding:4px 9px}
.mp svg{width:13px;height:13px;fill:currentColor}
.row{display:flex;gap:14px;align-items:center;margin-top:6px}
.art{flex:0 0 57%;min-width:0;position:relative;cursor:pointer;-webkit-tap-highlight-color:transparent}
#sc>svg{display:block;width:100%;height:auto;overflow:visible}
.ttl{position:absolute;left:37%;right:1%;top:3%;display:flex;flex-direction:column;gap:5px;pointer-events:none}
.info{flex:1;min-width:0;display:flex;flex-direction:column;gap:7px}
.ph{font-size:17px;line-height:1.12;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:var(--pc);transition:color .4s}
.rm{display:flex;align-items:center;gap:5px;font-size:12.5px;font-weight:700;letter-spacing:.4px;color:var(--mu);min-height:16px}
.rm:empty{display:none}
.rm svg{flex:none;width:14px;height:14px;fill:var(--ac)}
.rm span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rm.er{color:var(--er);align-items:flex-start}.rm.er svg{fill:var(--er)}.rm.er span{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.mid{display:flex;gap:10px;align-items:center}.mid.solo{justify-content:center}
.rg{position:relative;flex:none;width:106px;height:106px}
.rg>svg{display:block;width:100%;height:100%;overflow:visible}
.rc{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;pointer-events:none}
.rc b{font:900 23px/1 ${S.n};font-variant-numeric:tabular-nums}
.rc b i{font-size:11px;font-style:normal;opacity:.7;margin-left:1px}
.rc b svg{display:block;width:26px;height:26px;fill:var(--pc);color:var(--pc)}
.rc em:empty{display:none}
.rc em{font-style:normal;font-size:8px;font-weight:700;letter-spacing:1px;text-transform:uppercase;opacity:.75;margin-top:4px;max-width:70px}
.tls{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}
.tl{padding:4px 9px;min-width:0}
.tl>*{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tl em{font-style:normal;font-size:8.5px;letter-spacing:1px;text-transform:uppercase;opacity:.72}
.tl b{font:700 15px/1.25 ${S.n};font-variant-numeric:tabular-nums}
.tl b i{font-size:9.5px;font-style:normal;opacity:.75;margin-left:2px}
.tl b.lo{color:var(--er)}
.ft{display:flex;gap:6px;align-items:stretch;margin-top:12px;padding:8px 6px 7px}
.grp{display:flex;gap:2px;justify-content:space-around;min-width:0}
.g3{flex:3}.g2{flex:2}.g1{flex:1.3}
.sep{flex:none;width:1px;background:currentColor;opacity:.15;margin:2px 0}
.it{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center}
.gv{height:46px;display:flex;align-items:center;justify-content:center}
.gv svg{display:block;overflow:visible}
.it b{font:700 12.5px/1.2 ${S.n};margin-top:3px;white-space:nowrap}
.it em{font-style:normal;font-size:8.5px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;opacity:.72;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.it.w b,.it.w em{color:var(--er);opacity:1}
.wb{animation:rvBl 1.2s ease-in-out infinite}
.bts{display:flex;gap:10px;margin-top:12px}
.bt{all:unset;box-sizing:border-box;flex:1 1 0;min-width:0;display:flex;align-items:center;justify-content:center;gap:7px;padding:9px 10px;cursor:pointer;font:700 12px ${S.f};letter-spacing:1.2px;text-transform:uppercase;white-space:nowrap;transition:flex-grow .3s,filter .2s;-webkit-tap-highlight-color:transparent}
.bt>span{overflow:hidden;text-overflow:ellipsis}
.bt svg{flex:none;width:15px;height:15px;fill:currentColor}
.bt:active{filter:brightness(1.25)}
.bt.arm{flex-grow:2.6;animation:rvBl .8s ease-in-out infinite}
.bt.dis{opacity:.38;cursor:default;filter:saturate(.4)}
.sc .sb{transform-origin:0 0}
.clean .sb{animation:rvSp .32s linear infinite}.clean .sb.r{animation-direction:reverse}
.spin{animation:rvSp 1.3s linear infinite}
.pul{animation:rvPu 1.6s ease-in-out infinite}
.bl{animation:rvBl 1s ease-in-out infinite}
.bub{animation:rvBu 2s ease-in infinite;opacity:0}
.pt{animation:rvPt 1.4s linear infinite;opacity:0}
.duct,.gd{animation:rvDu .5s linear infinite}.gd{stroke-dasharray:3 5}
.hw{animation:rvHw 2.1s ease-in infinite;opacity:0}
.zz{animation:rvZz 3s ease-in-out infinite;opacity:0}
.lv{transform-box:fill-box;transform-origin:50% 100%}
.wash .lvc{animation:rvDr 2.4s ease-in-out infinite alternate}.wash .lvd{animation:rvFi 2.4s ease-in-out infinite alternate}
.empty .lvu{animation:rvFi 1.4s ease-in-out infinite alternate}.empty .bs{animation:rvSh .16s linear infinite}
.clean .led,.ret .led{animation:rvBl .9s steps(2) infinite}.chg .led{animation:rvPu 2s ease-in-out infinite}
.err .bi{transform:rotate(-8deg)}
.un .sc{filter:grayscale(.85) brightness(.7)}
.ng{filter:drop-shadow(0 0 3px #00E5FF)}.vg{filter:drop-shadow(0 0 2.5px #C77DFF)}
.rva{transition:stroke-dasharray 1s ease}
.ndl{transition:transform 1.1s cubic-bezier(.3,1.35,.5,1)}.wob{animation:rvWb 2.4s ease-in-out infinite}
.sg path{stroke:#ffffff14;transition:stroke .35s}.sg path.on{stroke:var(--c)}.sg.ch path{animation:rvCh 1.32s linear infinite}
@keyframes rvSp{to{transform:rotate(360deg)}}
@keyframes rvPu{50%{opacity:.25}}
@keyframes rvBl{50%{opacity:.35}}
@keyframes rvBu{0%{transform:translateY(0);opacity:0}20%{opacity:.95}100%{transform:translateY(-26px);opacity:0}}
@keyframes rvPt{0%{transform:translateY(0);opacity:0}15%,80%{opacity:1}100%{transform:translateY(-36px);opacity:0}}
@keyframes rvDu{to{stroke-dashoffset:-8}}
@keyframes rvHw{0%{transform:translateY(4px);opacity:0}40%{opacity:.85}100%{transform:translateY(-12px);opacity:0}}
@keyframes rvZz{0%{transform:translate(0,4px);opacity:0}30%,70%{opacity:.9}100%{transform:translate(4px,-6px);opacity:0}}
@keyframes rvDr{from{transform:scaleY(1)}to{transform:scaleY(.68)}}
@keyframes rvFi{from{transform:scaleY(.7)}to{transform:scaleY(1.12)}}
@keyframes rvSh{50%{transform:translateX(.7px)}}
@keyframes rvWb{0%,100%{transform:rotate(-70deg)}50%{transform:rotate(70deg)}}
@keyframes rvCh{0%,100%{stroke:#ffffff14}8%{stroke:var(--pc)}30%{stroke:#ffffff14}}
@keyframes rvTr{to{stroke-dashoffset:0}}
${S.css}
@container (max-width:500px){.row{flex-direction:column;align-items:stretch}.art{flex:none;width:100%;max-width:440px;margin:0 auto}}
@container (max-width:430px){.ft{flex-wrap:wrap;row-gap:10px}.sep{display:none}.g3{flex:1 1 100%}.g2,.g1{flex:1 1 40%}.bt{font-size:11px;letter-spacing:.6px}}
@media (prefers-reduced-motion:reduce){ha-card *,ha-card::after{animation:none!important;transition:none!important}}`; }
}

if(!customElements.get('robot-vacuum-card')) customElements.define('robot-vacuum-card',RobotVacuumCard);
window.customCards=window.customCards||[];
if(!window.customCards.find(x=>x.type==='robot-vacuum-card')) window.customCards.push({type:'robot-vacuum-card',name:'Robot Vacuum Card',description:'Animated robot vacuum with self-wash / auto-empty base: cleaning route, progress, room, consumables, water tanks, suction, start / pause / return to dock. Styles: futuristic, industrial, sport, retro. demo: true loops the whole sequence.',preview:true});
console.info(`%c ROBOT-VACUUM-CARD %c v${RVC_VERSION} `,'color:#04101f;background:#00E5FF;font-weight:700','color:#00E5FF;background:#04101f');
