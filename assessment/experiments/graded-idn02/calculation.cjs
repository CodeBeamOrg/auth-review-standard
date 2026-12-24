'use strict';
const assert=require('node:assert/strict');
const mix={capability:35,quality:45,experience:20};
function minimum(instances) {
  assert(instances.length>0);
  for(const i of instances) assert(Number.isInteger(i.lower)&&Number.isInteger(i.upper)&&i.lower>=0&&i.upper<=4&&i.lower<=i.upper);
  const lower=Math.min(...instances.map(i=>i.lower));
  const upper=Math.min(...instances.map(i=>i.upper));
  return {lower,upper,score:lower===upper?lower:null,verified:instances.every(i=>i.verified)};
}
if(process.argv.includes('--self-test')){
  const i=(lower,upper=lower,verified=false)=>({lower,upper,verified});
  for(let n=0;n<=4;n++)assert.equal(minimum([i(n)]).score,n);
  assert.deepEqual(minimum([i(3,4),i(4)]),{lower:3,upper:4,score:null,verified:false});
  assert.deepEqual(minimum([i(2),i(2,4)]),{lower:2,upper:2,score:2,verified:false});
  assert.equal(minimum([i(0),i(3,4)]).score,0);
  assert.equal(minimum([i(4),i(4,4,true)]).verified,false);
  console.log('Nine numerical checks passed.');
}else{
  const input=require('./criterion-outcomes.json');
  const rows=input.criteria.map(c=>({...c,result:c.applicability==='applicable'?minimum(c.instances):null}));
  const active=rows.filter(c=>c.result);
  const sum=xs=>xs.reduce((a,b)=>a+b,0);
  function summary(group,weight){
    const assigned=group.filter(c=>c.result.score!==null);
    const assignedWeight=sum(assigned.map(weight));
    const critical=group.filter(c=>c.critical);
    const complete=group.filter(c=>c.result.verified);
    const criticalComplete=critical.filter(c=>c.result.verified&&c.result.score!==null);
    const bounds=['lower','upper'].map(side=>sum(group.map(c=>25*weight(c)*c.result[side])));
    const qualify=assigned.length/group.length>=.8&&assignedWeight>=.9&&complete.length===group.length&&criticalComplete.length===critical.length;
    return {applicable:group.length,assigned:assigned.length,unassigned:group.length-assigned.length,countCoverage:100*assigned.length/group.length,
      weightedCoverage:100*assignedWeight,complete:complete.length,criticalComplete:criticalComplete.length,criticalApplicable:critical.length,
      observed:assignedWeight?sum(assigned.map(c=>25*weight(c)*c.result.score))/assignedWeight:null,
      bounds,displayBounds:bounds.map((n,i)=>(i?Math.ceil:Math.floor)(Number((10*n).toFixed(10)))/10),
      status:!assignedWeight?'Unavailable':qualify?(assigned.length===group.length?'Complete':'Qualified'):'Provisional'};
  }
  const groups=Object.fromEntries(Object.keys(mix).map(d=>[d,active.filter(c=>c.dimension===d)]));
  const dimensions=Object.fromEntries(Object.entries(groups).map(([d,g])=>[d,summary(g,()=>1/g.length)]));
  const subdomain=summary(active,c=>mix[c.dimension]/100/groups[c.dimension].length);
  if(subdomain.observed!==null&&Object.values(dimensions).some(x=>x.weightedCoverage<75))subdomain.status='Provisional';
  console.log(JSON.stringify({experimental:true,product:input.product,arsBase:input.arsBase,dimensions,subdomain,
    candidates:rows.length,excluded:rows.length-active.length,applicabilityResolutionCoverage:100,
    results:Object.fromEntries(rows.map(c=>[c.id,c.result])),gate:input.gate},null,2));
}
