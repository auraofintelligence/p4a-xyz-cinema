export const reviewed = '2026-12-08';
export const sources = [
  {id:'aec19', title:'AEC 2019 Election Funding and Disclosure Report',url:'https://www.aec.gov.au/Parties_and_Representatives/financial_disclosure/files/reports/funding-disclosure-2019.pdf',date:'2020-11',note:'Printed pages 9–11. Revised payments include variations after initial determinations. This supersedes the earlier $68.6m headline.'},
  {id:'aec22',title:'AEC final 2022 election funding payments',url:'https://www.aec.gov.au/media/2022/12-21.htm',date:'2022-12-21',note:'Public funding paid to each named recipient, including automatic payments.'},
  {id:'aec25',title:'AEC final 2025 election funding payments',url:'https://www.aec.gov.au/media/2025/11-27.htm',date:'2025-11-27',note:'Public funding paid to each named recipient. Not total campaign expenditure.'},
  {id:'reform',title:'AEC funding and disclosure reforms',url:'https://www.aec.gov.au/FADReform/',date:null,note:'Reviewed 8 December 2026: new obligations commence 1 January 2027. Includes the AEC update about the Bill passed on 25 November 2026; check current guidance before each transaction.'},
  {id:'annual',title:'AEC published annual returns',url:'https://www.aec.gov.au/parties_and_representatives/financial_disclosure/transparency-register/annual-returns.htm',date:null,note:'Locate party divisions, associated entities, donors, amendments and detailed receipts separately. Coverage in this workbench is a selected sample.'},
  {id:'guide',title:'AEC historical party disclosure definitions',url:'https://www.aec.gov.au/Parties_and_Representatives/financial_disclosure/guides/political-parties/index-val.htm',date:null,note:'Total payments are gross cash payments to external entities. Historical annual figures do not reveal individual bus, salary or rent invoices.'},
  {id:'libOffice',title:'Liberal Party: organisational structure',url:'https://www.liberal.org.au/about/our-structure',date:null,note:'Identifies the Federal Secretariat at R.G. Menzies House. Occupancy does not establish ownership, market value or rent.'},
  {id:'bus',title:'ABC: final week of the 2025 federal campaign',url:'https://www.abc.net.au/news/2025-05-02/election-2025-albanese-dutton-federal-election-campaign-ends/105237068',date:'2025-05-02',note:'Reports a Liberal campaign bus in use. No ownership, hire cost or wrap cost is established.'},
  {id:'review22',title:'Labor review of the 2022 federal campaign',url:'https://alp-assets.s3.ap-southeast-2.amazonaws.com/documents/ALP%20CAMPAIGN%20REVIEW%202022.pdf',date:'2022',note:'Primary research lead for campaign operations and organisation. Staffing and volunteer costs have not been extracted into this release.'}
];
const details = {
  2019:[['Labor (Federal)',24684039.58],['Liberal (Federal)',27569610.09],['Nationals NSW',2570290.39],['Nationals Victoria',1321417.93],['Nationals WA',51462.79],['Country Liberals NT',213176.60],['Greens Victoria',2295761.78],['Greens NSW',2127188.89],['Queensland Greens',1573775.22],['Greens Federal',1146203.86],['Greens WA',919806.74],['One Nation',2840766.45]],
  2022:[['Labor (Federal)',27104944.03],['Liberal (Federal)',26550112.02],['Nationals NSW',2401012.16],['Nationals Victoria',1044340.71],['Nationals WA',26692.24],['Country Liberals NT',182154.14],['Greens Victoria',3023677.14],['Greens NSW',2961026.14],['Queensland Greens',2204033.40],['Greens Federal',1401351.35],['Greens WA',1170451.81],['One Nation',3003118.86]],
  2025:[['Labor (Federal)',36999384.08],['Liberal (Federal)',28235699.46],['Nationals NSW',2429326.33],['Nationals Victoria',1462229.34],['Nationals WA',155965.93],['Country Liberals NT',239522.25],['Greens Victoria',3569616.01],['Greens NSW',3670962.37],['Queensland Greens',2397487.77],['Greens Federal',1668519.22],['Greens WA',1353438.38],['One Nation',6078750.36]]
};
sources.push(
  {id:'uap22',title:'AEC: United Australia Party 2021–22 annual return',url:'https://transparency.aec.gov.au/AnnualPoliticalParty/ReturnDetail?returnId=64219',date:null,note:'Primary return: gross annual payments $123,492,603. This is not its $1,925,262.31 public funding reimbursement.'},
  {id:'grattan25',title:'Grattan Institute: Election 2025, where the money came from',url:'https://grattan.edu.au/news/election-2025-where-the-money-came-from/',date:'2026-02-02',note:'Secondary analysis of AEC data. Reports rounded Palmer-backed party expenditure of $89m (2019), $123m (2022), and $53m (2025). Preserve the financial-year basis; these are not itemised advertising invoices.'},
  {id:'afp25',title:'Political Tracker: Australian Federation Party 2024–25',url:'https://political-tracker.com/donations/recipients/Australian%20Federation%20Party',date:null,note:'Secondary AEC-derived annual-return figures. Historical recipient name is preserved; the 2025 campaign used Trumpet of Patriots. Primary return and amendment reconciliation remains to be linked.'},
  {id:'c200audit',title:'AEC: Climate 200 2021–22 compliance review',url:'https://www.aec.gov.au/Parties_and_Representatives/compliance/files/2025/Compliance-Review-Report-2021-2022-Climate-200-Pty-Limited.pdf',date:'2025-09',note:'Printed page 6 specifies amended receipts $13,570,755 and payments $12,797,184, replacing earlier $12.97m / $12.92m headlines. Debt was not extracted here.'},
  {id:'c20022',title:'AEC: Climate 200 2022 election donor return',url:'https://transparency.aec.gov.au/Donor/ReturnDetail?eventId=27966&returnId=62811',date:null,note:'Election-return donations made and received have a different scope from annual totals. Do not add them to annual payments.'},
  {id:'c20025election',title:'AEC: Climate 200 2025 election donor return',url:'https://transparency.aec.gov.au/Donor/ReturnDetail?eventId=31496&returnId=80329',date:null,note:'Election donor return: donations made $10,857,934; received $9,458,559. These are not a combined teal campaign spending total.'},
  {id:'c20025annual',title:'AEC: Climate 200 2024–25 annual donor return',url:'https://transparency.aec.gov.au/AnnualDonor/ReturnDetail?returnId=83219',date:null,note:'Records $2,709,200 in donations to significant third parties. This annual donor category is not the whole election candidate-support total.'},
  {id:'c20025',title:'Political Tracker: Climate 200 2024–25 annual finances and donors',url:'https://political-tracker.com/donations/recipients/Climate%20200%20Pty%20Limited',date:null,note:'Secondary AEC-derived receipt-side figures, including named donors. Do not combine with donor-side reports or allocate an individual donor’s money to a candidate without transaction evidence.'},
  {id:'ind22',title:'Parliamentary Library: 2022 independent candidate receipts and expenditure',url:'https://www.aph.gov.au/About_Parliament/Parliamentary_departments/Parliamentary_Library/Research/Research_Papers/2024-25/2022_Australian_Federal_Election',date:null,note:'Table 16 reproduces AEC candidate returns. Candidate electoral expenditure is a different metric and reporting scope from gross party annual payments.'},
  {id:'c200faq',title:'Climate 200: funding and organisational explanation',url:'https://www.climate200.com.au/contact',date:null,note:'Organisation’s own description: a fundraising and support body, not a political party; describes contributions from thousands of people and matched campaign funding. “Teal” is a descriptive label, not one registered party.'},
  {id:'mapsProperty',title:'Department of Finance: parliamentary office property management',url:'https://maps.finance.gov.au/offices-resources-and-budgets/office-management-property',date:null,note:'MaPS manages Commonwealth leases for electorate and other parliamentary offices. These are distinct from a party branch’s own premises.'},
  {id:'nswAccounts',title:'NSW Electoral Commission: registered parties and audited accounts',url:'https://elections.nsw.gov.au/political-participants/political-parties/what-is-a-party/registered-political-parties',date:null,note:'Describes audited annual financial statement requirements and exceptions. State accounts can provide asset and lease leads; they do not prove the title to each occupied office.'},
  {id:'partyBusiness',title:'European Political Science Review: parties’ commercial activities',url:'https://www.cambridge.org/core/journals/european-political-science-review/article/new-old-ways-of-financing-the-party-exploring-the-commercial-activities-of-modern-political-parties/605F85668AA708DF6471008C85841B7F',date:'2024',note:'Historical research includes Labor’s John Curtin House investment vehicle and property activity. This is not a current title register or a valuation of every party property.'},
  {id:'clevelandRent',title:'Advertised Cleveland office / retail lease, 2/32 Middle Street',url:'https://www.lease.com.au/listing/offices-2-32-middle-street-cleveland-qld-4163-85203',date:null,note:'Observed 8 December 2026: 110 m², advertised $50,000 per year plus GST. Source editions show differing update dates. Availability, permitted political use, outgoings and final lease terms are unconfirmed.'},
  {id:'regionalRent',title:'Go Regional: regional retail asking-rent examples',url:'https://goregional.com.au/for-rent/property-type/retail?page=3&type%5B0%5D=ret',date:null,note:'Observed listing page showed Shop 4/12 Russell Street, Toowoomba, 55 m² at $13,200 yearly plus GST; a search edition showed $13,800. Example uses $13,200. These are asking-rent snapshots, not a quotation or availability confirmation.'}
);
details[2019].push(['United Australia Party',638802],['Independent: Zali Steggall',110333.70],['Independent: Helen Haines',90021.98]);
details[2022].push(['United Australia Party',1925262.31],['David Pocock (registered party)',176023.08],['Independent: Zali Steggall',121898.45],['Independent: Helen Haines',120403.57],['Independent: Monique Ryan',120356.91],['Independent: Sophie Scamps',109927.74],['Independent: Zoe Daniel',98536.91],['Independent: Allegra Spender',92694.34],['Independent: Kate Chaney',90164.99],['Independent: Kylea Tink',71325.98]);
details[2025].push(['Trumpet of Patriots',262865.34],['David Pocock (registered party)',389102],['Independent: Zali Steggall',154367.74],['Independent: Helen Haines',151432.08],['Independent: Sophie Scamps',143844.05],['Independent: Allegra Spender',136401.62],['Independent: Monique Ryan',131901.63],['Independent: Zoe Daniel',120314.74],['Independent: Kate Chaney',114961.47],['Independent: Nicolette Boele',102626.27],['Independent: Jessie Price',91828.32]);
export function recipientGroup(name){
  if(name.startsWith('Independent:'))return 'Independents (selected)';
  if(name.includes('Greens'))return 'Greens';
  if(name.startsWith('Nationals'))return 'Nationals';
  if(name.startsWith('Country Liberals'))return 'Country Liberals';
  if(name.startsWith('David Pocock'))return 'David Pocock';
  return name.split(' (')[0];
}
export const elections = [
  {year:2019,date:'2019-05-18',total:69622617.44,parties:68610761.40,independents:1011856.04,source:'aec19'},
  {year:2022,date:'2022-05-21',total:75876944.42,parties:73984748.25,independents:1892196.17,source:'aec22'},
  {year:2025,date:'2025-05-03',total:93850428.95,parties:90500451.00,independents:3349977.95,source:'aec25'}
].map(e=>({...e,recipients:details[e.year]}));
const ret = id=>'https://transparency.aec.gov.au/AnnualPoliticalParty/ReturnDetail?returnId='+id;
export const annuals = [
  {year:'2018-19',party:'Labor',entity:'Australian Labor Party (ALP), federal entity',receipts:49995144,payments:50767513,debts:1726794,url:'https://transparency.aec.gov.au/AnnualPoliticalParty/ReturnDetail?ClientId=4&SubmissionId=76'},
  {year:'2018-19',party:'Liberal',entity:'Liberal Party of Australia, federal entity',receipts:48031905,payments:43537437,debts:4039352,url:'https://transparency.aec.gov.au/AnnualPoliticalParty/ReturnDetail?ClientId=6&SubmissionId=76'},
  {year:'2020-21',party:'Liberal',entity:'Liberal Party of Australia, federal entity',receipts:10298687,payments:8432497,debts:2061850,url:ret(53344)},
  {year:'2021-22',party:'Labor',entity:'Australian Labor Party (ALP), federal entity',receipts:58297794,payments:59597762,debts:154790,url:ret(66644)},
  {year:'2021-22',party:'Liberal',entity:'Liberal Party of Australia, federal entity',receipts:20788021,payments:21701733,debts:20593453,url:ret(67820)},
  {year:'2023-24',party:'Labor',entity:'Australian Labor Party (ALP), federal entity',receipts:15004625,payments:16195408,debts:325923,url:ret(69187)},
  {year:'2024-25',party:'Labor',entity:'Australian Labor Party (ALP), federal entity',receipts:71858506,payments:71117925,debts:216864,url:ret(80596)},
  {year:'2024-25',party:'Liberal',entity:'Liberal Party of Australia, federal entity',receipts:53226829,payments:52781603,debts:3075900,url:ret(83679)}
];
annuals.push(
  {year:'2018-19',party:'United Australia Party',entity:'United Australia Party; rounded secondary report',receipts:null,payments:89000000,debts:null,url:sourceUrl('grattan25'),note:'Approximately $89m; Grattan’s rounded AEC-based report. Not an exact invoice total.',secondary:true},
  {year:'2021-22',party:'United Australia Party',entity:'United Australia Party',receipts:116857807,payments:123492603,debts:10082222,url:ret(64219)},
  {year:'2024-25',party:'Trumpet of Patriots',entity:'Australian Federation Party; 2025 campaign name Trumpet of Patriots',receipts:54081977,payments:53430463,debts:1220594,url:sourceUrl('afp25'),note:'Secondary AEC-derived figures; historical entity name retained.',secondary:true},
  {year:'2021-22',party:'Climate 200',entity:'Climate 200 Pty Limited; significant third party',receipts:13570755,payments:12797184,debts:null,url:sourceUrl('c200audit'),note:'Amended totals specified by the AEC’s September 2025 review; debt not extracted.'},
  {year:'2022-23',party:'Climate 200',entity:'Climate 200 Pty Limited; significant third party',receipts:4692390,payments:3546326,debts:74765,url:'https://transparency.aec.gov.au/AnnualSignificantThirdParty/ReturnDetail?returnId=66106'},
  {year:'2023-24',party:'Climate 200',entity:'Climate 200 Pty Limited; significant third party',receipts:5990106,payments:4607225,debts:79361,url:'https://transparency.aec.gov.au/AnnualSignificantThirdParty/ReturnDetail?returnId=69717'},
  {year:'2024-25',party:'Climate 200',entity:'Climate 200 Pty Limited; significant third party',receipts:23601925,payments:25868532,debts:1206673,url:sourceUrl('c20025'),note:'Secondary AEC-derived annual figures. Payments include more than candidate gifts.',secondary:true}
);
function sourceUrl(id){return sources.find(s=>s.id===id).url;}
export const fundingFlows = [
  {group:'Palmer-backed parties',period:'2024-25',from:'Mineralogy Pty Ltd',to:'Australian Federation Party / Trumpet of Patriots',metric:'Donations received by party',amount:54079910,source:'afp25',note:'Secondary, receipt-side sum. This overlaps the party’s annual receipts and is not extra expenditure.'},
  ...[['Scott Farquhar',1500000],['Michael Cannon-Brookes',1300000],['Keldoulis Investments Pty Ltd',1554216],['Clifford Obrecht',500000]].map(([from,amount])=>({group:'Climate 200 & independents',period:'2024-25',from,to:'Climate 200 Pty Limited',metric:'Donations received',amount,source:'c20025',note:'Secondary AEC-derived receipt-side figure. Not all Climate 200 donors are shown; onward use by a particular candidate is not established.'})),
  {group:'Climate 200 & independents',period:'2022 election return',from:'Climate 200 Pty Limited',to:'Recipients in its election donor return',metric:'Donations made',amount:5958496,source:'c20022',note:'Election-return total; overlaps annual accounts. Do not add to annual payments.'},
  {group:'Climate 200 & independents',period:'2025 election return',from:'Climate 200 Pty Limited',to:'Recipients in its election donor return',metric:'Donations made',amount:10857934,source:'c20025election',note:'Election-return total. Not the combined spending of all teal or independent campaigns.'},
  {group:'Climate 200 & independents',period:'2024-25 annual donor return',from:'Climate 200 Pty Limited',to:'Significant third parties',metric:'Donations made, annual category',amount:2709200,source:'c20025annual',note:'Different category and reporting scope from the election donor total; no combined grand total is calculated.'}
];
export const independentCampaigns = [
  ['Allegra Spender','Wentworth',1927906,2124058],['Monique Ryan','Kooyong',1841237,2122231],['Zoe Daniel','Goldstein',1745039,1594345],['Sophie Scamps','Mackellar',1558960,1542030],['Kylea Tink','North Sydney',1825072,1379196],['Kate Chaney','Curtin',1333093,973224],['Zali Steggall','Warringah',888279,768323],['Helen Haines','Indi',366236,341870]
].map(([name,electorate,receipts,expenditure])=>({name,electorate,year:2022,receipts,expenditure,source:'ind22'}));
export const comparisonGroups = ['Labor','Coalition','Greens','One Nation','Palmer-backed parties','Climate 200'];
sources.push({id:'c200volunteers',title:'Climate 200: 2022 election recap and volunteer numbers',url:'https://www.climate200.com.au/2022-election',date:null,note:'Self-reported network figure: 18,953 volunteers, 166,086 doors knocked and 62,858 calls. These are separate activity measures. The page does not supply a total volunteer-hours figure or a unique-person counting method.'});
export const volunteerRecords = [{year:2022,group:'Climate 200',scope:'Supported independent campaign network',count:18953,actualHours:null,source:'c200volunteers'}];
export const comparisonPayments = [
  {year:2019,group:'Palmer-backed parties',entity:'United Australia Party',amount:89000000,source:'grattan25',rounded:true},
  {year:2022,group:'Palmer-backed parties',entity:'United Australia Party',amount:123492603,source:'uap22',rounded:false},
  {year:2022,group:'Climate 200',entity:'Climate 200 Pty Limited',amount:12797184,source:'c200audit',rounded:false},
  ...[['Labor','Labor party branches',160000000],['Coalition','Liberal / National coalition parties',212000000],['Greens','Greens party branches',40000000],['One Nation','One Nation',3000000],['Palmer-backed parties','Trumpet of Patriots',53000000]].map(([group,entity,amount])=>({year:2025,group,entity,amount,source:'grattan25',rounded:true})),
  {year:2025,group:'Climate 200',entity:'Climate 200 Pty Limited',amount:25868532,source:'c20025',rounded:false}
];
export const mobileOptions = [
  {id:'mobile-van-loan',name:'Borrowed minivan + portable signs',place:'Member or supporter vehicle, lent for scheduled sessions',area:'A table and shade beside the vehicle; no interior conversion',basis:'Worked allowances; vehicle use donated, fuel and wear reimbursed',purchase:0,signage:500,fitout:850,bond:0,hireDaily:0,vehicleFixed:160,travelDaily:37,source:null},
  {id:'mobile-van-hire',name:'Hired van + portable signs',place:'Book a van for public sessions, return it afterwards',area:'Portable table, shade and signs; no permanent modifications',basis:'Hire anchor $65/day and $500 bond from a Brisbane supplier; other amounts are allowances. Separate single-day bookings assumed, not continuous possession',purchase:0,signage:500,fitout:850,bond:500,hireDaily:65,vehicleFixed:200,travelDaily:22,source:'vanHire'},
  {id:'mobile-rv-loan',name:'Borrowed RV / motorhome',place:'Retired or semi-retired supporter lends an existing RV',area:'Existing seating and shelter, with an accessible table outside',basis:'Worked allowances; no RV purchase or interior conversion included. Owner agrees the dates and permitted use',purchase:0,signage:700,fitout:1200,bond:0,hireDaily:0,vehicleFixed:300,travelDaily:65,source:null},
  {id:'mobile-bus-buy',name:'Buy and fit out a used minibus',place:'One vehicle shared across nearby electorate teams',area:'Small bus with a meeting area, external table and larger signage',basis:'Worked purchase allowance $45,000, not a vehicle listing or valuation. Fit-out $15,000 includes a $3,000 inspection, transfer and approval allowance; signage $6,000 is also an allowance',purchase:45000,signage:6000,fitout:15000,bond:0,hireDaily:0,vehicleFixed:650,travelDaily:65,source:null},
  {id:'mobile-truck-hire',name:'Hired small truck + portable display',place:'Occasional larger public events and regional visits',area:'Carries a display and shelter; public sessions at ground level',basis:'Worked hire allowance $150/day and bond $1,000, not a supplier quote. A standard moving truck is not assumed to be an approved walk-in public office',purchase:0,signage:700,fitout:1500,bond:1000,hireDaily:150,vehicleFixed:200,travelDaily:40,source:null}
];
export const locationScenarios = [
  ...mobileOptions.map(m=>({...m,tier:'Mobile offices',mobile:true,days:4,rent:m.hireDaily*4,outgoings:m.vehicleFixed+m.travelDaily*4,staff:0,volunteerSupport:100,central:50,monthlyAds:50,campaignAds:500,busHire:0,busWrap:0,volunteers:4,hours:3})),
  {id:'member-popups',name:'Portable table + regular public sessions',tier:'Start small',place:'Market table, borrowed meeting room and booked public appointments',area:'Regular local presence without a standing lease',basis:'Worked low-cost example; public sessions and permissions need arranging',rent:100,outgoings:40,staff:0,volunteerSupport:50,fitout:250,bond:0,central:30,monthlyAds:30,campaignAds:300,busHire:0,busWrap:0,volunteers:1,hours:6,source:null},
  {id:'donated-room',name:'Donated room or shop-counter space',tier:'Start small',place:'Supporter-provided space in an accessible mainland or service-town location',area:'Agreed public sessions and a small sign; use is donated',basis:'Worked example with no cash rent or bond; record the provider, period and value of donated use',rent:0,outgoings:100,staff:0,volunteerSupport:100,fitout:500,bond:0,central:50,monthlyAds:50,campaignAds:1000,busHire:0,busWrap:0,volunteers:4,hours:3,source:null},
  {id:'shared-room',name:'Shared room hired for regular sessions',tier:'Start small',place:'Community hall, co-operative or local business space',area:'Part-time room access, shared facilities and portable signs',basis:'Worked hire allowance; no dedicated shopfront lease',rent:250,outgoings:75,staff:0,volunteerSupport:100,fitout:750,bond:0,central:50,monthlyAds:75,campaignAds:1000,busHire:0,busWrap:0,volunteers:4,hours:3,source:null},
  {id:'sydney-cbd',name:'Sydney CBD office',place:'Capital-city CBD',area:'100 m² assumed; office floor, street frontage unconfirmed',basis:'Worked allowance, not a market quote',rent:7500,outgoings:1500,staff:12000,volunteerSupport:500,fitout:30000,bond:22500,central:1500,monthlyAds:2000,campaignAds:30000,busHire:0,busWrap:0,volunteers:10,hours:3,source:null},
  {id:'redlands',name:'Mainland Redlands shopfront',place:'Cleveland service centre',area:'110 m² advertised office / retail',basis:'Advertised rent $50,000/year + GST; other amounts are worked allowances',rent:50000/12,outgoings:900,staff:7000,volunteerSupport:400,fitout:15000,bond:12500,central:700,monthlyAds:800,campaignAds:12000,busHire:0,busWrap:0,volunteers:8,hours:3,source:'clevelandRent'},
  {id:'toowoomba',name:'Regional town shopfront',place:'Toowoomba city centre',area:'55 m² advertised retail',basis:'Observed listing rent $13,200/year + GST; other amounts are worked allowances',rent:1100,outgoings:600,staff:5500,volunteerSupport:350,fitout:10000,bond:3300,central:500,monthlyAds:500,campaignAds:8000,busHire:0,busWrap:0,volunteers:6,hours:3,source:'regionalRent'},
  {id:'rural-hub',name:'Rural electorate service-town hub',place:'Shared public space in a service town; location to select',area:'40 m² shared-space allowance; travel and outreach required',basis:'Worked allowance, not a market quote',rent:600,outgoings:350,staff:3000,volunteerSupport:650,fitout:5000,bond:1800,central:350,monthlyAds:350,campaignAds:6000,busHire:0,busWrap:0,volunteers:5,hours:4,source:null}
];
export const wageBenchmark={base:26.44,weekly:1004.90,casual:33.05,superPercent:12,otherPercent:5,effective:'2026-07-01'};
export const staffingOptions=[
  {id:'member',name:'One member, voluntary',paidHours:0,volunteers:1,hours:6,note:'A member coordinates bookings and regular public sessions; six voluntary hours a week is the worked example.'},
  {id:'volunteer-team',name:'Small volunteer team',paidHours:0,volunteers:4,hours:3,note:'Four people sharing twelve hours a week across public sessions, organising and outreach.'},
  {id:'retirees',name:'Retiree / semi-retiree volunteer roster',paidHours:0,volunteers:3,hours:4,note:'Three willing people each giving four hours a week. Availability is agreed individually.'},
  {id:'part-time',name:'One part-time organiser · 12 paid hours/week',paidHours:12,casual:false,volunteers:2,hours:3,note:'An ongoing part-time role. It can suit a semi-retired person, parent, student or another local member.'},
  {id:'single-paid',name:'One paid organiser · 38 hours/week',paidHours:38,casual:false,volunteers:2,hours:3,note:'A single ongoing paid role, with voluntary support alongside it.'},
  {id:'university-paid',name:'Paid university internship · 8 hours/week, 12 weeks',paidHours:8,casual:true,weeks:12,supervisorHours:2,volunteers:2,hours:3,placementHours:0,note:'A paid project in administration, research, design or technology; two paid supervisor hours a week are included.'},
  {id:'course-placement',name:'University course placement · 8 hours/week, 12 weeks',paidHours:0,weeks:12,supervisorHours:2,volunteers:2,hours:3,placementHours:8,note:'A required, approved course placement with a learning plan and supervision. Twelve weeks of learning hours; two paid supervisor hours a week are budgeted.'},
  {id:'school-paid',name:'Paid after-school assistant · 6 hours/week, 12 weeks',paidHours:6,casual:true,weeks:12,supervisorHours:1,volunteers:2,hours:3,placementHours:0,note:'For an eligible school student, outside school hours. Uses the adult casual benchmark for budgeting; one paid supervisor hour a week is included.'},
  {id:'work-experience',name:'School work experience · one week',paidHours:0,weeks:1,supervisorHours:3,volunteers:2,hours:3,placementHours:20,note:'Twenty learning hours in a school-arranged work-experience week, with three paid supervisor hours budgeted. The school agrees the activities, supervision and cover.'},
  {id:'example',name:'Staffing allowance from the rented example',useExample:true,volunteers:null,hours:null,note:'Keeps the original staffing allowance used in the selected premises example.'}
];
sources.push(
  {id:'minimumWage',title:'Fair Work: minimum wages from July 2026',url:'https://www.fairwork.gov.au/newsroom/media-releases/2026-media-releases/july-2026/20260701-minimum-wage-increase-media-release',date:'2026-07-01',note:'Adult national benchmark $26.44/hour; adult casual benchmark $33.05 including 25% loading. Award coverage and classification determine actual pay. These are a dated budgeting basis, not an assumed award classification.'},
  {id:'placements',title:'Fair Work: student placements',url:'https://www.fairwork.gov.au/starting-employment/unpaid-work/student-placements',date:null,note:'Explains required and approved vocational placements and the conditions for unpaid course placements.'},
  {id:'internships',title:'Fair Work: work experience and internships',url:'https://www.fairwork.gov.au/starting-employment/unpaid-work/work-experience-and-internships',date:null,note:'An internship that is employment is paid work. Learning placements and ordinary productive employment have different treatment.'},
  {id:'youngWorkers',title:'Fair Work: young workers and minimum working age',url:'https://www.fairwork.gov.au/find-help-for/young-workers-and-students/minimum-working-age',date:null,note:'Minimum ages, school-hour restrictions and child employment rules depend on state or territory. The example does not assume one nationwide minimum age.'},
  {id:'super',title:'ATO: super guarantee rates',url:'https://www.ato.gov.au/rates/key-superannuation-rates-and-thresholds/?anchor=Superguarantee',date:null,note:'The examples allow 12% super plus a separate 5% employer-cost buffer. The buffer is an assumption, not a published insurance, payroll tax or leave-cover rate.'}
);
sources.push(
  {id:'influence',title:'Grattan Institute: Who’s in the room?',url:'https://grattan.edu.au/report/whos-in-the-room/',date:'2018-09-23',note:'Research on unequal access to decision makers, organised interests and influence in Australian politics.'},
  {id:'partyHistory',title:'Parliamentary Education Office: origins of the major parties',url:'https://peo.gov.au/understand-our-parliament/your-questions-on-notice/questions/have-we-always-had-liberal-and-labor-as-the-major-parties',date:null,note:'Labor emerged from the trade union movement in the 1890s; the Liberal Party was founded in 1944.'},
  {id:'fundingHistory',title:'Parliamentary inquiry: public funding and disclosure history',url:'https://www.aph.gov.au/Parliamentary_Business/Committees/House_of_Representatives_Committees?url=em%2Fpolitical+funding%2Freport%2Ffinal+report.pdf',date:null,note:'Records the introduction of Commonwealth election public funding and disclosure in 1984.'}
);
export const evidence = [
  {party:'Liberal',category:'Offices',item:'Federal Secretariat, R.G. Menzies House',period:'Standing organisation; historical source reviewed 2026',status:'Use evidenced',amount:null,tenure:'Unknown',source:'libOffice',gap:'Obtain title/lease, owning legal entity, value, annual occupancy and staffing costs. This is party HQ, not a parliamentary electorate office.'},
  {party:'Liberal',category:'Buses & vehicles',item:'2025 campaign bus',period:'2025 campaign',status:'Use evidenced',amount:null,tenure:'Unknown',source:'bus',gap:'Obtain hire contract or asset record, signage/wrap, driver, fuel, insurance and travel costs. Appearance proves use only.'},
  ...['Labor','Liberal','Nationals / LNP / CLP','Greens','United Australia Party / Trumpet of Patriots','Climate 200 / independent campaigns'].flatMap(party=>[
    {party,category:'Offices',item:'Public branches, permanent HQ and temporary campaign rooms',period:'2016–2028 research queue',status:'Evidence gap',amount:null,tenure:'Unknown',source:'annual',gap:'Separate party premises from taxpayer-funded MP offices. Identify legal occupier, owned/rented/donated use, opening/closing months, bond, fit-out, rent and outgoings.'},
    {party,category:'Staff & volunteers',item:'Employees, contractors and voluntary work',period:'2016–2028 research queue',status:'Evidence gap',amount:null,tenure:'Not applicable',source:'annual',gap:'Record FTE, employment period, salary, on-costs and contractors. Keep consented volunteer hours separate from cash and from paid work.'},
    {party,category:'Advertising',item:'TV, radio, print, outdoor, digital and production',period:'2019 / 2022 / 2025; monthly timing pending',status:'Evidence gap',amount:null,tenure:'Not applicable',source:'annual',gap:'Reconcile media invoices and platform libraries; ranges and estimates stay labelled. Do not add ad-library estimates to already inclusive party payments.'},
    {party,category:'Revenue & donations',item:'Donations, subscriptions, fundraising, investments and transfers',period:'Annual returns; itemisation pending',status:'Evidence gap',amount:null,tenure:'Not applicable',source:'annual',gap:'Classify actual receipt lines and fundraising costs. Receipts are not all donations. Eliminate internal transfers only with matching evidence; preserve donor/recipient perspectives without adding both.'}
  ])
];
export const streamDefinitions = [
  {id:'mat',name:'Purple lavender anti-splash urinal mat',unit:'mats',note:'Landed product, packing, delivery subsidy, returns and payment fees belong in costs. Repeat orders and replacement frequency need customer evidence.'},
  {id:'hygiene',name:'Other hygiene products',unit:'units',note:'Model separately from the signature mat. Confirm supplier quotes, stock, fulfilment and reorder cash before treating margin as available.'},
  {id:'merch',name:'P4A merchandise',unit:'items',note:'Allow for production, stock, postage, returns and transaction fees. A purchase and a political gift may require different treatment.'},
  {id:'escape',name:'Escape-room business',unit:'paid players',note:'Compare against the associated repo. Capacity, group sizes, sessions, demand, rent, staffing, reset, insurance and renewal must support ticket assumptions.',url:'https://auraofintelligence.github.io/escape-room-team-building/'},
  {id:'middle',name:'Installing the Missing Middle financing',unit:'paid service units',note:'Only contracted service surplus available for transfer. Borrowing, investor capital, grants with restrictions, C-Hours and community project funds are not free campaign income.',url:'https://auraofintelligence.github.io/missing-middle-financing/'}
];

sources.push(
  {id:'vanHire',title:'CarStrike: Brisbane van hire price snapshot',url:'https://carstrike.com.au/rentals',date:'2026-12-08',note:'2007 and 2015 Hiace vans displayed $65/day and a $500 bond; both unavailable for the dates shown. This is a price anchor, not reserved availability. Four separately booked single days are assumed; confirm minimum hire, insurance, permitted political use and signage. Fuel and other costs are separate allowances.'},
  {id:'vehicleSigns',title:'StuckOn: 2026 vehicle signage price guide',url:'https://www.stuckonaustralia.com/services/vehicle-signage-wraps/',date:'2026',note:'Standard vans: door logos from $350 + GST, partial wrap from $2,000 + GST, full wrap from $6,000 + GST. Design, print and installation included. Not a bus, truck or removable-sign quote. Calculator signage budgets are separate worked allowances.'},
  {id:'vehicleLicence',title:'Queensland vehicle licence classes',url:'https://www.qld.gov.au/transport/licensing/driver-licensing/types',date:null,note:'Queensland class C covers vehicles up to 4.5t GVM fitted for no more than 12 adults including the driver. Match the actual vehicle and driver licence; do not infer the class from the word minibus or RV.'},
  {id:'vehicleMods',title:'Queensland vehicle modifications',url:'https://www.tmr.qld.gov.au/safety/vehicle-standards-and-safety/vehicle-modifications',date:null,note:'Vehicle body and other complex modifications require approved certification. Establish the conversion and access requirements before budgeting a walk-in office.'}
);

export const rallyKits = [
 {id:'existing',name:'Reuse existing PA, flags and market kit',cash:0,note:'No new kit purchase. Arrange the loan and record who owns it, who stores it and who covers loss or damage.'},
 {id:'rally',name:'Buy a portable rally kit - $2,500',cash:2500,note:'Worked allowance: two battery speakers $1,200, microphones/stands/leads $400, flags/banners $400, table/shade/charging/storage $500. The $600 speaker anchor is the founder’s reported Alto TX412B purchase, not a current supplier quote.'},
 {id:'led-small',name:'Rally kit + 2 m x 1 m LED - $6,500',cash:6500,note:'$2,500 rally kit plus a $4,000 direct-from-China LED system allowance. Eight 500 x 500 mm cabinets or four 500 x 1000 mm cabinets. Includes a working allowance for controller, power/data leads, ground support, spares and delivery; replace with an itemised delivered quote.'},
 {id:'led-large',name:'Rally kit + 3 m x 2 m LED - $11,500',cash:11500,note:'$2,500 rally kit plus a $9,000 direct-from-China LED system allowance. Twenty-four 500 x 500 mm cabinets or twelve 500 x 1000 mm cabinets. Includes controller, leads, ground support, spares and delivery allowances. These are planning budgets, not verified factory prices.'}
];
sources.push(
 {id:'modularLED',title:'EagerLED: compatible 500 x 500 and 500 x 1000 outdoor cabinets',url:'https://www.eagerled.com/products/ea500h9-rental-led-board/',date:null,note:'Manufacturer example, not a purchase recommendation or price quote. Matched H9 cabinets can join; outdoor specification varies by model. Published outdoor power: 170-240 W/m2 average, 500-720 W/m2 maximum; 7.5 kg per 500 x 500 cabinet. Verify the selected configuration and both front and rear weather ratings.'},
 {id:'altoBattery',title:'Alto TX412B user guide',url:'https://imagescdn.juno.co.uk/manual/1072843-01U.pdf',date:null,note:'Manufacturer guide hosted by a retailer: battery life up to 10 hours at 70% volume. The founder reports already buying a speaker for A$600. That purchase price is a user-supplied example, not a live price or an acquired P4A asset.'}
);

export const equipmentItems = [
 {id:'owned',name:'Existing or borrowed equipment',cash:0,note:'Reuse the PA, flags and market kit already available by agreement.'},
 {id:'speaker',name:'Battery PA speaker',cash:600,note:'Per speaker. Founder’s reported Alto purchase price used as an allowance.'},
 {id:'audio',name:'Microphones, stands and leads',cash:400,note:'One accessory pack; worked allowance.'},
 {id:'flags',name:'Flags and banners',cash:400,note:'One reusable set; worked allowance.'},
 {id:'stall',name:'Table, shade, charging and storage',cash:500,note:'One portable set; worked allowance.'},
 {id:'screen-small',name:'2 m x 1 m modular LED system',cash:4000,note:'Eight 500 x 500 or four 500 x 1000 cabinets, controller, leads, support, spares and delivery. Direct-import allowance, not a factory quote.'},
 {id:'screen-large',name:'3 m x 2 m modular LED system',cash:9000,note:'Twenty-four 500 x 500 or twelve 500 x 1000 cabinets, controller, leads, support, spares and delivery. Direct-import allowance, not a factory quote.'}
];
sources.push({id:'donorBlocks',title:'DonationWatch: free donor and industry visualisations, 2025 view',url:'https://donation.watch/en/australia/2025/donors',date:null,note:'External coloured treemaps name donors and recipients, with a separate industry view. Reviewed 8 December 2026 without a subscription. Uses its own year filters and coverage rules; industry categories are an enriched overlay on AEC data. Linked as a visual explorer, not added to the workbench totals.'});

export const donorGroups=['Labor','Liberal','Nationals','Greens','One Nation','Palmer-backed parties','Climate 200 & independents'];
sources.push(
 {id:'laborGifts25',title:'Labor federal donors, 2024-25',url:'https://political-tracker.com/donations/recipients/Australian%20Labor%20Party%20(ALP)',date:null,note:'Free AEC-derived recipient report. The selected rows are gifts received by the federal Labor entity, not totals across all state branches.'},
 {id:'liberalGifts25',title:'Liberal federal donors, 2024-25',url:'https://political-tracker.com/donations/recipients/Liberal%20Party%20of%20Australia',date:null,note:'Free AEC-derived recipient report. Federal entity only; state branches have separate reports.'},
 {id:'greensGifts25',title:'Australian Greens federal donors, 2024-25',url:'https://political-tracker.com/donations/recipients/Australian%20Greens',date:null,note:'Free AEC-derived report matching the Australian Greens federal entity, AEC return 82948. Other Greens branches report separately.'},
 {id:'oneNationGifts25',title:'One Nation donation records, 2024-25',url:'https://www.australianpoll.com.au/explore/political-money/returns/83227',date:null,note:'Free view of AEC return 83227. Only the three records labelled Donation Received are selected here: William Henderson $100,000, Adgile Investments $27,000 and Jennifer Parsons $25,000. Loans, other receipts and public funding are excluded.'},
 {id:'manildraGifts25',title:'Manildra gifts to Nationals branches, 2024-25',url:'https://political-tracker.com/donations/donors/manildra-group',date:null,note:'Free AEC-derived donor page. NSW recipient reported $22,000; donor reported $9,900 to the federal National Party. Different recipients and reporting sides are labelled separately.'}
);
const donorExamples=(group,to,source,rows)=>rows.map(([from,amount])=>({group,period:'2024-25',from,to,metric:'Donations received',amount,source,note:'Gift reported received by this federal entity. Other branches report separately.'}));
fundingFlows.push(
 ...donorExamples('Labor','Australian Labor Party (federal)','laborGifts25',[
  ['Mining and Energy Union',3000000],['Pratt Holdings',2000000],['United Workers Union',1000000],['Fox Group Holdings Pty Ltd',500000],['Australian Capital Equity Pty Ltd',300000]]),
 ...donorExamples('Liberal','Liberal Party of Australia (federal)','liberalGifts25',[
  ['Oryxium Investments Limited',1300000],['Pratt Holdings Pty Ltd',1000000],['DoorDash Technologies Australia Pty Ltd',750000],['Meriton Property Services',500000],['Australian Capital Equity',300000]]),
 ...donorExamples('Greens','Australian Greens (federal)','greensGifts25',[
  ['CEPU Electrical Division',600000],['Duncan Turpie',500000],['Norman Pater',300000],['Caroline Margaret Le Couteur',120000],['United Firefighters Union',50000]]),
 ...donorExamples('One Nation',"Pauline Hanson's One Nation",'oneNationGifts25',[
  ['William Henderson',100000],['Adgile Investments',27000],['Jennifer Parsons',25000]]),
 {group:'Nationals',period:'2024-25',from:'Manildra Group',to:'National Party of Australia - NSW',metric:'Donations received',amount:22000,source:'manildraGifts25',note:'Gift reported received by the NSW branch.'},
 {group:'Nationals',period:'2024-25',from:'Manildra Group',to:'National Party of Australia (federal)',metric:'Donations made',amount:9900,source:'manildraGifts25',note:'Gift reported by the donor on 31 March 2025 to the federal party.'}
);

export const peopleOptions=staffingOptions.map(t=>{
 const voluntary=['member','volunteer-team','retirees'].includes(t.id);
 const names={member:'Member organiser - 6 voluntary hours/week','volunteer-team':'Volunteers - 3 hours each/week',retirees:'Retired or semi-retired volunteers - 4 hours each/week',example:'Original premises staffing allowance'};
 const notes={member:'Each member-organiser gives six voluntary hours a week.','volunteer-team':'Each selected volunteer gives three hours a week.',retirees:'Each willing retired or semi-retired volunteer gives four hours a week.','part-time':'Each paid organiser works twelve hours a week; add volunteers separately.','single-paid':'Each paid organiser works thirty-eight hours a week; add volunteers separately.'};
 return {...t,name:names[t.id]||t.name,note:notes[t.id]||t.note,volunteers:voluntary?1:0,hours:voluntary?t.hours:0,advanced:!!t.weeks||!!t.useExample};
});
export const incomeOptions=[
 {id:'hygiene',name:'Purple lavender hygiene products and piss mats',amount:2000,margin:25,note:'The purple lavender anti-splash urinal mat and other useful hygiene products.'},
 {id:'merch',name:'Merchandise',amount:1000,margin:30,note:'Clothing, flags and other merchandise.'},
 {id:'books',name:'Books and publications',amount:250,margin:40,note:'Books, guides and other paid publications.'},
 {id:'services',name:'Strange But True node services',amount:1000,margin:60,note:'Grant writing, AI implementation and training, and helping community groups access funding and improve productivity.'},
 {id:'speaking',name:'Speaking and appearances',amount:500,margin:70,note:'Average monthly speaking fees after allowing for quiet months.'},
 {id:'fundraising',name:'Fundraisers and events',amount:1000,margin:30,note:'Average monthly takings; the margin is what remains after event costs.'},
 {id:'escape',name:'Escape-room business',amount:2000,margin:25,note:'Use the margin remaining after operating costs and money kept in the business.'},
 {id:'business-support',name:'Agreed business contributions',amount:500,direct:true,note:'Money available after the contributing business has met its own costs and reserves.'},
 {id:'gifts',name:'Donations received',amount:200,direct:true,note:'Average monthly gifts available to fund this plan.'}
];
export const incomeMixes={
 local:[{id:'hygiene',amount:2000,margin:25},{id:'services',amount:1000,margin:60},{id:'books',amount:250,margin:40}],
 products:[{id:'hygiene',amount:4000,margin:25},{id:'merch',amount:1000,margin:30}],
 events:[{id:'speaking',amount:500,margin:70},{id:'fundraising',amount:1000,margin:30},{id:'books',amount:250,margin:40}]
};
