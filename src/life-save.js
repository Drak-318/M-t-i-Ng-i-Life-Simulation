/* Validate and migrate saved games before touching live state. */
(function install(root){
 const assert=(v,msg)=>{if(!v)throw Error(msg)};
 const object=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
 const finite=(v,min,max)=>Number.isFinite(v)&&v>=min&&v<=max;
 function validate(input){
  assert(object(input),"Invalid save");
  const d=JSON.parse(JSON.stringify(input));
  assert(d.version===undefined||d.version===2,"Unsupported save version");
  const s=d.state;assert(object(s),"Missing state");
  assert(Number.isInteger(s.day)&&s.day>=1&&s.day<=7,"Invalid day");
  assert(Number.isInteger(s.min)&&s.min>=0&&s.min<1440,"Invalid time");
  assert(finite(s.money,0,1e12),"Invalid balance");
  for(const k of ["energy","stress","confidence"])assert(finite(s[k],0,100),"Invalid "+k);
  assert(Array.isArray(s.memories)&&Array.isArray(s.done),"Invalid story state");
  s.memories=s.memories.filter(m=>object(m)&&typeof m.id==="string").slice(-2000);
  s.done=s.done.filter(x=>typeof x==="string").slice(-500);
  if(!Number.isInteger(s.week)||s.week<1)s.week=1;
  if(s.life!==undefined){const l=s.life;assert(object(l)&&l.version===1&&Number.isSafeInteger(l.clock)&&l.clock>=0&&l.clock<=52560000&&l.clock%10080===(s.day-1)*1440+s.min,"Invalid life clock");assert(Number.isInteger(l.seed)&&l.seed>=0&&l.seed<=4294967295,"Invalid seed");for(const k of ["seen","visits"])assert(object(l[k])&&Object.values(l[k]).every(v=>Number.isSafeInteger(v)&&v>=0&&v<=l.clock),"Invalid cooldown");assert(Array.isArray(l.pending)&&l.pending.every(p=>object(p)&&["career","family","learning","stress"].includes(p.key)&&finite(p.delta,-100,100)&&Number.isSafeInteger(p.due)&&p.due>=0&&typeof p.source==="string"),"Invalid pending queue");for(const k of ["career","family","learning"])assert(finite(l[k],0,100),"Invalid progress");l.ready=(Array.isArray(l.ready)?l.ready:[]).filter(p=>object(p)&&typeof p.source==="string"&&Number.isSafeInteger(p.expires));l.log=Array.isArray(l.log)?l.log.filter(x=>object(x)&&typeof x.id==="string"&&Number.isInteger(x.choice)&&Number.isSafeInteger(x.clock)&&x.clock>=0&&x.clock<=l.clock).slice(-200):[];const today=Math.floor(l.clock/1440);l.lastSettledDay=Number.isInteger(l.lastSettledDay)&&l.lastSettledDay>=0&&l.lastSettledDay<=today?l.lastSettledDay:today;l.ledger=Array.isArray(l.ledger)?l.ledger.filter(x=>object(x)&&Number.isInteger(x.day)&&x.day>0&&x.day<=today&&finite(x.income,0,1e12)&&finite(x.expense,0,1e12)&&finite(x.balance,0,1e12)).slice(-120):[];l.offer=null;l.week=1+Math.floor(l.clock/10080)}
  function position(p){assert(object(p)&&finite(p.x,-100,100)&&finite(p.z,-100,100)&&Number.isFinite(p.yaw),"Invalid position");return{x:p.x,z:p.z,yaw:p.yaw}}
  d.player=position(d.player);d.linh=d.linh?position(d.linh):null;d.npcs=Array.isArray(d.npcs)?d.npcs.slice(0,12).map(position):[];
  const ids=new Set();d.characterProfiles=(Array.isArray(d.characterProfiles)?d.characterProfiles:[]).map(p=>{
    assert(object(p)&&typeof p.id==="string"&&!ids.has(p.id),"Invalid NPC profile");ids.add(p.id);
    const o={id:p.id};
    for(const k of ["energy","workload","familyPressure","socialEnergy"]){if(p[k]!==undefined){assert(finite(p[k],0,100),"Invalid NPC "+k);o[k]=p[k]}}
    if(p.emotionalAvailability!==undefined){assert(finite(p.emotionalAvailability,0,1),"Invalid availability");o.emotionalAvailability=p.emotionalAvailability}
    if(p.relationship!==undefined){assert(object(p.relationship),"Invalid relationship");o.relationship={};for(const k of ["affection","trust","understanding","closeness","respect","hurt","irritation","compatibility","willingness_to_continue"]){const v=p.relationship[k]??(k==="compatibility"||k==="willingness_to_continue"?50:0);assert(finite(v,0,100),"Invalid relationship score");o.relationship[k]=v}}
    for(const k of ["mood","currentActivity","lastAction","independentGoal"])if(typeof p[k]==="string")o[k]=p[k].slice(0,300);
    if(Number.isInteger(p.lastDecisionDay))o.lastDecisionDay=p.lastDecisionDay;
    if(Array.isArray(p.memories))o.memories=p.memories.filter(m=>object(m)&&typeof m.id==="string").slice(-80);
    return o;
  });
  return d;
 }
 root.LifeSave={validate};
})(globalThis);
