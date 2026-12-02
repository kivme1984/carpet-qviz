import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
for(const path of ['pmk-quiz/index.html','public/pmk-quiz/index.html','carpet-quiz.html']){
 const html=fs.readFileSync(path,'utf8');for(const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){if(!/\bsrc\s*=|application\/ld\+json/i.test(match[1]))new vm.Script(match[2],{filename:path});}
 assert.ok(!html.includes('fetch(SCRIPT_URL'));assert.ok(html.includes('PMKLeadPortal.submit'));assert.ok(html.includes('lead-client.js'));
}
const html=fs.readFileSync('pmk-quiz/index.html','utf8'),code=html.slice(html.indexOf('function submitOrder()'),html.indexOf('function restartQuiz()'));
for(const mode of ['success','offline','no-consent']){
 const elements=new Map();const get=id=>{if(!elements.has(id))elements.set(id,{value:'Synthetic',checked:mode!=='no-consent',style:{},textContent:''});return elements.get(id);};let calls=0;const ids=[];
 const portal={submit:async input=>{calls++;ids.push(input.details.portalSubmissionId);if(mode==='offline')throw Error('offline');return{number:'02-12-2026-1',createdAt:new Date().toISOString(),destination:'legacy'};}};
 const context={crypto,document:{getElementById:get},state:{history:[]},buildOrderData:()=>({name:'Synthetic',phone:'+70000000000'}),window:{PMKLeadPortal:portal},PMKLeadPortal:portal,showScreen(){},alert(){},setTimeout:f=>f(),console:{warn(){}},Date,fetch:()=>{throw Error('Calendar must not be called by browser');}};
 vm.runInNewContext(code+';submitOrder();',context);await new Promise(r=>setImmediate(r));
 assert.equal(calls,mode==='no-consent'?0:1);if(mode==='success')assert.ok(get('result-title').textContent.includes('02-12-2026-1'));if(mode==='offline')assert.ok(get('result-title').textContent.codePointAt(0)===9888);
}
console.log('PASS all quiz scripts parse; all entries use portal; success/offline/consent; no blind Calendar submission');
