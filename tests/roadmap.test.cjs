// Run: node tests/roadmap.test.cjs
// Test the dependency-free decision engine and generated markup with a minimal DOM stub.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
const elements = new Map();
const element = id => {
 if (!elements.has(id)) elements.set(id,{innerHTML:'',hidden:false,style:{},classList:{add(){},remove(){},toggle(){}},setAttribute(){},removeAttribute(){},focus(){},scrollIntoView(){},showModal(){},close(){}});
 return elements.get(id);
};
const ctx = vm.createContext({console,assert,URL,location:{href:'https://example.test/roadmap/'},localStorage:{getItem(){return null},setItem(){}},document:{getElementById:element,querySelectorAll(){return []},querySelector(){return null},addEventListener(){}},window:{scrollY:0}});
vm.runInContext(script,ctx);
const results = vm.runInContext(`
(() => {
 assert.equal(recommend(), 'agent');
 assert.ok(document.getElementById('configure').innerHTML.includes('Tool-using agent'));
 let count=0, allPatterns=new Set();
 const original=state;
 for(const use of CASES) for(const shape of QUESTIONS[1].options) for(const builder of QUESTIONS[5].options)
 for(const hosting of QUESTIONS[6].options) for(const priority of QUESTIONS[7].options){
   state=copyPreset(use.id); Object.assign(state,{shape:shape.id,builder:builder.id,hosting:hosting.id,priority:priority.id});
   const primary=recommend(); allPatterns.add(primary);
   const candidates=[primary,...alternatives(primary)];
   assert.equal(new Set(candidates).size,3);
   for(const id of candidates){
     const rows=makeStack(id); assert.ok(rows.length>=4);
     for(const row of rows) {assert.ok(row.name&&row.detail);for(const key of row.refs)assert.ok(DOCS[key]);}
     assert.ok(diagram(id).includes(PATTERNS[id].core));
     assert.equal(milestones(id).length,8);
     assert.ok(costDrivers(id).length);
     if(state.hosting==='local')assert.notEqual(routeMode(id),'managed');
     count++;
   }
 }
 assert.equal(allPatterns.size,6);
 for(const interfaceOption of QUESTIONS[4].options) for(const authority of QUESTIONS[3].options) {
   state={...copyPreset('personal'),interface:interfaceOption.id,authority:authority.id,context:['docs','api','web','ui','memory']};
   assert.ok(diagram('agent').includes(PATTERNS.agent.core));
   assert.ok(makeStack('agent').some(x=>x.role==='Interface'));
   assert.ok(buildMarkdown().includes('Implementation checklist'));
 }
 state=copyPreset('support');
 assert.equal(recommend(),'rag');
 assert.ok(renderConfigure()===undefined);
 assert.ok(document.getElementById('configure').innerHTML.includes('RAG assistant'));
 renderCompare();assert.equal((document.getElementById('compare').innerHTML.match(/<article class="route /g)||[]).length,3);
 chosen='workflow';renderBuild();
 assert.ok(document.getElementById('build').innerHTML.includes('Suggested stack'));
 assert.ok(document.getElementById('build').innerHTML.includes('data-milestone="m7"'));
 assert.ok(buildMarkdown().includes('LLM-powered workflow'));
 assert.deepEqual(cleanState({use:'invalid',context:['invalid','docs','none','docs'],shape:'bad'}).context,['docs']);
 state=original;chosen=null;
 return {testedArchitecturePaths:count, patterns:[...allPatterns]};
})()
`,ctx);
console.log('PASS',JSON.stringify(results));
