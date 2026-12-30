(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Sanad=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
function normalize(s){return String(s??'').normalize('NFKC').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/gu,'').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[أإآٱ]/g,'ا').replace(/[\u200C\u200D\u200E\u200F]/g,' ').replace(/\s+/gu,' ').trim().toLowerCase();}
function search(docs,query,mode='phrase'){const q=normalize(query);if(!q)return [];const terms=q.split(' ');const out=[];for(const doc of docs){String(doc.text).split(/\r?\n/).forEach((line,i)=>{const hay=normalize(line);if(mode==='all'?terms.every(t=>hay.includes(t)):hay.includes(q)){out.push({id:doc.id,title:doc.title,reference:doc.reference||'',line:i+1,text:line});}});}return out;}
function citation(hit){return [hit.title,hit.reference,'سطر '+hit.line].filter(Boolean).join('، ');}
function csv(notes){const escape=s=>'"'+String(s??'').replace(/"/g,'""')+'"';const rows=[['عنوان','مشخصات منبع','سطر','عبارت','یادداشت'],...notes.map(n=>[n.title,n.reference,n.line,n.text,n.note])];return '\uFEFF'+rows.map(r=>r.map(escape).join(',')).join('\r\n');}
return {normalize,search,citation,csv};
});
