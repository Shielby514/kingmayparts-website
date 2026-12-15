(function(root){'use strict';
function parse(text,catalogue){
 if(typeof text!=='string'||text.length>20000)return {items:[],errors:[{line:0,reason:'Paste no more than 20,000 characters.'}]};
 const lines=text.split(/\r?\n/);if(lines.length>200)return {items:[],errors:[{line:0,reason:'Paste no more than 200 lines.'}]};
 const by=new Map(catalogue.map(p=>[p.id,p])),seen=new Set(),items=[],errors=[];
 lines.forEach((line,index)=>{if(!line.trim())return;const cols=line.split(/[\t,]/).map(x=>x.trim());
  if(cols.length>2||!cols[0]){errors.push({line:index+1,reference:cols[0]||'',reason:'Use one reference and optional quantity, separated by a comma or tab.'});return}
  const reference=cols[0],id=reference.toUpperCase().replace(/[\s-]/g,'');
  if(!by.has(id)){errors.push({line:index+1,reference,reason:'No exact catalogue match. Keep this line for manual review.'});return}
  const q=cols.length===1?'1':cols[1];if(!/^\d+$/.test(q)||!Number.isSafeInteger(Number(q))||Number(q)<1||Number(q)>100000){errors.push({line:index+1,reference,reason:'Use a whole quantity from 1 to 100,000.'});return}
  if(seen.has(id)){errors.push({line:index+1,reference,reason:'Duplicate reference in pasted list; quantities were not combined.'});return}
  seen.add(id);items.push({id,quantity:Number(q),reference:by.get(id).oe,line:index+1});
 });return {items,errors};
}
if(typeof module==='object'&&module.exports)module.exports={parse};else root.KingmayBulkParser={parse};
})(typeof window!=='undefined'?window:globalThis);
