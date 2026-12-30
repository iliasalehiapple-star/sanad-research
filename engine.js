(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Sanad=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
function normalize(s){return String(s??'').normalize('NFKC').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/gu,'').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[أإآٱ]/g,'ا').replace(/[\u200C\u200D\u200E\u200F]/g,' ').replace(/\s+/gu,' ').trim().toLowerCase();}
function search(docs,query,mode='phrase'){const q=normalize(query);if(!q)return [];const terms=q.split(' ');const out=[];for(const doc of docs){String(doc.text).split(/\r?\n/).forEach((line,i)=>{const hay=normalize(line);if(mode==='all'?terms.every(t=>hay.includes(t)):hay.includes(q)){out.push({id:doc.id,title:doc.title,reference:doc.reference||'',line:i+1,text:line});}});}return out;}
function citation(hit){return [hit.title,hit.reference,'سطر '+hit.line].filter(Boolean).join('، ');}
function csv(notes){const escape=s=>{let v=String(s??'');if(/^[\s\uFEFF]*[=+@-]/u.test(v)||/^[\t\r\n]/u.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"';};const rows=[['عنوان','مشخصات منبع','سطر','عبارت','یادداشت'],...notes.map(n=>[n.title,n.reference,n.line,n.text,n.note])];return '\uFEFF'+rows.map(r=>r.map(escape).join(',')).join('\r\n');}
function parseBackup(raw){
const v=JSON.parse(raw);
if(!v||!Array.isArray(v.docs)||!Array.isArray(v.notes))throw Error('Invalid backup');
const str=(v,max)=>typeof v==='string'&&v.length<=max;
const docIds=new Set(),noteIds=new Set();
for(const d of v.docs){
if(!d||!str(d.id,200)||!d.id||docIds.has(d.id)||!str(d.title,200)||!d.title.trim()||!str(d.reference,1000)||!str(d.text,5*1024*1024))throw Error('Invalid document');
docIds.add(d.id);
}
for(const n of v.notes){
if(!n||!str(n.noteId,200)||!n.noteId||noteIds.has(n.noteId)||!str(n.id,200)||!str(n.title,200)||!str(n.reference,1000)||!Number.isSafeInteger(n.line)||n.line<1||!str(n.text,5*1024*1024)||!str(n.note,100000))throw Error('Invalid note');
noteIds.add(n.noteId);
}
return {docs:v.docs.map(({id,title,reference,text})=>({id,title,reference,text})),notes:v.notes.map(({id,noteId,title,reference,line,text,note})=>({id,noteId,title,reference,line,text,note}))};
}
return {normalize,search,citation,csv,parseBackup};
});
