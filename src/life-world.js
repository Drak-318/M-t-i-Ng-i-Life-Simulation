/* Deterministic local navigation, daily ledger and week review. */
(function setup(root){
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function createNavigation(locations){
  const bounds={minX:-38,maxX:38,minZ:-30,maxZ:30},key=(x,z)=>`${x},${z}`;
  const blocked=(x,z)=>x<bounds.minX||x>bounds.maxX||z<bounds.minZ||z>bounds.maxZ||locations.some(p=>p.kind!=="park"&&Math.abs(x-p.x)<p.w/2+.65&&Math.abs(z-p.z)<p.d/2+.65);
  const walkable=[];
  for(let z=-30;z<=30;z++)for(let x=-38;x<=38;x++)if(!blocked(x,z))walkable.push({x,z});
  function nearest(x,z){let best=null,dist=Infinity;for(const p of walkable){const d=(x-p.x)**2+(z-p.z)**2;if(d<dist){best=p;dist=d}}return best}
  function segmentClear(a,b){const steps=Math.max(1,Math.ceil(Math.hypot(a.x-b.x,a.z-b.z)*4));for(let i=0;i<=steps;i++){const t=i/steps;if(blocked(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t))return false}return true}
  function route(from,to){
    if(!Number.isFinite(from.x)||!Number.isFinite(from.z)||!Number.isFinite(to.x)||!Number.isFinite(to.z))return[];
    const start=nearest(from.x,from.z),end=nearest(to.x,to.z);if(!start||!end)return[];
    if(segmentClear(from,end))return[end];
    const open=[{...start,g:0,f:Math.hypot(start.x-end.x,start.z-end.z)}],dist=new Map([[key(start.x,start.z),0]]),prev=new Map(),closed=new Set();
    let nodes=0;
    while(open.length&&nodes<7000){
      let best=0;for(let i=1;i<open.length;i++)if(open[i].f<open[best].f)best=i;
      const p=open.splice(best,1)[0],k=key(p.x,p.z);if(closed.has(k))continue;closed.add(k);nodes++;
      if(p.x===end.x&&p.z===end.z){const path=[{x:p.x,z:p.z}];let n=k;while(prev.has(n)){const q=prev.get(n);path.push(q);n=key(q.x,q.z)}path.reverse();const simplified=[];let at=from;
        for(let i=0;i<path.length;){let j=path.length-1;while(j>i&&!segmentClear(at,path[j]))j--;simplified.push(path[j]);at=path[j];i=j+1}return simplified}
      for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
        const x=p.x+dx,z=p.z+dz;if(blocked(x,z)||dx&&dz&&(blocked(p.x+dx,p.z)||blocked(p.x,p.z+dz)))continue;
        const nk=key(x,z),g=p.g+Math.hypot(dx,dz);if(g>=(dist.get(nk)??Infinity))continue;
        dist.set(nk,g);prev.set(nk,{x:p.x,z:p.z});open.push({x,z,g,f:g+Math.hypot(x-end.x,z-end.z)});
      }
    }return[];
  }
  return{blocked,nearest,route,segmentClear};
 }
 function economy(state,absoluteDay){
  const l=state.life;if(!l)return null;
  l.ledger=Array.isArray(l.ledger)?l.ledger:[];if(!Number.isInteger(l.lastSettledDay))l.lastSettledDay=Math.max(0,absoluteDay-1);
  if(absoluteDay<=l.lastSettledDay)return null;
  let totalIncome=0,totalExpense=0;
  for(let day=l.lastSettledDay+1;day<=absoluteDay;day++){
    let income=0,expense=Math.min(state.money,35000);
    state.money-=expense;state.energy=clamp(state.energy-3,0,100);state.stress=clamp(state.stress+(expense<35000?2:0),0,100);
    if(day%28===0){income=10000000;state.money+=income;const rent=Math.min(state.money,4000000);state.money-=rent;expense+=rent}
    l.ledger.push({day,income,expense,balance:state.money});totalIncome+=income;totalExpense+=expense;
  }
  l.lastSettledDay=absoluteDay;l.ledger=l.ledger.slice(-120);return {income:totalIncome,expense:totalExpense};
 }
 function weekly(state,characters){
  const l=state.life;const end=l?.clock??0,from=Math.max(0,end-10080);
  const actions=(l?.log||[]).filter(e=>e.clock>=from&&e.clock<end);
  const accounts=(l?.ledger||[]).filter(e=>e.day>Math.floor(from/1440)&&e.day<=Math.floor(end/1440));
  const people=characters.filter(c=>c.memories?.length).length;
  return {week:Math.max(1,Math.floor(end/10080)),actions:actions.length,people,income:accounts.reduce((n,x)=>n+x.income,0),expense:accounts.reduce((n,x)=>n+x.expense,0),balance:state.money,energy:Math.round(state.energy),stress:Math.round(state.stress),career:l?.career||0,learning:l?.learning||0,family:l?.family||0};
 }
 root.LifeWorld={createNavigation,economy,weekly};
})(globalThis);
