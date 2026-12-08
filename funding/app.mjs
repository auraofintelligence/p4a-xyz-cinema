import {sources, elections, annuals, evidence, reviewed, recipientGroup, fundingFlows, independentCampaigns, locationScenarios, comparisonGroups, comparisonPayments, volunteerRecords, staffingOptions, wageBenchmark, rallyKits, mobileOptions, equipmentItems, donorGroups, peopleOptions, incomeOptions, incomeMixes} from './data.mjs';
import {simpleFunding,volunteerEffort,staffBudget,mobileScenario,sharedEquipment,combinePresence,equipmentBudget,selectDonorFlows,combinedPeople,incomeBudget} from './model.mjs';
const $ = selector => document.querySelector(selector);
const put = (id,value) => {const el=$('#'+id);if(el)el.innerHTML=value;};
const say = (id,value) => {const el=$('#'+id);if(el)el.textContent=value;};
const money = value => new Intl.NumberFormat('en-AU',{style:'currency',currency:'AUD',maximumFractionDigits:0}).format(value);
const periodLabel = value => {const m=String(value).match(/^(20\d{2})[-–](\d{2})(?:$| )/);return m?'1 July '+m[1]+' to 30 June '+m[1].slice(0,2)+m[2]:String(value).replace('election return','election donation report');};
const cashLabel = value => value===null?'Not sourced':money(value);
const exact = value => new Intl.NumberFormat('en-AU',{style:'currency',currency:'AUD',minimumFractionDigits:2}).format(value);
const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const source = id => sources.find(s=>s.id===id);
const sourceLink = id => '<a href="'+source(id).url+'">'+esc(source(id).title)+'</a>';
const option = value => '<option>'+esc(value)+'</option>';
const empty = (columns,text) => '<tr><td colspan="'+columns+'">'+text+'</td></tr>';
const stat = (label,value,note) => '<article class="funding-stat"><span>'+label+'</span><strong>'+money(value)+'</strong><span>'+note+'</span></article>';
function download(name,data){const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}

if($('#presence-choices')){
 const page=document.body.dataset.fundingPage,mobileOnly=page==='mobile-offices.html',salesOnly=page==='sales.html',available=locationScenarios;
 const inPage=s=>salesOnly||(mobileOnly?!!s.mobile:!s.mobile);
 const choiceRow=(item,prefix,small='')=>'<div class="choice-row"><label><input type="checkbox" id="'+prefix+'-'+item.id+'" value="'+item.id+'"> <span>'+esc(item.name)+(small?'<small>'+small+'</small>':'')+'</span></label><label class="choice-quantity" for="'+prefix+'-qty-'+item.id+'">'+(prefix==='staff'?'People':'Quantity')+'<input id="'+prefix+'-qty-'+item.id+'" type="number" min="1" max="'+(prefix==='staff'?(item.useExample?1:1000):20)+'" step="1" value="1" disabled></label></div>';
 const visible=available.filter(inPage);
 $('#presence-choices').innerHTML=(mobileOnly?visible.map(s=>choiceRow(s,'place')).join(''):[...new Set(visible.map(s=>s.tier||'Rented-space benchmarks'))].map(group=>'<details'+(group==='Start small'?' open':'')+'><summary>'+group+'</summary>'+visible.filter(s=>(s.tier||'Rented-space benchmarks')===group).map(s=>choiceRow(s,'place')).join('')+'</details>').join(''))+'<div hidden>'+available.filter(s=>!inPage(s)).map(s=>choiceRow(s,'place')).join('')+'</div>';
 $('#equipment-choices').innerHTML=equipmentItems.map(item=>choiceRow(item,'gear',item.cash?money(item.cash)+' each; allowance':'No new purchase')).join('');
 $('#staff-choices').innerHTML=peopleOptions.filter(r=>!r.advanced).map(r=>choiceRow(r,'staff')).join('')+'<details><summary>Students, placements and original staffing allowance</summary>'+peopleOptions.filter(r=>r.advanced).map(r=>choiceRow(r,'staff')).join('')+'</details>';
 say('people-benchmark','Pay benchmark: '+exact(wageBenchmark.base)+'/hour permanent or '+exact(wageBenchmark.casual)+'/hour casual, plus '+wageBenchmark.superPercent+'% super and a '+wageBenchmark.otherPercent+'% employer-cost allowance. Student programmes include their own supervision.');
 const selectLines=(prefix,items)=>items.filter(s=>$('#'+prefix+'-'+s.id).checked).map(s=>({id:s.id,quantity:Number($('#'+prefix+'-qty-'+s.id).value)}));
 const applyLines=(prefix,items,lines)=>{for(const item of items){const line=lines.find(l=>l.id===item.id),check=$('#'+prefix+'-'+item.id),qty=$('#'+prefix+'-qty-'+item.id);check.checked=!!line;qty.disabled=!line;if(line){qty.value=line.quantity;if(prefix==='staff'&&check.closest('details'))check.closest('details').open=true;}}};
 const parseLines=(text,max=20)=>(text||'').split(',').map(v=>{const [id,n]=v.split(':');return {id,quantity:Number(n||1)};}).filter(l=>Number.isInteger(l.quantity)&&l.quantity>=1&&l.quantity<=max);
 const encode=lines=>lines.map(l=>l.id+':'+l.quantity).join(',');
 const legacyPeople=id=>{const r=staffingOptions.find(t=>t.id===id)||staffingOptions.find(t=>t.id==='volunteer-team');return ['member','volunteer-team','retirees'].includes(r.id)?[{id:r.id,quantity:r.volunteers}]:[{id:r.id,quantity:1},...(r.volunteers?[{id:'volunteer-team',quantity:r.volunteers}]:[])];};
 const legacyKit=id=>id==='existing'?[{id:'owned',quantity:1}]:[{id:'speaker',quantity:2},...['audio','flags','stall'].map(id=>({id,quantity:1})),...(id==='led-small'?[{id:'screen-small',quantity:1}]:id==='led-large'?[{id:'screen-large',quantity:1}]:[])];
 const key='p4a-simple-funding-v4';let retained={};
 try{retained=JSON.parse(localStorage.getItem(key)||localStorage.getItem('p4a-simple-funding-v3')||localStorage.getItem('p4a-simple-funding-v2')||'{}')||{};}catch{}
 applyLines('place',available,Array.isArray(retained.places)?retained.places:[{id:available.some(p=>p.id===retained.scenario)?retained.scenario:mobileOnly?'mobile-van-loan':'donated-room',quantity:1}]);
 applyLines('gear',equipmentItems,retained.gear||legacyKit(retained['rally-kit']||'existing'));
 applyLines('staff',peopleOptions,retained.people||legacyPeople(retained.staffing||'volunteer-team'));
 for(const id of ['months','mobile-days','kit-teams'])if([...$('#'+id).options].some(o=>o.value===retained[id]))$('#'+id).value=retained[id];
 const params=new URLSearchParams(location.search);
 if(params.has('places'))applyLines('place',available,parseLines(params.get('places')));else if(available.some(s=>s.id===params.get('scenario')))applyLines('place',available,[{id:params.get('scenario'),quantity:1}]);
 if(params.has('gear'))applyLines('gear',equipmentItems,parseLines(params.get('gear')));else if(rallyKits.some(k=>k.id===params.get('kit')))applyLines('gear',equipmentItems,legacyKit(params.get('kit')));
 if(params.has('people'))applyLines('staff',peopleOptions,parseLines(params.get('people'),1000));else if(params.has('staffing'))applyLines('staff',peopleOptions,legacyPeople(params.get('staffing')));
 for(const [param,id] of [['months','months'],['days','mobile-days'],['teams','kit-teams']])if([...$('#'+id).options].some(o=>o.value===params.get(param)))$('#'+id).value=params.get(param);
 let incomeSelections=Array.isArray(retained.incomes)?retained.incomes:incomeMixes.local;
 function applyIncome(lines){
  for(const item of incomeOptions){const line=lines.find(l=>l.id===item.id),c=$('#income-'+item.id),amount=$('#income-amount-'+item.id),margin=$('#income-margin-'+item.id);c.checked=!!line;amount.disabled=!line;amount.value=line?.amount??item.amount;if(margin){margin.disabled=!line;margin.value=line?.margin??item.margin;}}
 }
 if(salesOnly){
  $('#income-choices').innerHTML=incomeOptions.map(item=>'<article class="income-row"><label><input type="checkbox" id="income-'+item.id+'" value="'+item.id+'"> '+esc(item.name)+'</label><div class="income-fields funding-controls"><label for="income-amount-'+item.id+'">'+(item.direct?'Monthly amount available':'Average monthly sales / takings')+' (A$)<input id="income-amount-'+item.id+'" type="number" min="0" max="1000000000" step="any" value="'+item.amount+'" disabled></label>'+(item.direct?'':'<label for="income-margin-'+item.id+'">Net margin (%)<input id="income-margin-'+item.id+'" type="number" min="0" max="100" step="any" value="'+item.margin+'" disabled></label>')+'<p class="mini-note">'+esc(item.note)+'</p></div></article>').join('');
  applyIncome(incomeSelections);
 }
 const values=()=>({...retained,...Object.fromEntries(['months','mobile-days','kit-teams'].map(id=>[id,$('#'+id).value])),places:selectLines('place',available),gear:selectLines('gear',equipmentItems),people:selectLines('staff',peopleOptions),incomes:salesOnly?incomeOptions.filter(i=>$('#income-'+i.id).checked).map(i=>({id:i.id,amount:Number($('#income-amount-'+i.id).value),...(i.direct?{}:{margin:Number($('#income-margin-'+i.id).value)})})):incomeSelections});
 const roleLines=inputs=>inputs.people.map(l=>({role:peopleOptions.find(r=>r.id===l.id),quantity:l.quantity}));
 function renderBenchmarks(inputs){
  const months=Number(inputs.months),days=Number(inputs['mobile-days']),people=roleLines(inputs);
  const comparison=items=>items.map(p=>{const v=combinePresence([{s:p,quantity:1}],days),b=combinedPeople(people,months,wageBenchmark,p.staff),t=simpleFunding({...v,staff:b.monthly},months,0,0);return {p,t};});
  put('mobile-comparison',comparison(locationScenarios.filter(p=>p.mobile)).map(({p,t})=>'<tr><th scope="row">'+esc(p.name)+'</th><td class="num">'+money(t.upfront)+'</td><td class="num">'+money(t.cashRequired)+'</td></tr>').join(''));
  put('pathway-rows',comparison(locationScenarios.filter(p=>p.tier==='Start small')).map(({p,t})=>'<tr><th scope="row">'+esc(p.name)+'</th><td class="num">'+money(t.monthly)+'</td><td class="num">'+money(t.cashRequired)+'</td></tr>').join(''));
  say('benchmark-context',months+' months with your selected people. Each row is a single alternative; event gear is separate.');
 }
 let current;
 function renderPlan(){try{
  for(const input of document.querySelectorAll('#presence-choices input[type=number],#equipment-choices input[type=number],#staff-choices input[type=number],#income-choices input[type=number]'))if(!input.disabled&&(input.value===''||!input.validity.valid))throw new Error('Check the selected quantities, income amounts and margins.');
  const inputs=values(),people=roleLines(inputs),months=Number(inputs.months),days=Number(inputs['mobile-days']),teams=Number(inputs['kit-teams']);
  renderBenchmarks(inputs);
  try{localStorage.setItem(key,JSON.stringify(inputs));}catch{}
  const allLines=inputs.places.map(l=>({s:available.find(s=>s.id===l.id),quantity:l.quantity})),lines=allLines.filter(l=>inPage(l.s));
  const premise=lines.length?combinePresence(lines,days):salesOnly?{name:'People and event gear',rent:0,outgoings:0,staff:0,volunteerSupport:0,central:0,monthlyAds:0,fitout:0,bond:0,purchase:0,signage:0,campaignAds:0,busHire:0,busWrap:0}:combinePresence([],days);
  const kit=salesOnly?equipmentBudget(inputs.gear.map(l=>({item:equipmentItems.find(i=>i.id===l.id),quantity:l.quantity})),teams):{pool:0,share:0};
  const staffing=combinedPeople(people,months,wageBenchmark,premise.staff),s={...premise,staff:staffing.monthly,sharedKitCash:kit.share};
  const income=incomeBudget(inputs.incomes.map(l=>({item:incomeOptions.find(i=>i.id===l.id),amount:l.amount,margin:l.margin}))),r=simpleFunding(s,months,0,0);
  r.profit=income.available;r.gap=Math.max(0,r.cashRequired-income.available*months);
  current={s,people,staffing,months,r,income,inputs};say('plan-error','');
  $('#mobile-frequency').hidden=!lines.some(l=>l.s.mobile);
  say('scenario-description',s.name+'.'+(lines.some(l=>l.s.mobile)?' Each selected vehicle: '+days+' public days/month, 100 km/day.':''));
  say('staffing-summary',people.map(l=>l.quantity+' x '+l.role.name).join('; ')||'No people added yet.');
  say('office-volunteers',staffing.volunteers+' volunteers: '+staffing.volunteerWeekly+' hours/week, about '+Math.round(staffing.volunteerTotal).toLocaleString('en-AU')+' hours over '+months+' months. '+(staffing.paidPeople?staffing.paidPeople+' paid role'+(staffing.paidPeople===1?'':'s')+'. ':'')+(staffing.learningHours?staffing.learningHours+' student learning hours.':''));
  say('staffing-cost-basis','Paid work and supervision: '+money(staffing.total)+' across this plan. '+Math.round(staffing.paidHours)+' employee hours and '+Math.round(staffing.supervisorHours)+' additional supervision hours. Student learning: '+staffing.learningHours+' hours. Pay uses the benchmark above; short programmes stop after their stated weeks.');
  const query=new URLSearchParams({places:encode(inputs.places),gear:encode(inputs.gear),people:encode(inputs.people),months,days,teams});
  for(const [id,url] of [['edit-offices','offices.html'],['edit-mobile','mobile-offices.html'],['edit-gear','event-gear.html'],['fund-this-office','sales.html']])if($('#'+id))$('#'+id).href=url+'?'+query;
  say('sales-context',s.name+': '+money(r.cashRequired)+' across '+months+' months, including your combined team and equipment share.');
  put('office-stats',stat('Getting started',r.upfront,'Setup and bonds; event gear is separate')+stat('Average monthly budget',r.monthly,'All selected people and local running costs')+stat('Cash for '+months+' months',r.cashRequired,'Setup, running costs and campaign allowance'));
  put('scenario-basis',lines.map(({s,quantity})=>'<p><strong>'+quantity+' x '+esc(s.name)+'</strong>: '+esc(s.basis)+(s.source?' '+sourceLink(s.source):'')+'.</p>').join('')+people.map(({role,quantity})=>'<p>'+quantity+' x '+esc(role.name)+': '+esc(role.note)+'</p>').join(''));
  const costs=[['Rent and vehicle hire',s.rent,'Monthly, selected units'],['Bills and vehicle running',s.outgoings,'Monthly, selected units'],['People and supervision',s.staff,'Combined paid roles and supervision'],['Volunteer support',s.volunteerSupport,'One shared allowance'],['Administration',s.central,'One shared allowance'],['Ongoing advertising',s.monthlyAds,'One shared allowance'],['Purchase, fit-out and signs',s.purchase+s.fitout+s.signage,'Once'],['Shared equipment',kit.share,'This team’s share'],['Bonds',s.bond,'Locked cash, if required'],['Campaign allowance',r.campaign,'Once']];
  put('scenario-costs',costs.map(([name,value,basis])=>'<tr><th scope="row">'+name+'</th><td class="num">'+money(value)+'</td><td>'+basis+'</td></tr>').join(''));
  put('profit-results','<p class="profit-line">Your mix leaves <strong>'+money(income.available)+'</strong> available each month.</p><p>Over '+months+' months, <strong>'+money(r.gap)+'</strong> of this plan remains to fund.</p>');
  say('sales-target','This plan needs an average '+money(r.cashRequired/months)+' per month. Setup cash is needed before later income arrives.');
  put('income-breakdown',income.contributions.map(c=>'<tr><th scope="row">'+esc(c.name)+'</th><td class="num">'+money(c.available)+'</td></tr>').join('')||empty(2,'Choose income sources above.'));
 }catch(e){current=null;say('plan-error',e.message==='Choose at least one place or vehicle.'?(mobileOnly?'Choose one or more vehicles.':'Choose one or more places.'):e.message);for(const id of ['office-stats','profit-results','sales-target','sales-context','scenario-costs','scenario-description','office-volunteers'])say(id,'');}}
 for(const [container,prefix] of [['presence-choices','place'],['equipment-choices','gear'],['staff-choices','staff']])$('#'+container).addEventListener('input',event=>{if(event.target.type==='checkbox')$('#'+prefix+'-qty-'+event.target.value).disabled=!event.target.checked;renderPlan();});
 for(const id of ['months','mobile-days','kit-teams'])$('#'+id).addEventListener('input',renderPlan);
 if(salesOnly){$('#income-choices').addEventListener('input',event=>{if(event.target.type==='checkbox'){const id=event.target.value;$('#income-amount-'+id).disabled=!event.target.checked;if($('#income-margin-'+id))$('#income-margin-'+id).disabled=!event.target.checked;}renderPlan();});for(const mix of ['local','products','events'])$('#mix-'+mix).onclick=()=>{applyIncome(incomeMixes[mix]);renderPlan();};}
 if($('#save-plan'))$('#save-plan').onclick=()=>{if(current){localStorage.setItem(key,JSON.stringify(values()));say('plan-status','Saved in this browser.');}};
 if($('#export-plan'))$('#export-plan').onclick=()=>{if(current)download('p4a-combined-plan.json',{version:6,reviewed,...current});};
 renderPlan();
}


if($('#annual-party')){
$('#annual-party').insertAdjacentHTML('beforeend',[...new Set(annuals.map(a=>a.party))].map(option).join(''));
$('#annual-year').insertAdjacentHTML('beforeend',[...new Set(annuals.map(a=>a.year))].sort().map(option).join(''));
function renderAnnuals(){
  const p=$('#annual-party').value,y=$('#annual-year').value;
  const rows=annuals.filter(a=>(p==='all'||a.party===p)&&(y==='all'||a.year===y)).sort((a,b)=>b.year.localeCompare(a.year));
  $('#annual-rows').innerHTML=rows.map(a=>'<tr><th scope="row">'+esc(periodLabel(a.year))+'<small>'+esc(a.entity)+'</small></th><td class="num">'+cashLabel(a.receipts)+'</td><td class="num">'+(a.note?.startsWith('Approximately')?'About ':'')+money(a.payments)+'</td><td><a href="'+a.url+'">'+(a.secondary?'Report based on AEC figures':'Original AEC report')+'</a>'+(a.note?'<small>'+esc(a.note)+'</small>':'')+'</td></tr>').join('')||empty(4,'No yearly report added for this selection.');
}
function selectAnnualYear(){const party=$('#annual-party').value,years=[...new Set(annuals.filter(a=>party==='all'||a.party===party).map(a=>a.year))].sort().reverse();$('#annual-year').innerHTML=years.map(option).join('')+'<option value="all">Show all years</option>';$('#annual-year').value=years[0];renderAnnuals();}
$('#annual-party').value='Labor';$('#annual-party').addEventListener('change',selectAnnualYear);$('#annual-year').addEventListener('change',renderAnnuals);selectAnnualYear();
}
function renderIndependent(){if($('#independent-rows'))$('#independent-rows').innerHTML=independentCampaigns.filter(c=>$('#independent-candidate').value==='all'||c.name===$('#independent-candidate').value).map(c=>'<tr><th scope="row">'+esc(c.name)+'<small>'+esc(c.electorate)+' · '+c.year+'</small></th><td class="num">'+money(c.expenditure)+'</td><td>'+sourceLink(c.source)+'</td></tr>').join('');}
if($('#independent-candidate')){$('#independent-candidate').innerHTML=independentCampaigns.map(c=>option(c.name)).join('')+'<option value="all">Show all listed candidates</option>';$('#independent-candidate').value='Monique Ryan';$('#independent-candidate').addEventListener('change',renderIndependent);renderIndependent();}
if($('#flow-choices')){
 $('#flow-choices').innerHTML=donorGroups.map((group,i)=>'<label for="donor-group-'+i+'"><input type="checkbox" id="donor-group-'+i+'" value="'+esc(group)+'"'+(['Labor','Liberal'].includes(group)?' checked':'')+'>'+esc(group)+'</label>').join('');
 const checks=[...$('#flow-choices').querySelectorAll('input')];
 const periods=[...new Set(fundingFlows.map(f=>f.period))].sort().reverse();
 $('#flow-period').innerHTML=periods.map(p=>'<option value="'+esc(p)+'">'+esc(periodLabel(p))+(p.includes('annual donor')?' (campaign-group gifts)':'')+'</option>').join('')+'<option value="all">Show all periods</option>';
 $('#flow-period').value='2024-25';
 function renderFlows(){
  const groups=checks.filter(c=>c.checked).map(c=>c.value),period=$('#flow-period').value,limit=$('#flow-limit').value==='all'?'all':Number($('#flow-limit').value),rows=selectDonorFlows(fundingFlows,groups,period,limit);
  $('#flow-rows').innerHTML=rows.map(f=>'<tr><th scope="row">'+esc(f.from)+' → '+esc(f.to)+'<small>'+esc(f.group)+'</small></th><td>'+esc(periodLabel(f.period))+'<small>'+esc(f.metric.startsWith('Donations received')?'Gift received by this organisation':f.metric.includes('annual category')?'Gifts paid to other campaign organisations':'Gift reported by the donor')+'</small></td><td class="num">'+money(f.amount)+'</td><td>'+sourceLink(f.source)+'<small>'+esc(f.note)+'</small></td></tr>').join('')||empty(4,groups.length?'No gifts added for these organisations in this period.':'Choose organisations to see their donors.');
  const missing=groups.filter(g=>!rows.some(r=>r.group===g));
  say('flow-coverage',rows.length+' selected gift records.'+(missing.length?' No records in this period for: '+missing.join(', ')+'.':'')+' Selected published examples; the exact recipient branch is shown.');
 }
 function choose(groups){for(const c of checks)c.checked=groups.includes(c.value);renderFlows();}
 for(const c of checks)c.addEventListener('change',renderFlows);
 for(const id of ['flow-period','flow-limit'])$('#'+id).addEventListener('change',renderFlows);
 $('#flow-majors').onclick=()=>choose(['Labor','Liberal','Nationals']);
 $('#flow-palmer-climate').onclick=()=>choose(['Palmer-backed parties','Climate 200 & independents']);
 $('#flow-clear').onclick=()=>choose([]);
 renderFlows();
}
if($('#election-party')){
$('#election-party').insertAdjacentHTML('beforeend',[...new Set(elections.flatMap(e=>e.recipients.map(([name])=>recipientGroup(name))))].map(option).join(''));
function renderElections(){const e=elections.find(e=>e.year===Number($('#election-year').value)),party=$('#election-party').value;$('#election-rows').innerHTML=e.recipients.filter(([name])=>party==='all'||recipientGroup(name)===party).map(([name,amount])=>'<tr><th scope="row">'+esc(name)+'</th><td class="num">'+exact(amount)+'</td><td>'+sourceLink(e.source)+'</td></tr>').join('')||empty(3,'No recipient in this year’s selected sample.');}
$('#election-party').value='Labor';
for(const id of ['election-year','election-party'])$('#'+id).addEventListener('change',renderElections);renderElections();
}
if($('#source-list'))$('#source-list').innerHTML=sources.map(s=>'<details class="funding-source"><summary>'+esc(s.title)+'</summary><p>'+esc(s.note)+'</p><p>'+(s.date?'Source edition: '+esc(s.date)+' · ':'')+'Reviewed '+reviewed+'</p><a href="'+s.url+'">Open source</a></details>').join('');
if($('#download-evidence'))$('#download-evidence').onclick=()=>download('p4a-funding-research.json',{reviewed,sources,elections,annuals,fundingFlows,independentCampaigns,evidence,plannedMobileOptions:mobileOptions,plannedSharedEquipment:rallyKits});


if($('#compare-choices')){
  const selected=new Set(['Palmer-backed parties','Climate 200']);
  $('#compare-choices').innerHTML=comparisonGroups.map((group,i)=>'<label for="group-'+i+'"><input type="checkbox" id="group-'+i+'" value="'+esc(group)+'"'+(selected.has(group)?' checked':'')+'>'+esc(group)+'</label>').join('');
  const checks=[...$('#compare-choices').querySelectorAll('input')];
  function renderComparison(){
    const year=Number($('#compare-year').value),groups=checks.filter(c=>c.checked).map(c=>c.value);
    const rows=comparisonPayments.filter(r=>r.year===year&&groups.includes(r.group));
    const largest=Math.max(1,...rows.map(r=>r.amount));
    say('compare-period',periodLabel((year-1)+'-'+String(year).slice(-2))+'. Covers the whole financial year, including ordinary running costs.');
    $('#comparison-rows').innerHTML=rows.map(r=>'<tr><th scope="row">'+esc(r.group)+'<small>'+esc(r.entity)+' · '+(year-1)+'–'+String(year).slice(-2)+'</small></th><td class="num comparison-amount">'+(r.rounded?'About ':'')+money(r.amount)+'<span class="comparison-bar" style="width:'+(r.amount/largest*100)+'%" aria-hidden="true"></span></td><td>'+sourceLink(r.source)+'</td></tr>').join('')||empty(3,groups.length?'No figure in this year’s selected records.':'Choose organisations to compare.');
    const absent=groups.filter(g=>!rows.some(r=>r.group===g));
    $('#comparison-coverage').textContent=absent.length?'No figure added for this year: '+absent.join(', ')+'. An absent figure does not mean zero.':rows.length+' listed organisation'+(rows.length===1?'':'s')+'. The smaller text names the party branches or organisation covered.';
  }
  function choose(groups){for(const c of checks)c.checked=groups.includes(c.value);renderComparison();}
  for(const c of checks)c.addEventListener('change',renderComparison);
  $('#compare-year').addEventListener('change',renderComparison);
  $('#compare-majors').onclick=()=>choose(['Labor','Coalition']);
  $('#compare-palmer-climate').onclick=()=>choose(['Palmer-backed parties','Climate 200']);
  $('#compare-clear').onclick=()=>choose([]);
  renderComparison();
}
const currentFile=(location.pathname.split('/').pop()||'index').replace(/\.html$/,'');
document.querySelectorAll('.funding-nav a').forEach(a=>{if(a.getAttribute('href').replace(/\.html$/,'')===currentFile)a.setAttribute('aria-current','page');});
if(currentFile==='index'){
  const oldRoutes={'#benchmarks':'political-money.html','#annuals':'political-money.html','#assets':'political-money.html','#sources':'sources.html','#branch-offices':'offices.html','#offices':'offices.html','#business':'sales.html'};
  if(oldRoutes[location.hash])location.replace(oldRoutes[location.hash]);
}


if($('#people-choices')){
  $('#people-choices').innerHTML=comparisonGroups.map((group,i)=>'<label for="people-group-'+i+'"><input id="people-group-'+i+'" type="checkbox" value="'+esc(group)+'"'+(['Palmer-backed parties','Climate 200'].includes(group)?' checked':'')+'>'+esc(group)+'</label>').join('');
  const peopleChecks=[...$('#people-choices').querySelectorAll('input')];
  function renderPeople(){
    const year=Number($('#people-year').value),hours=Number($('#people-hours').value),weeks=Number($('#people-weeks').value),groups=peopleChecks.filter(c=>c.checked).map(c=>c.value);
    const valid=$('#people-hours').value!==''&&$('#people-weeks').value!==''&&$('#people-hours').validity.valid&&$('#people-weeks').validity.valid;
    $('#people-error').textContent=valid?'':'Enter weekly hours from 0 to 168 and weeks from 0 to 520.';
    $('#people-rows').innerHTML=groups.map(group=>{
      const record=volunteerRecords.find(r=>r.year===year&&r.group===group);
      return '<tr><th scope="row">'+esc(group)+(record?'<small>'+esc(record.scope)+' · '+year+'</small>':'')+'</th><td class="num">'+(record?record.count.toLocaleString('en-AU'):'Not established')+'</td><td class="num">'+(record&&valid?Math.round(volunteerEffort(record.count,hours,weeks).total).toLocaleString('en-AU'):' - ')+'</td><td>'+(record?sourceLink(record.source)+'<small>Self-reported headcount; hours are a worked estimate.</small>':'No sourced headcount in this release.')+'</td></tr>';
    }).join('')||empty(4,'Choose organisations to compare.');
  }
  for(const c of peopleChecks)c.addEventListener('change',renderPeople);
  for(const id of ['people-year','people-hours','people-weeks'])$('#'+id).addEventListener('input',renderPeople);
  renderPeople();
}


if($('#gear-page')){
 const key='p4a-simple-funding-v4';let plan={places:[],gear:[{id:'owned',quantity:1}]};
 try{plan=JSON.parse(localStorage.getItem(key)||localStorage.getItem('p4a-simple-funding-v3')||'null')||plan;}catch{}
 const params=new URLSearchParams(location.search),parse=text=>(text||'').split(',').filter(Boolean).map(v=>{const [id,q]=v.split(':');return {id,quantity:Number(q||1)};});
 if(params.has('places'))plan.places=parse(params.get('places'));
 if(params.has('gear'))plan.gear=parse(params.get('gear'));if(params.has('people'))plan.people=parse(params.get('people'));
 for(const [param,id] of [['staffing','staffing'],['months','months'],['days','mobile-days'],['teams','kit-teams']])if(params.has(param))plan[id]=params.get(param);
 $('#event-choices').innerHTML=equipmentItems.map(item=>{const line=plan.gear?.find(l=>l.id===item.id);return '<div class="choice-row"><label><input type="checkbox" id="event-'+item.id+'" value="'+item.id+'"'+(line?' checked':'')+'> <span>'+esc(item.name)+'<small>'+(item.cash?money(item.cash)+' each; allowance':'No new purchase')+'</small></span></label><label class="choice-quantity" for="event-qty-'+item.id+'">Quantity<input id="event-qty-'+item.id+'" type="number" min="1" max="20" step="1" value="'+(line?.quantity||1)+'"'+(line?'':' disabled')+'></label></div>';}).join('');
 if(['1','2','3','4'].includes(plan['kit-teams']))$('#event-teams').value=plan['kit-teams'];
 function renderGear(){try{
  const lines=equipmentItems.filter(i=>$('#event-'+i.id).checked).map(item=>({item,quantity:Number($('#event-qty-'+item.id).value)}));
  const teams=Number($('#event-teams').value),b=equipmentBudget(lines,teams);
  plan={...plan,gear:lines.map(l=>({id:l.item.id,quantity:l.quantity})),'kit-teams':String(teams)};
  try{localStorage.setItem(key,JSON.stringify(plan));}catch{}
  put('event-stats',stat('Full equipment pool',b.pool,'Purchase counted once')+stat('This team’s share',b.share,teams+' collaborating team'+(teams===1?'':'s')));
  say('event-error','');put('event-basis',lines.map(({item,quantity})=>'<p>'+quantity+' x '+esc(item.name)+': '+esc(item.note)+'</p>').join(''));
  const query=new URLSearchParams({places:(plan.places||[]).map(l=>l.id+':'+l.quantity).join(','),gear:plan.gear.map(l=>l.id+':'+l.quantity).join(','),teams,...(Array.isArray(plan.people)?{people:plan.people.map(l=>l.id+':'+l.quantity).join(',')}:{staffing:plan.staffing||'volunteer-team'}),months:plan.months||'18',days:plan['mobile-days']||'4'});$('#fund-event-gear').href='sales.html?'+query;
 }catch(e){say('event-error',e.message);say('event-stats','');}}
 $('#event-choices').addEventListener('input',event=>{if(event.target.type==='checkbox')$('#event-qty-'+event.target.value).disabled=!event.target.checked;renderGear();});$('#event-teams').addEventListener('input',renderGear);renderGear();
}
