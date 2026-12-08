import {sources, elections, annuals, evidence, reviewed, recipientGroup, fundingFlows, independentCampaigns, locationScenarios, comparisonGroups, comparisonPayments, volunteerRecords, staffingOptions, wageBenchmark, rallyKits, mobileOptions} from './data.mjs';
import {simpleFunding,volunteerEffort,staffBudget,mobileScenario,sharedEquipment} from './model.mjs';
const $ = selector => document.querySelector(selector);
const put = (id,value) => {const el=$('#'+id);if(el)el.innerHTML=value;};
const say = (id,value) => {const el=$('#'+id);if(el)el.textContent=value;};
const money = value => new Intl.NumberFormat('en-AU',{style:'currency',currency:'AUD',maximumFractionDigits:0}).format(value);
const exact = value => new Intl.NumberFormat('en-AU',{style:'currency',currency:'AUD',minimumFractionDigits:2}).format(value);
const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const source = id => sources.find(s=>s.id===id);
const sourceLink = id => '<a href="'+source(id).url+'">'+esc(source(id).title)+'</a>';
const option = value => '<option>'+esc(value)+'</option>';
const empty = (columns,text) => '<tr><td colspan="'+columns+'">'+text+'</td></tr>';
const stat = (label,value,note) => '<article class="funding-stat"><span>'+label+'</span><strong>'+money(value)+'</strong><span>'+note+'</span></article>';
function download(name,data){const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}

if($('#scenario')){
  const renderLocations=group=>locationScenarios.filter(s=>(s.tier||'Rented-space benchmarks')===group).map(s=>'<option value="'+s.id+'">'+esc(s.name)+'</option>').join('');
  $('#scenario').innerHTML='<optgroup label="Mobile offices">'+renderLocations('Mobile offices')+'</optgroup>'+($('#mobile-comparison')?'':'<optgroup label="Start small">'+renderLocations('Start small')+'</optgroup><optgroup label="Rented-space benchmarks">'+renderLocations('Rented-space benchmarks')+'</optgroup>');
  $('#scenario').value=$('#mobile-comparison')?'mobile-van-loan':'donated-room';
  $('#staffing').innerHTML=staffingOptions.map(t=>'<option value="'+t.id+'">'+esc(t.name)+'</option>').join('');
  $('#staffing').value='volunteer-team';
  $('#rally-kit').innerHTML=rallyKits.map(k=>'<option value="'+k.id+'">'+esc(k.name)+'</option>').join('');
  let current,volunteerScenario;
  function renderPlan(){
    try{
      for(const id of ['sales','margin'])if($('#'+id)&&($('#'+id).value===''||!$('#'+id).validity.valid))throw new Error('Enter sales of zero or more, and a margin between 0 and 100%.');
      let premise=locationScenarios.find(s=>s.id===$('#scenario').value);
      const mobileDays=Number($('#mobile-days')?.value||4);
      if(premise.mobile)premise=mobileScenario(premise,mobileDays);
      if($('#mobile-frequency'))$('#mobile-frequency').hidden=!premise.mobile;
      const kit=rallyKits.find(k=>k.id===$('#rally-kit').value),teams=Number($('#kit-teams').value);
      premise=sharedEquipment(premise,kit,teams);
      say('kit-summary',kit.note+' Full pool: '+money(kit.cash)+'. This team’s '+(teams===1?'whole budget':'1/'+teams+' share')+': '+money(kit.cash/teams)+'. Vehicle and office costs stay separate.');
      const team=staffingOptions.find(t=>t.id===$('#staffing').value),months=Number($('#months').value);
      const staffing=staffBudget(team,months,wageBenchmark,premise.staff);
      const s={...premise,staff:staffing.monthly},r=simpleFunding(s,months,Number($('#sales')?.value||20000),Number($('#margin')?.value||25));
      current={s,team,staffing,months,r};say('plan-error','');
      say('sales-context',s.name+' + '+team.name+': '+money(r.cashRequired)+' over '+months+' months.');
      if($('#fund-this-office'))$('#fund-this-office').href='sales.html?scenario='+s.id+'&staffing='+team.id+'&months='+months+(s.mobile?'&days='+s.days:'')+'&kit='+kit.id+'&teams='+teams;
      say('scenario-description',s.place+'. '+s.area+'.'+(s.mobile?' '+s.days+' public days a month; 100 km per day assumed.':''));
      say('staffing-summary',team.note+(team.weeks?' This is a '+team.weeks+'-week arrangement; the budget spreads its cost across the selected period.':''));
      put('scenario-basis',esc(s.basis)+'. '+(s.source?sourceLink(s.source):'Cash amounts are worked allowances.'));
      put('office-stats',stat('Getting started',r.upfront,'Setup, shared equipment and any bond')+stat('Average monthly budget',r.monthly,'Includes the people arrangement you chose')+stat('Cash for '+months+' months',r.cashRequired,'Setup, running costs and a campaign allowance'));
      if($('#office-volunteer-count')){
        const roster=s.id+'/'+team.id;
        if(volunteerScenario!==roster){$('#office-volunteer-count').value=team.volunteers===null?premise.volunteers:team.volunteers;$('#office-volunteer-hours').value=team.hours===null?premise.hours:team.hours;volunteerScenario=roster;}
        if(!$('#office-volunteer-count').validity.valid||!$('#office-volunteer-hours').validity.valid||$('#office-volunteer-count').value===''||$('#office-volunteer-hours').value==='')throw new Error('Check volunteer numbers and weekly hours.');
        const count=Number($('#office-volunteer-count').value),hours=Number($('#office-volunteer-hours').value),v=volunteerEffort(count,hours,months*52/12);
        say('office-volunteers','Voluntary contribution: '+count+' '+(count===1?'person':'people')+' × '+hours+' hours each week = '+v.weekly+' hours a week, or about '+Math.round(v.total).toLocaleString('en-AU')+' hours over '+months+' months.');
      }
      const costs=[...(s.mobile?[['Vehicle purchase',s.purchase,'Once; worked allowance'],['Signs / graphics',s.signage,'Once; worked allowance'],['Vehicle hire',s.rent,s.days+' days/month × '+money(s.hireDaily)+'; '+(s.source?'supplier price anchor':'worked allowance')],['Vehicle running and standing costs',s.outgoings,money(s.vehicleFixed)+'/month fixed + '+money(s.travelDaily)+'/public day; fuel, upkeep, insurance and parking allowances']]:[['Room hire / rent',s.rent,'Monthly; '+(s.source?'advertised rent snapshot':s.rent===0?'donated use assumed':'worked allowance')],['Bills, insurance and IT',s.outgoings,'Monthly allowance']]),['People and supervision',s.staff,team.useExample?'Original monthly allowance':'Average monthly cost of the chosen arrangement'],['Volunteer support and outreach',s.volunteerSupport,'Monthly allowance'],['Administration',s.central,'Monthly allowance'],['Ongoing advertising',s.monthlyAds,'Monthly allowance'],['Vehicle / premises setup',s.fitout,'Once; allowance; separate from the pooled kit'],['Shared rally equipment',s.sharedKitCash,kit.name+'; full pool '+money(kit.cash)+' divided by '+teams],['Bond',s.bond,'Locked cash, if required'],['Additional campaign budget',r.campaign,'Once; allowance']];
      put('scenario-costs',costs.map(([name,value,basis])=>'<tr><th scope="row">'+name+'</th><td class="num">'+money(value)+'</td><td>'+esc(basis)+'</td></tr>').join(''));
      const wageText=team.useExample?'The rented example’s staffing allowance is retained.':team.paidHours||team.supervisorHours?'Pay example: '+money(staffing.total)+' across '+Math.round(staffing.weeks)+' weeks. It includes 12% super and a 5% employer-cost allowance. Adult national benchmarks from July 2026 are used; the actual award and duties determine pay.':'No paid employee is included in this arrangement.';
      say('staffing-cost-basis',wageText+(staffing.learningHours?' Student learning time: '+staffing.learningHours+' hours, kept separate from voluntary and paid hours.':''));
      if($('#pathway-rows'))$('#pathway-rows').innerHTML=locationScenarios.filter(p=>p.tier==='Start small').map(p=>{const b=staffBudget(team,months,wageBenchmark,p.staff),r=simpleFunding(sharedEquipment({...p,staff:b.monthly},kit,teams),months,0,25);return '<tr><th scope="row">'+esc(p.name)+'</th><td class="num">'+money(r.monthly)+'</td><td class="num">'+money(r.cashRequired)+'</td></tr>';}).join('');
      if($('#mobile-comparison'))put('mobile-comparison',locationScenarios.filter(p=>p.mobile).map(p=>{const v=mobileScenario(p,mobileDays),b=staffBudget(team,months,wageBenchmark,p.staff),t=simpleFunding(sharedEquipment({...v,staff:b.monthly},kit,teams),months,0,25);return '<tr><th scope="row">'+esc(p.name)+'</th><td class="num">'+money(t.upfront)+'</td><td class="num">'+money(t.cashRequired)+'</td></tr>';}).join(''));
      put('profit-results','<p class="profit-line">That makes <strong>'+money(r.profit)+'</strong> profit per month.</p><p>Over '+months+' months, that leaves <strong>'+money(r.gap)+'</strong> of this example still to fund.</p>');
      say('sales-target',r.salesRequired===null?'At a 0% margin, sales leave no profit to fund this example.':'To fund the whole '+months+'-month example at this margin, average sales would need to be about '+money(Math.ceil(r.salesRequired))+' per month. Setup cash is needed before later sales arrive.');
    }catch(e){current=null;say('plan-error',e.message);say('profit-results','');say('sales-target','');}
  }
  for(const id of ['scenario','staffing','months','mobile-days','rally-kit','kit-teams','sales','margin','office-volunteer-count','office-volunteer-hours'])$('#'+id)?.addEventListener('input',renderPlan);
  const values=()=>Object.fromEntries(['scenario','staffing','months','mobile-days','rally-kit','kit-teams','sales','margin'].map(id=>[id,$('#'+id)?.value||'']));
  const key='p4a-simple-funding-v2';
  if($('#save-plan'))$('#save-plan').onclick=()=>{if(!current)return;try{localStorage.setItem(key,JSON.stringify(values()));say('plan-status','Saved in this browser.');}catch{say('plan-status','Use Download to keep a copy.');}};
  if($('#export-plan'))$('#export-plan').onclick=()=>{if(current)download('p4a-presence-example.json',{version:4,reviewed,inputs:values(),premises:current.s,people:current.team,peopleBudget:current.staffing,results:current.r});};
  try{const saved=JSON.parse(localStorage.getItem(key)||'null');if(saved&&locationScenarios.some(s=>s.id===saved.scenario)&&staffingOptions.some(t=>t.id===saved.staffing)&&['12','18','24'].includes(saved.months))for(const id of ['scenario','staffing','months','mobile-days','rally-kit','kit-teams','sales','margin'])if(typeof saved[id]==='string'&&$('#'+id)&&(!['scenario','mobile-days','rally-kit','kit-teams'].includes(id)||[...$('#'+id).options].some(o=>o.value===saved[id])))$('#'+id).value=saved[id];}catch{}
  const params=new URLSearchParams(location.search);if([...$('#scenario').options].some(o=>o.value===params.get('scenario')))$('#scenario').value=params.get('scenario');if(staffingOptions.some(t=>t.id===params.get('staffing')))$('#staffing').value=params.get('staffing');if(['12','18','24'].includes(params.get('months')))$('#months').value=params.get('months');if($('#mobile-days')&&['2','4','8'].includes(params.get('days')))$('#mobile-days').value=params.get('days');
  if(rallyKits.some(k=>k.id===params.get('kit')))$('#rally-kit').value=params.get('kit');if(['1','2','3','4'].includes(params.get('teams')))$('#kit-teams').value=params.get('teams');
  renderPlan();
}


if($('#annual-party')){
$('#annual-party').insertAdjacentHTML('beforeend',[...new Set(annuals.map(a=>a.party))].map(option).join(''));
$('#annual-year').insertAdjacentHTML('beforeend',[...new Set(annuals.map(a=>a.year))].sort().map(option).join(''));
function renderAnnuals(){
  const p=$('#annual-party').value,y=$('#annual-year').value;
  const rows=annuals.filter(a=>(p==='all'||a.party===p)&&(y==='all'||a.year===y)).sort((a,b)=>b.year.localeCompare(a.year));
  $('#annual-rows').innerHTML=rows.map(a=>'<tr><th scope="row">'+esc(a.year)+'<small>'+esc(a.entity)+'</small></th><td class="num">'+(a.note?.startsWith('Approximately')?'About ':'')+money(a.payments)+'</td><td><a href="'+a.url+'">'+(a.secondary?'Secondary report':'AEC record')+'</a>'+(a.note?'<small>'+esc(a.note)+'</small>':'')+'</td></tr>').join('')||empty(3,'No sampled return for this selection.');
}
for(const id of ['annual-party','annual-year'])$('#'+id).addEventListener('change',renderAnnuals);renderAnnuals();
}
if($('#independent-rows'))$('#independent-rows').innerHTML=independentCampaigns.map(c=>'<tr><th scope="row">'+esc(c.name)+'<small>'+esc(c.electorate)+' · '+c.year+'</small></th><td class="num">'+money(c.expenditure)+'</td><td>'+sourceLink(c.source)+'</td></tr>').join('');
function renderFlows(){const group=$('#flow-group').value;$('#flow-rows').innerHTML=fundingFlows.filter(f=>group==='all'||f.group===group).map(f=>'<tr><th scope="row">'+esc(f.from)+' → '+esc(f.to)+'</th><td>'+esc(f.period)+'<small>'+esc(f.metric)+'</small></td><td class="num">'+money(f.amount)+'</td><td>'+sourceLink(f.source)+'<small>'+esc(f.note)+'</small></td></tr>').join('');}
if($('#flow-group')){$('#flow-group').addEventListener('change',renderFlows);renderFlows();}
if($('#election-party')){
$('#election-party').insertAdjacentHTML('beforeend',[...new Set(elections.flatMap(e=>e.recipients.map(([name])=>recipientGroup(name))))].map(option).join(''));
function renderElections(){const e=elections.find(e=>e.year===Number($('#election-year').value)),party=$('#election-party').value;$('#election-rows').innerHTML=e.recipients.filter(([name])=>party==='all'||recipientGroup(name)===party).map(([name,amount])=>'<tr><th scope="row">'+esc(name)+'</th><td class="num">'+exact(amount)+'</td><td>'+sourceLink(e.source)+'</td></tr>').join('')||empty(3,'No recipient in this year’s selected sample.');}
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
    $('#comparison-rows').innerHTML=rows.map(r=>'<tr><th scope="row">'+esc(r.group)+'<small>'+esc(r.entity)+' · '+(year-1)+'–'+String(year).slice(-2)+'</small></th><td class="num comparison-amount">'+(r.rounded?'About ':'')+money(r.amount)+'<span class="comparison-bar" style="width:'+(r.amount/largest*100)+'%" aria-hidden="true"></span></td><td>'+sourceLink(r.source)+'</td></tr>').join('')||empty(3,groups.length?'No figure in this year’s selected records.':'Choose organisations to compare.');
    const absent=groups.filter(g=>!rows.some(r=>r.group===g));
    $('#comparison-coverage').textContent=absent.length?'Not yet sourced for '+year+': '+absent.join(', ')+'. Missing is not zero.':rows.length+' selected record'+(rows.length===1?'':'s')+'. Figures retain each source’s grouping; party branch totals and a funding body’s accounts serve different roles.';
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

