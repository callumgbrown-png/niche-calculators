import fs from 'fs';
const tools = [
 {id:'sourdough-hydration',title:'Sourdough Hydration & Baker\'s Percentage Calculator',desc:'Find hydration, starter percentage and salt for any sourdough recipe.',aff:['Banneton proofing basket','Digital kitchen scale','Dutch oven'],
  fields:[['flour','Total flour (g)',500],['water','Water (g)',350],['starter','Starter (g, 100% hydration)',100],['salt','Salt (g)',10]],
  js:`const f=v.flour+v.starter/2,w=v.water+v.starter/2;return [['True hydration',(w/f*100).toFixed(1)+'%'],['Starter %',(v.starter/f*100).toFixed(1)+'%'],['Salt %',(v.salt/f*100).toFixed(2)+'%'],['Total dough',(v.flour+v.water+v.starter+v.salt)+' g']]`},
 {id:'aquarium-stocking',title:'Aquarium Volume & Stocking Calculator',desc:'Tank volume in litres/gallons and a rough small-fish stocking guide.',aff:['Aquarium test kit','Canister filter','Aquarium heater'],
  fields:[['l','Length (cm)',90],['w','Width (cm)',30],['h','Height (cm)',40]],
  js:`const L=v.l*v.w*v.h/1000*0.9;return [['Usable volume',L.toFixed(1)+' L'],['US gallons',(L/3.785).toFixed(1)],['Small fish (~3 cm, ~1 per 4 L)',Math.floor(L/4)],['Filter flow target (4-6x/hr)',Math.round(L*4)+'-'+Math.round(L*6)+' L/h']]`},
 {id:'bee-syrup',title:'Beekeeping Sugar Syrup Calculator',desc:'Sugar and water amounts for 1:1 and 2:1 syrup feeding.',aff:['Hive feeder','Beekeeping suit','Hive tool'],
  fields:[['vol','Syrup wanted (litres)',5]],
  js:`const r=(a,b)=>{const t=a+b;return [(v.vol*a/t*1.3).toFixed(2),(v.vol*b/t).toFixed(2)]};const a=r(1,1),b=r(2,1);return [['1:1 spring syrup sugar (kg)',a[0]],['1:1 water (L)',a[1]],['2:1 autumn syrup sugar (kg)',b[0]],['2:1 water (L)',b[1]]]`},
 {id:'tippet-taper',title:'Fly Fishing Leader & Tippet Taper Calculator',desc:'Rule-of-thumb tippet size from fly size (the rule of 4).',aff:['Fluorocarbon tippet spool','Fly box','Nippers'],
  fields:[['fly','Fly hook size (e.g. 16)',16]],
  js:`const x=Math.round(v.fly/4);return [['Tippet size','X'+Math.max(0,x)+' ('+['0.011"','0.010"','0.009"','0.008"','0.007"','0.006"','0.005"'][Math.min(6,Math.max(0,x))]+' approx)'],['Suggested leader length','9 ft']]`},
 {id:'3d-print-cost',title:'3D Print Cost Calculator',desc:'True cost of a print including filament, power and failure margin.',aff:['PLA filament','Filament dryer','Print bed adhesive'],
  fields:[['g','Filament used (g)',60],['kg','Spool price per kg',22],['h','Print time (hours)',4],['w','Printer watts',150],['kwh','Electricity per kWh',0.2],['fail','Failure rate %',10]],
  js:`const base=v.g/1000*v.kg+v.h*v.w/1000*v.kwh;const t=base*(1+v.fail/100);return [['Material',(v.g/1000*v.kg).toFixed(2)],['Electricity',(v.h*v.w/1000*v.kwh).toFixed(2)],['Cost incl. failures',t.toFixed(2)],['Suggested sell price (3x)',(t*3).toFixed(2)]]`},
 {id:'raw-dog-food',title:'Raw Dog Food Portion Calculator',desc:'Daily raw feeding amount by weight and activity (2-3% of body weight).',aff:['Kitchen scale','Freezer containers','Meat grinder'],
  fields:[['kg','Dog weight (kg)',20],['pct','Feed % of body weight',2.5]],
  js:`const d=v.kg*v.pct*10;return [['Daily total (g)',Math.round(d)],['Muscle meat 80% (g)',Math.round(d*.8)],['Bone 10% (g)',Math.round(d*.1)],['Organ 10% (g)',Math.round(d*.1)]]`},
 {id:'dipole-antenna',title:'Ham Radio Dipole Antenna Length Calculator',desc:'Half-wave dipole length for any frequency in MHz.',aff:['Coax cable','Antenna balun','SWR meter'],
  fields:[['f','Frequency (MHz)',14.2]],
  js:`const ft=468/v.f;return [['Total length (ft)',ft.toFixed(2)],['Total length (m)',(ft*0.3048).toFixed(2)],['Each leg (m)',(ft*0.3048/2).toFixed(2)]]`},
 {id:'priming-sugar',title:'Beer Priming Sugar Calculator',desc:'Corn sugar needed to carbonate a homebrew batch.',aff:['Bottle capper','Brewing bottles','Auto-siphon'],
  fields:[['L','Batch size (litres)',20],['vol','Target CO2 volumes',2.4],['T','Beer temperature (°C)',20]],
  js:`const resid=3.0378-0.050062*(v.T*9/5+32)+0.00026555*Math.pow(v.T*9/5+32,2);const g=(v.vol-resid)*v.L*3.8;return [['Residual CO2',resid.toFixed(2)],['Corn sugar (g)',Math.max(0,g).toFixed(0)],['Table sugar (g)',Math.max(0,g*.91).toFixed(0)]]`},
 {id:'coffee-ratio',title:'Coffee Brew Ratio Calculator',desc:'Grams of coffee and water for any brew method and strength.',aff:['Burr grinder','Gooseneck kettle','Coffee scale'],
  fields:[['ml','Water (ml)',500],['ratio','Ratio 1: (e.g. 16)',16]],
  js:`return [['Coffee (g)',(v.ml/v.ratio).toFixed(1)],['Strong 1:14 (g)',(v.ml/14).toFixed(1)],['Light 1:17 (g)',(v.ml/17).toFixed(1)]]`},
 {id:'kombucha-scaler',title:'Kombucha Batch Scaler',desc:'Scale tea, sugar and starter for any jar size.',aff:['Glass fermentation jar','pH test strips','Heat mat'],
  fields:[['L','Batch size (litres)',4]],
  js:`return [['Water (L)',(v.L*.9).toFixed(2)],['Sugar (g)',Math.round(v.L*70)],['Tea bags',Math.round(v.L*2)],['Starter liquid (L)',(v.L*.1).toFixed(2)]]`},
];
const css=`body{font:16px system-ui;max-width:640px;margin:2rem auto;padding:0 1rem;color:#222}label{display:block;margin:.6rem 0}input{width:100%;padding:.5rem;font-size:1rem}table{width:100%;margin:1rem 0;border-collapse:collapse}td{padding:.4rem;border-bottom:1px solid #ddd}td:last-child{font-weight:700;text-align:right}.aff a{display:inline-block;margin:.2rem .4rem .2rem 0;padding:.4rem .7rem;background:#eef;border-radius:6px;text-decoration:none}small{color:#666}`;
const adsense='<!-- AdSense: paste your script tag here after approval -->';
for(const t of tools){
 fs.mkdirSync(t.id,{recursive:true});
 const inputs=t.fields.map(([k,l,d])=>`<label>${l}<input id="${k}" type="number" step="any" value="${d}"></label>`).join('');
 const links=t.aff.map(a=>`<a rel="sponsored noopener" target="_blank" href="https://www.amazon.com/s?k=${encodeURIComponent(a)}&tag=YOUR-AFFILIATE-TAG">${a}</a>`).join('');
 fs.writeFileSync(t.id+'/index.html',`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t.title}</title><meta name="description" content="${t.desc}">${adsense}<style>${css}</style></head><body><h1>${t.title}</h1><p>${t.desc}</p>${inputs}<table id="out"></table><h3>Recommended gear</h3><div class="aff">${links}</div><p><small>As an affiliate we may earn from qualifying purchases. Estimates only. <a href="../">More tools</a></small></p><script>const ids=${JSON.stringify(t.fields.map(f=>f[0]))};function calc(){const v={};ids.forEach(i=>v[i]=parseFloat(document.getElementById(i).value)||0);const rows=(()=>{${t.js}})();document.getElementById('out').innerHTML=rows.map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>').join('')}ids.forEach(i=>document.getElementById(i).addEventListener('input',calc));calc()</script></body></html>`);
}
fs.writeFileSync('index.html',`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Niche Calculators</title><style>${css}</style></head><body><h1>Niche Calculators</h1><ul>${tools.map(t=>`<li><a href="${t.id}/">${t.title}</a><br><small>${t.desc}</small></li>`).join('')}</ul></body></html>`);
fs.writeFileSync('sitemap-urls.txt',tools.map(t=>t.id+'/').join('\n'));
