export function monthsBetween(start, end) {
  const [sy, sm] = start.split('-').map(Number), [ey, em] = end.split('-').map(Number);
  const count = (ey - sy) * 12 + em - sm + 1;
  if (!Number.isInteger(count) || count < 1 || count > 120) throw new Error('Choose a planning period of 1 to 120 months.');
  return Array.from({length: count}, (_, i) => {
    const d = new Date(Date.UTC(sy, sm - 1 + i, 1));
    return d.toISOString().slice(0, 7);
  });
}
export function simpleFunding(scenario, months, sales, margin) {
  if (!Number.isInteger(months) || months < 1 || months > 120 || !Number.isFinite(sales) || sales < 0 || !Number.isFinite(margin) || margin < 0 || margin > 100) throw new Error('Choose valid months, sales and a margin from 0 to 100%.');
  const monthly = scenario.rent + scenario.outgoings + scenario.staff + scenario.volunteerSupport + scenario.central + scenario.monthlyAds;
  const upfront = scenario.fitout + scenario.bond + (scenario.purchase||0) + (scenario.signage||0) + (scenario.sharedKitCash||0);
  const campaign = scenario.campaignAds + scenario.busHire + scenario.busWrap;
  const cashRequired = monthly * months + upfront + campaign;
  const profit = sales * margin / 100;
  return {monthly, upfront, campaign, cashRequired, profit, gap:Math.max(0,cashRequired-profit*months), salesRequired:margin > 0 ? cashRequired / months / (margin/100) : null};
}
export function volunteerEffort(count,hoursPerWeek,weeks){
  if(!Number.isInteger(count)||count<0||!Number.isFinite(hoursPerWeek)||hoursPerWeek<0||hoursPerWeek>168||!Number.isFinite(weeks)||weeks<0||weeks>520)throw new Error('Use a whole volunteer count and valid hours and weeks.');
  return {weekly:count*hoursPerWeek,total:count*hoursPerWeek*weeks};
}
export function staffBudget(team,months,wage,exampleStaff=0){
  const weeks=team.weeks===undefined?months*52/12:Math.min(team.weeks,months*52/12);
  const multiplier=1+(wage.superPercent+wage.otherPercent)/100;
  const employeeWeekly=(team.paidHours||0)*(team.casual?wage.casual:(wage.weekly?wage.weekly/38:wage.base));
  const supervisorWeekly=(team.supervisorHours||0)*wage.casual;
  const total=team.useExample?exampleStaff*months:(employeeWeekly+supervisorWeekly)*multiplier*weeks;
  return {monthly:total/months,total,weeks,paidHours:(team.paidHours||0)*weeks,supervisorHours:(team.supervisorHours||0)*weeks,learningHours:(team.placementHours||0)*weeks};
}
export function businessContribution(stream) {
  if ('sales' in stream) {
    const operating = stream.sales * stream.margin / 100;
    return {gross:stream.sales,operating,retained:0,transfer:Math.max(0,operating)};
  }
  const gross = stream.units * stream.price;
  const operating = gross - stream.units * stream.unitCost - gross * stream.fee / 100 - stream.fixed;
  const available = Math.max(0, operating - stream.reserve);
  return {gross, operating, retained: Math.max(0, operating) - available * stream.share / 100, transfer: available * stream.share / 100};
}
export function forecast(p) {
  const months = monthsBetween(p.start, p.end);
  if (p.officeOpen < p.start || p.officeOpen > p.end) throw new Error('Office opening month must be within the planning period.');
  const streams = p.streams.map(businessContribution);
  const monthlyTransfer = streams.reduce((s, x) => s + x.transfer, 0);
  let cash = p.cash, minimum = cash, officeCost = 0;
  const rows = months.map(month => {
    const officesOpen = month >= p.officeOpen;
    const first = month === p.officeOpen;
    const officeOperating = officesOpen ? p.offices * (p.rent + p.outgoings + p.staff + p.volunteerSupport) : 0;
    const officeSetup = first ? p.offices * p.fitout : 0;
    const bond = first ? p.offices * p.bond : 0;
    const campaign = month === p.end ? p.campaignAds + p.busHire + p.busWrap : 0;
    const costs = officeOperating + officeSetup + p.central + p.monthlyAds + campaign;
    const income = monthlyTransfer + p.donations + p.membership + p.fundraising;
    const opening = cash;
    cash += income - costs - bond;
    minimum = Math.min(minimum, cash);
    officeCost += officeOperating + officeSetup;
    return {month, opening, income, costs, bond, closing: cash, officeOperating, officeSetup};
  });
  return {rows, streams, monthlyTransfer, minimum, extraCash: Math.max(0, -minimum), officeCost,
    officeMonths: months.filter(m => m >= p.officeOpen).length,
    bondLocked: p.offices * p.bond, totalCosts: rows.reduce((s,r)=>s+r.costs,0), closing: cash,
    volunteerHours: p.volunteers * p.hours * 52 / 12 * months.filter(m=>m >= p.officeOpen).length};
}

export function mobileScenario(s,days=4){
  if(![2,4,8].includes(days))throw new Error('Choose 2, 4 or 8 public days per month.');
  return {...s,days,rent:s.hireDaily*days,outgoings:s.vehicleFixed+s.travelDaily*days};
}

export function sharedEquipment(s,kit,teams=1){
 if(![1,2,3,4].includes(teams))throw new Error('Choose one to four collaborating teams.');
 // Only the pooled equipment is divided. Each local vehicle/office remains its own budget.
 const setup=s.mobile&&s.id!=='mobile-bus-buy'?0:s.fitout;
 return {...s,fitout:setup,sharedKitCash:kit.cash/teams,kitId:kit.id,kitPoolCash:kit.cash,kitTeams:teams};
}

export function combinePresence(lines,days=4){
 if(!lines.length)throw new Error('Choose at least one place or vehicle.');
 const result={name:[],mobile:false,volunteers:0,hours:0};
 const summed=['rent','outgoings','staff','fitout','bond','purchase','signage','busHire','busWrap'];
 for(const k of [...summed,'volunteerSupport','central','monthlyAds','campaignAds'])result[k]=0;
 for(const {s,quantity} of lines){
  if(!Number.isInteger(quantity)||quantity<1||quantity>20)throw new Error('Use quantities from 1 to 20.');
  const v=s.mobile?mobileScenario(s,days):s;
  result.name.push((quantity>1?quantity+' x ':'')+v.name);
  for(const k of summed)result[k]+=((k==='fitout'&&v.mobile&&v.id!=='mobile-bus-buy')?0:(v[k]||0))*quantity;
  for(const k of ['volunteerSupport','central','monthlyAds','campaignAds'])result[k]=Math.max(result[k],v[k]||0);
  result.volunteers=Math.max(result.volunteers,v.volunteers||0);result.hours=Math.max(result.hours,v.hours||0);
 }
 result.name=result.name.join(' + ');
 return result;
}
export function equipmentBudget(lines,teams=1){
 if(![1,2,3,4].includes(teams))throw new Error('Choose one to four collaborating teams.');
 let pool=0;
 for(const {item,quantity} of lines){
  if(!Number.isInteger(quantity)||quantity<1||quantity>20)throw new Error('Use quantities from 1 to 20.');
  pool+=item.cash*quantity;
 }
 return {pool,share:pool/teams,teams};
}

export function selectDonorFlows(rows,groups,period,limit=3){
 if(limit!=='all'&&(!Number.isInteger(limit)||limit<1))throw new Error('Choose a valid donor limit.');
 return groups.flatMap(group=>{const list=rows.filter(r=>r.group===group&&(period==='all'||r.period===period)).sort((a,b)=>b.amount-a.amount);return limit==='all'?list:list.slice(0,limit);});
}

export function combinedPeople(lines,months,wage,exampleStaff=0){
 const result={monthly:0,total:0,paidHours:0,supervisorHours:0,learningHours:0,volunteers:0,volunteerWeekly:0,volunteerTotal:0,paidPeople:0,learners:0};
 if(lines.some(l=>l.role.useExample)&&lines.some(l=>l.role.paidHours||l.role.supervisorHours))throw new Error('Choose the original staffing allowance or itemised paid roles.');
 for(const {role,quantity} of lines){
  if(!Number.isInteger(quantity)||quantity<1||quantity>1000||(role.useExample&&quantity!==1))throw new Error('Use whole people counts from 1 to 1,000.');
  const b=staffBudget(role,months,wage,exampleStaff);
  for(const key of ['monthly','total','paidHours','supervisorHours','learningHours'])result[key]+=b[key]*quantity;
  result.volunteers+=(role.volunteers||0)*quantity;result.volunteerWeekly+=(role.volunteers||0)*(role.hours||0)*quantity;
  if(role.paidHours)result.paidPeople+=quantity;if(role.placementHours)result.learners+=quantity;
 }
 result.volunteerTotal=result.volunteerWeekly*months*52/12;
 return result;
}
export function incomeBudget(lines){
 let sales=0,earned=0,direct=0;
 const contributions=lines.map(({item,amount,margin})=>{
  if(!Number.isFinite(amount)||amount<0||(!item.direct&&(!Number.isFinite(margin)||margin<0||margin>100)))throw new Error('Use income of zero or more and margins from 0 to 100%.');
  const available=item.direct?amount:amount*margin/100;
  if(item.direct)direct+=available;else{sales+=amount;earned+=available;}
  return {id:item.id,name:item.name,amount,margin:item.direct?null:margin,available};
 });
 return {sales,earned,direct,available:earned+direct,contributions};
}
