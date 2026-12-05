const assert=require('node:assert/strict');
require('../src/life-probability.js');require('../src/life-save.js');
const E=global.LifeProbability,V=global.LifeSave;
function state(){return{day:1,min:600,money:100000,energy:70,stress:40,confidence:50,memories:[],done:[]}}
for(const [source,row] of Object.entries(E.followups)){
 const s=state();s.min=row[1]*60;E.ensure(s).seed=42;E.accept(s,{lifeId:source.split(':')[0],lifeChoice:0,m:source});
 E.advance(s,2880);s.day=3;
 assert.equal(s.life.pending.length,0);assert.equal(s.life.ready.length,1);
 const saved=JSON.parse(JSON.stringify(s)),a=E.offer(saved,row[0]);assert.equal(a[0],'life:follow:'+source);assert.equal(a[3].length,4);
 E.accept(saved,a[3][0][1]);assert.equal(saved.life.ready.length,0);assert.equal(E.offer(saved,row[0]),null);
 E.advance(s,10080);assert.equal(s.life.ready.length,0);
}
const good={version:2,state:state(),player:{x:0,z:0,yaw:0},npcs:[],characterProfiles:[]};E.ensure(good.state);
assert.doesNotThrow(()=>V.validate(good));
for(const [k,v] of [['day',8],['min',1440],['money',-1],['energy',101],['memories',{}]]){const bad=JSON.parse(JSON.stringify(good));bad.state[k]=v;assert.throws(()=>V.validate(bad))}
const invalid=JSON.parse(JSON.stringify(good));invalid.state.life.clock+=1;assert.throws(()=>V.validate(invalid));
const profile=JSON.parse(JSON.stringify(good));profile.characterProfiles=[{id:'linh',relationship:{trust:200}}];assert.throws(()=>V.validate(profile));
console.log('Life progression and save regression PASS: 8 followups, expiry, save migration and invalid data rejection');
