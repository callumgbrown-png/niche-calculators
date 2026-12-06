import fs from 'fs';import {tools} from './tools-pro.mjs';
const $=x=>'$'+x.toFixed(2),N=x=>Math.round(x),P=x=>x.toFixed(2)+'%';
for(const t of tools){const v=Object.fromEntries(t.fields.map(f=>[f[0],f[2]]));
 const f=new Function('$','N','P','return ('+t.calc.toString().replace(/^calc/,'function')+')')($,N,P);const o=f(v);
 console.log(t.id,'|',o.rows.slice(0,3).map(x=>x.join('=')).join('; '));
 const h=fs.readFileSync(t.id+'/index.html','utf8');new Function(h.match(/<script>(.*)<\/script>/s)[1].replace(/document\.getElementById\([^)]*\)/g,'({addEventListener(){},set onclick(x){}})').replace(/load\(\);run\(\)$/,''));}
