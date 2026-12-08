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
export const evidence = [
  {party:'Liberal',category:'Offices',item:'Federal Secretariat, R.G. Menzies House',period:'Standing organisation; historical source reviewed 2026',status:'Use evidenced',amount:null,tenure:'Unknown',source:'libOffice',gap:'Obtain title/lease, owning legal entity, value, annual occupancy and staffing costs. This is party HQ, not a parliamentary electorate office.'},
  {party:'Liberal',category:'Buses & vehicles',item:'2025 campaign bus',period:'2025 campaign',status:'Use evidenced',amount:null,tenure:'Unknown',source:'bus',gap:'Obtain hire contract or asset record, signage/wrap, driver, fuel, insurance and travel costs. Appearance proves use only.'},
  ...['Labor','Liberal','Nationals / LNP / CLP','Greens'].flatMap(party=>[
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
