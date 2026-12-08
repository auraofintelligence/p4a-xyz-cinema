import assert from 'node:assert/strict';
import {monthsBetween,businessContribution,forecast,simpleFunding,volunteerEffort,staffBudget} from './model.mjs';
import {elections,annuals,evidence,sources,locationScenarios,recipientGroup,fundingFlows,staffingOptions,wageBenchmark} from './data.mjs';
assert.deepEqual(monthsBetween('2027-12','2028-02'),['2027-12','2028-01','2028-02']);
assert.throws(()=>monthsBetween('2028-02','2027-12'));
assert.throws(()=>monthsBetween('2026-01','2037-01'));
const trade={units:100,price:20,unitCost:5,fee:2,fixed:300,reserve:160,share:50};
assert.deepEqual(businessContribution(trade),{gross:2000,operating:1160,retained:660,transfer:500});
assert.equal(businessContribution({...trade,fixed:3000}).transfer,0);
assert.equal(businessContribution({...trade,reserve:2000}).transfer,0);
const base={start:'2027-01',end:'2027-03',officeOpen:'2027-02',cash:100,offices:2,rent:100,outgoings:20,staff:80,volunteerSupport:0,fitout:500,bond:200,central:50,monthlyAds:0,campaignAds:200,busHire:100,busWrap:50,donations:0,membership:0,fundraising:0,volunteers:3,hours:2,streams:[]};
const r=forecast(base);
assert.equal(r.rows[0].costs,50);assert.equal(r.rows[0].bond,0);
assert.equal(r.rows[1].costs,1450);assert.equal(r.rows[1].bond,400);
assert.equal(r.rows[2].costs,800);assert.equal(r.rows[2].bond,0);
assert.equal(r.officeCost,1800);assert.equal(r.totalCosts,2300);
assert.equal(r.bondLocked,400);assert.equal(r.extraCash,2600);
assert.equal(r.closing,-2600);assert.equal(r.officeMonths,2);
assert.equal(forecast({...base,streams:[trade]}).monthlyTransfer,500);
assert.equal(forecast({...base,cash:10000}).extraCash,0);
assert.throws(()=>forecast({...base,officeOpen:'2026-12'}));
assert.throws(()=>forecast({...base,officeOpen:'2027-04'}));
// A later recovery does not erase a funding shortfall in an earlier month.
const recovered=forecast({...base,officeOpen:'2027-01',rent:0,outgoings:0,staff:0,central:0,campaignAds:0,busHire:0,busWrap:0,fitout:1000,bond:0,streams:[trade],cash:0});
assert.equal(recovered.extraCash,1500);assert.equal(recovered.closing,-500);
for(const e of elections){assert.ok(Math.abs(e.total-e.parties-e.independents)<.01);assert.ok(e.recipients.filter(([n])=>!n.startsWith('Independent:')).reduce((s,x)=>s+x[1],0)<=e.parties);assert.ok(e.recipients.filter(([n])=>n.startsWith('Independent:')).reduce((s,x)=>s+x[1],0)<=e.independents);assert.ok(sources.some(s=>s.id===e.source));}
assert.equal(elections[0].total,69622617.44);
for(const a of annuals){assert.ok(a.payments>0);assert.ok(a.receipts===null||a.receipts>0);assert.ok(a.debts===null||a.debts>=0);assert.ok(a.url.startsWith('https://'));if(a.secondary)assert.ok(a.note);}
for(const e of evidence){assert.equal(e.amount,null);assert.ok(sources.some(s=>s.id===e.source));}
const simple=simpleFunding({...locationScenarios[0],rent:1000,outgoings:200,staff:2000,volunteerSupport:100,central:200,monthlyAds:500,fitout:4000,bond:3000,campaignAds:6000},18,20000,25);
assert.equal(simple.monthly,4000);assert.equal(simple.upfront,7000);assert.equal(simple.cashRequired,85000);assert.equal(simple.profit,5000);assert.equal(simple.gap,0);assert.equal(simple.salesRequired,85000/18/.25);
assert.equal(simpleFunding(locationScenarios[0],18,20000,0).salesRequired,null);
assert.throws(()=>simpleFunding(locationScenarios[0],18,100,-1));
assert.throws(()=>simpleFunding(locationScenarios[0],0,100,25));
assert.deepEqual(volunteerEffort(8,3,78),{weekly:24,total:1872});
assert.equal(volunteerEffort(18953,3,6).total,341154);
assert.throws(()=>volunteerEffort(8,169,6));
assert.equal(recipientGroup('Independent: Monique Ryan'),'Independents (selected)');assert.equal(recipientGroup('Trumpet of Patriots'),'Trumpet of Patriots');
for(const f of fundingFlows)assert.ok(sources.some(s=>s.id===f.source));
for(const s of locationScenarios){assert.ok(!/Minjerribah/.test(s.name));assert.ok(Number.isFinite(simpleFunding(s,18,20000,25).cashRequired));}
const donated=locationScenarios.find(s=>s.id==='donated-room');
assert.equal(simpleFunding(donated,18,0,25).cashRequired,6900);
const volunteerStaff=staffBudget(staffingOptions.find(t=>t.id==='retirees'),18,wageBenchmark);
assert.equal(volunteerStaff.total,0);
const intern=staffBudget(staffingOptions.find(t=>t.id==='university-paid'),18,wageBenchmark);
assert.equal(intern.weeks,12);assert.equal(intern.paidHours,96);assert.equal(intern.supervisorHours,24);
assert.ok(Math.abs(intern.total-33.05*10*12*1.17)<.001);
const placement=staffBudget(staffingOptions.find(t=>t.id==='course-placement'),18,wageBenchmark);
assert.equal(placement.learningHours,96);assert.equal(placement.paidHours,0);assert.equal(placement.supervisorHours,24);assert.ok(placement.total>0);
const school=staffBudget(staffingOptions.find(t=>t.id==='work-experience'),18,wageBenchmark);
assert.equal(school.learningHours,20);assert.equal(school.weeks,1);assert.equal(school.supervisorHours,3);
const fulltime=staffBudget(staffingOptions.find(t=>t.id==='single-paid'),12,wageBenchmark);
assert.ok(Math.abs(fulltime.total-1004.90*52*1.17)<.001);
assert.equal(staffBudget(staffingOptions.find(t=>t.id==='example'),18,wageBenchmark,7000).total,126000);
console.log('PASS: affordable pathways, paid/supervision/learning hours, finite placements, wage benchmarks, simple sales and source reconciliation.');
