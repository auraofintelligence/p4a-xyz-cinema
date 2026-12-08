import {sources, elections, annuals, evidence, reviewed, recipientGroup, fundingFlows, independentCampaigns, locationScenarios, comparisonGroups, comparisonPayments, volunteerRecords, staffingOptions, wageBenchmark, rallyKits, mobileOptions, equipmentItems, donorGroups} from './data.mjs';
import {simpleFunding,volunteerEffort,staffBudget,mobileScenario,sharedEquipment,combinePresence,equipmentBudget,selectDonorFlows} from './model.mjs';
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
 const page=document.body.dataset.fundingPage,mobileOnly=page==='mobile.html',salesOnly=page==='sales.html';
 const available=locationScenarios;
 const inPage=s=>salesOnly||(mobileOnly?!!s.mobile:!s.mobile);
 const choiceRow=(item,prefix,price='')=>'<div class="choice-row"><label><input type="checkbox" id="'+prefix+'-'+item.id+'" value="'+item.id+'"> <span>'+esc(item.name)+(price?'<small>'+price+'</small>':'')+'</span></label><label class="choice-quantity" for="'+prefix+'-qty-'+item.id+'">Quantity<input id="'+prefix+'-qty-'+item.id+'" type="number" min="1" max="20" step="1" value="1" disabled></label></div>';
 const visible=available.filter(inPage);
 $('#presence-choices').innerHTML=(mobileOnly?visible.map(s=>choiceRow(s,'place')).join(''):[...new Set(visible.map(s=>s.tier||'Rented-space benchmarks'))].map(group=>'<details'+(group==='Start small'?' open':'')+'><summary>'+group+'</summary>'+visible.filter(s=>(s.tier||'Rented-space benchmarks')===group).map(s=>choiceRow(s,'place')).join('')+'</details>').join(''))+'<div hidden>'+available.filter(s=>!inPage(s)).map(s=>choiceRow(s,'place')).join('')+'</div>';
 $('#equipment-choices').innerHTML=equipmentItems.map(item=>choiceRow(item,'gear',item.cash?money(item.cash)+' each; allowance':'No new purchase')).join('');
 $('#staffing').innerHTML=staffingOptions.map(t=>'<option value="'+t.id+'">'+esc(t.name)+'</option>').join('');
 $('#staffing').value='volunteer-team';
 const selectLines=(prefix,items)=>items.filter(s=>$('#'+prefix+'-'+s.id).checked).map(s=>({id:s.id,quantity:Number($('#'+prefix+'-qty-'+s.id).value)}));
 const applyLines=(prefix,items,lines)=>{for(const item of items){const line=lines.find(l=>l.id===item.id),check=$('#'+prefix+'-'+item.id),qty=$('#'+prefix+'-qty-'+item.id);check.checked=!!line;qty.disabled=!line;if(line)qty.value=line.quantity;}};
 const parseLines=text=>(text||'').split(',').map(v=>{const [id,n]=v.split(':');return {id,quantity:Number(n||1)};}).filter(l=>Number.isInteger(l.quantity)&&l.quantity>=1&&l.quantity<=20);
 const encode=lines=>lines.map(l=>l.id+':'+l.quantity).join(',');
 const legacyKit=id=>id==='existing'?[{id:'owned',quantity:1}]:[{id:'speaker',quantity:2},...['audio','flags','stall'].map(id=>({id,quantity:1})),...(id==='led-small'?[{id:'screen-small',quantity:1}]:id==='led-large'?[{id:'screen-large',quantity:1}]:[])];
 applyLines('place',available,[{id:mobileOnly?'mobile-van-loan':'donated-room',quantity:1}]);
 applyLines('gear',equipmentItems,[{id:'owned',quantity:1}]);
 const key='p4a-simple-funding-v3';
 try{
  const saved=JSON.parse(localStorage.getItem(key)||'null');
  if(saved){
   if(Array.isArray(saved.places))applyLines('place',available,saved.places);
   if(saved.gear)applyLines('gear',equipmentItems,saved.gear);
   for(const id of ['staffing','months','mobile-days','kit-teams','sales','margin'])if(saved[id]!==undefined&&saved[id]!==''&&$('#'+id)&&(!$('#'+id).options||[...$('#'+id).options].some(o=>o.value===saved[id])))$('#'+id).value=saved[id];
  }else{
   const old=JSON.parse(localStorage.getItem('p4a-simple-funding-v2')||'null');
   if(old){if(available.some(s=>s.id===old.scenario))applyLines('place',available,[{id:old.scenario,quantity:1}]);applyLines('gear',equipmentItems,legacyKit(old['rally-kit']||'existing'));for(const id of ['staffing','months','mobile-days','kit-teams','sales','margin'])if(old[id]!==undefined&&old[id]!==''&&$('#'+id)&&(!$('#'+id).options||[...$('#'+id).options].some(o=>o.value===old[id])))$('#'+id).value=old[id];}
  }
 }catch{}
 const params=new URLSearchParams(location.search);
 if(params.has('places'))applyLines('place',available,parseLines(params.get('places')));
 else if(available.some(s=>s.id===params.get('scenario')))applyLines('place',available,[{id:params.get('scenario'),quantity:1}]);
 if(params.has('gear'))applyLines('gear',equipmentItems,parseLines(params.get('gear')));
 else if(rallyKits.some(k=>k.id===params.get('kit')))applyLines('gear',equipmentItems,legacyKit(params.get('kit')));
 for(const [param,id] of [['staffing','staffing'],['months','months'],['days','mobile-days'],['teams','kit-teams']])if($('#'+id)&&[...$('#'+id).options].some(o=>o.value===params.get(param)))$('#'+id).value=params.get(param);
 let current,volunteerRoster;
 let retainedInputs={};try{retainedInputs=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
 const values=()=>({...retainedInputs,...Object.fromEntries(['staffing','months','mobile-days','kit-teams','sales','margin'].filter(id=>$('#'+id)).map(id=>[id,$('#'+id).value])),places:selectLines('place',available),gear:selectLines('gear',equipmentItems)});
 function renderPlan(){
  try{
   for(const input of document.querySelectorAll('#presence-choices input[type=number],#equipment-choices input[type=number],#sales,#margin'))if(!input.disabled&&(input.value===''||!input.validity.valid))throw new Error('Check the quantities, sales and margin.');
   const inputs=values();try{localStorage.setItem(key,JSON.stringify(inputs));}catch{}
   const lines=inputs.places.map(l=>({s:available.find(s=>s.id===l.id),quantity:l.quantity})).filter(l=>inPage(l.s)),gear=inputs.gear.map(l=>({item:equipmentItems.find(i=>i.id===l.id),quantity:l.quantity})),days=Number($('#mobile-days').value),months=Number($('#months').value),teams=Number($('#kit-teams').value);
   const premise=lines.length?combinePresence(lines,days):salesOnly?{name:'Rally and event gear',rent:0,outgoings:0,staff:0,volunteerSupport:0,central:0,monthlyAds:0,fitout:0,bond:0,purchase:0,signage:0,campaignAds:0,busHire:0,busWrap:0}:combinePresence([],days),kit=salesOnly?equipmentBudget(gear,teams):{pool:0,share:0,teams},team=staffingOptions.find(t=>t.id===$('#staffing').value),staffing=staffBudget(lines.length?team:{},months,wageBenchmark,premise.staff);
   const s={...premise,staff:staffing.monthly,sharedKitCash:kit.share},r=simpleFunding(s,months,Number($('#sales')?.value||20000),Number($('#margin')?.value||25));
   current={s,team,staffing,months,r,inputs};say('plan-error','');
   $('#mobile-frequency').hidden=!lines.some(l=>l.s.mobile);
   say('scenario-description',s.name+'.'+(lines.some(l=>l.s.mobile)?' Each selected vehicle: '+days+' public days/month, 100 km/day.':''));
   say('kit-summary','Full equipment pool: '+money(kit.pool)+'. This team’s share: '+money(kit.share)+' across '+teams+' team'+(teams===1?'':'s')+'. Each checked line is added once at its selected quantity.');
   say('staffing-summary',team.note+(team.weeks?' This is a '+team.weeks+'-week arrangement; its cost is spread across the period.':'')+' One people arrangement covers the combined plan.');
   const editQuery=new URLSearchParams({places:encode(inputs.places),gear:encode(inputs.gear),staffing:team.id,months,days,teams});for(const [id,url] of [['edit-offices','offices.html'],['edit-mobile','mobile.html'],['edit-gear','gear.html']])if($('#'+id))$('#'+id).href=url+'?'+editQuery;
   say('sales-context',s.name+' + '+team.name+': '+money(r.cashRequired)+' over '+months+' months.');
   if($('#fund-this-office')){const query=new URLSearchParams({places:encode(inputs.places),gear:encode(inputs.gear),staffing:team.id,months,days,teams});$('#fund-this-office').href='sales.html?'+query;}
   put('office-stats',stat('Getting started',r.upfront,'Setup, equipment share and bonds')+stat('Average monthly budget',r.monthly,'One team; all selected places and vehicles')+stat('Cash for '+months+' months',r.cashRequired,'Setup, running costs and campaign allowance'));
   put('scenario-basis',lines.map(({s,quantity})=>'<p><strong>'+quantity+' x '+esc(s.name)+'</strong>: '+esc(s.basis)+(s.source?' '+sourceLink(s.source):'')+'.</p>').join('')+gear.map(({item,quantity})=>'<p>'+quantity+' x '+esc(item.name)+': '+esc(item.note)+'</p>').join(''));
   const costs=[['Rent and vehicle hire',s.rent,'Monthly, all selected units'],['Bills and vehicle running',s.outgoings,'Monthly, all selected units'],['People and supervision',s.staff,'One people arrangement'],['Volunteer support and outreach',s.volunteerSupport,'One shared allowance'],['Administration',s.central,'One shared allowance'],['Ongoing advertising',s.monthlyAds,'One shared allowance'],['Purchase, fit-out and signs',s.purchase+s.fitout+s.signage,'Once; all selected units'],['Shared equipment',kit.share,'Full pool '+money(kit.pool)+' divided by '+teams],['Bonds',s.bond,'Locked cash, if required'],['Campaign allowance',r.campaign,'One shared allowance']];
   put('scenario-costs',costs.map(([name,value,basis])=>'<tr><th scope="row">'+name+'</th><td class="num">'+money(value)+'</td><td>'+basis+'</td></tr>').join(''));
   say('staffing-cost-basis',team.paidHours||team.supervisorHours?'Pay example: '+money(staffing.total)+' across '+Math.round(staffing.weeks)+' weeks, including 12% super and a 5% employer-cost allowance. Adult July 2026 benchmarks; actual award and duties determine pay.':'Paid allowance: '+money(staffing.total)+'.');
   if(staffing.learningHours)say('staffing-cost-basis',$('#staffing-cost-basis')?.textContent+' Student learning: '+staffing.learningHours+' hours; supervision: '+staffing.supervisorHours+' paid hours.');
   if($('#office-volunteer-count')){
    const roster=encode(inputs.places)+'/'+team.id;
    if(volunteerRoster!==roster){$('#office-volunteer-count').value=team.volunteers===null?premise.volunteers:team.volunteers;$('#office-volunteer-hours').value=team.hours===null?premise.hours:team.hours;volunteerRoster=roster;}
    if($('#office-volunteer-count').value===''||$('#office-volunteer-hours').value===''||!$('#office-volunteer-count').validity.valid||!$('#office-volunteer-hours').validity.valid)throw new Error('Check volunteer numbers and weekly hours.');
    const v=volunteerEffort(Number($('#office-volunteer-count').value),Number($('#office-volunteer-hours').value),months*52/12);
    say('office-volunteers','Combined voluntary contribution: '+v.weekly+' hours/week, or about '+Math.round(v.total).toLocaleString('en-AU')+' hours over '+months+' months.');
   }
   const comparison=items=>items.map(p=>{const v=combinePresence([{s:p,quantity:1}],days),b=staffBudget(team,months,wageBenchmark,p.staff),t=simpleFunding({...v,staff:b.monthly,sharedKitCash:kit.share},months,0,25);return {p,t};});
   put('mobile-comparison',comparison(locationScenarios.filter(p=>p.mobile)).map(({p,t})=>'<tr><th scope="row">'+esc(p.name)+'</th><td class="num">'+money(t.upfront)+'</td><td class="num">'+money(t.cashRequired)+'</td></tr>').join(''));
   put('pathway-rows',comparison(locationScenarios.filter(p=>p.tier==='Start small')).map(({p,t})=>'<tr><th scope="row">'+esc(p.name)+'</th><td class="num">'+money(t.monthly)+'</td><td class="num">'+money(t.cashRequired)+'</td></tr>').join(''));
   put('profit-results','<p class="profit-line">That makes <strong>'+money(r.profit)+'</strong> profit per month.</p><p>Over '+months+' months, that leaves <strong>'+money(r.gap)+'</strong> of this plan still to fund.</p>');
   say('sales-target',r.salesRequired===null?'At a 0% margin, sales leave no profit to fund this plan.':'To fund this '+months+'-month plan, average sales would need to be about '+money(Math.ceil(r.salesRequired))+' per month at this margin. Setup cash is needed before later sales arrive.');
  }catch(e){current=null;say('plan-error',e.message==='Choose at least one place or vehicle.'?(mobileOnly?'Choose one or more vehicles.':'Choose one or more places.'):e.message);for(const id of ['office-stats','profit-results','sales-target','sales-context','scenario-costs','scenario-description','office-volunteers'])say(id,'');}
 }
 for(const container of ['presence-choices','equipment-choices'])$('#'+container).addEventListener('input',event=>{if(event.target.type==='checkbox'){$('#'+(container==='presence-choices'?'place':'gear')+'-qty-'+event.target.value).disabled=!event.target.checked;}renderPlan();});
 for(const id of ['staffing','months','mobile-days','kit-teams','sales','margin','office-volunteer-count','office-volunteer-hours'])$('#'+id)?.addEventListener('input',renderPlan);
 if($('#save-plan'))$('#save-plan').onclick=()=>{if(current)try{localStorage.setItem(key,JSON.stringify(values()));say('plan-status','Saved in this browser.');}catch{say('plan-status','Use Download to keep a copy.');}};
 if($('#export-plan'))$('#export-plan').onclick=()=>{if(current)download('p4a-combined-plan.json',{version:5,reviewed,...current});};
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
  const oldRoutes={'#benchmarks':'money.html','#annuals':'money.html','#assets':'money.html','#sources':'sources.html','#branch-offices':'offices.html','#offices':'offices.html','#business':'sales.html'};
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
 const key='p4a-simple-funding-v3';let plan={places:[],gear:[{id:'owned',quantity:1}]};
 try{plan=JSON.parse(localStorage.getItem(key)||'null')||plan;}catch{}
 const params=new URLSearchParams(location.search),parse=text=>(text||'').split(',').filter(Boolean).map(v=>{const [id,q]=v.split(':');return {id,quantity:Number(q||1)};});
 if(params.has('places'))plan.places=parse(params.get('places'));
 if(params.has('gear'))plan.gear=parse(params.get('gear'));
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
  const query=new URLSearchParams({places:(plan.places||[]).map(l=>l.id+':'+l.quantity).join(','),gear:plan.gear.map(l=>l.id+':'+l.quantity).join(','),teams,staffing:plan.staffing||'volunteer-team',months:plan.months||'18',days:plan['mobile-days']||'4'});$('#fund-event-gear').href='sales.html?'+query;
 }catch(e){say('event-error',e.message);say('event-stats','');}}
 $('#event-choices').addEventListener('input',event=>{if(event.target.type==='checkbox')$('#event-qty-'+event.target.value).disabled=!event.target.checked;renderGear();});$('#event-teams').addEventListener('input',renderGear);renderGear();
}
