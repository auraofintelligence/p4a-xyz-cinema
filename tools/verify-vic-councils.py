import pathlib,json,hashlib,collections
R=pathlib.Path(__file__).resolve().parents[1];d=json.loads((R/'content/councils/vic.json').read_text(encoding='utf-8'))
assert collections.Counter(r['kind'] for r in d['lga'])=={'municipality':79,'unincorporated':8}
departure_manifest={
 'bass-coast-bunurong-countback-20261226':('vic-councillor-304-mat-morgan','vic-lga-304',['vic-lga-304','vic-ward-3040120240528'],'Mat Morgan','https://www.vec.vic.gov.au/voting/current-elections/bunurong-ward-countback',-1,1),
 'bass-coast-western-port-countback-20261226':('vic-councillor-304-rochelle-halstead','vic-lga-304',['vic-lga-304','vic-ward-3040320240528'],'Rochelle Halstead','https://www.vec.vic.gov.au/voting/current-elections/western-port-ward-countback',-1,1),
 'macedon-ranges-west-countback-20261226':('vic-councillor-339-kate-kendall','vic-lga-339',['vic-lga-339','vic-ward-3390320050801'],'Kate Kendall','https://www.vec.vic.gov.au/voting/current-elections/west-ward-countback',-1,1),
 'moorabool-countback-20261226':('vic-councillor-350-jarrod-james-bingham','vic-lga-350',['vic-lga-350','vic-ward-3500120240215'],'Jarrod James Bingham','https://www.vec.vic.gov.au/voting/current-elections/moorabool-shire-council-countback',-1,1)}
departures=d.get('scopedDepartureReviews20261226',[]);reviewed_people=set();reviewed_names=set();expected_current=646;expected_vacancies=1
for review in departures:
 assert review['name'] in departure_manifest and review['name'] not in reviewed_names
 person,lga,areas,name,url,current_delta,vacancy_delta=departure_manifest[review['name']]
 assert review['personId']==person and person not in reviewed_people
 assert review['lgaId']==lga and review['legacyIds']==areas and review['formerName']==name and review['sourceUrl']==url and review['checked']=='2026-12-26'
 reviewed_people.add(person);reviewed_names.add(review['name']);expected_current+=current_delta;expected_vacancies+=vacancy_delta
 for layer in ['lga','ward']:
  for row in d[layer]:
   if row['id'] not in areas:continue
   assert not any(x['name']==name for x in row['members'])
   assert any(x['status']=='vacant' and x.get('sourceUrl')==url for x in row['roster'])
   assert any(x.get('sourceId')==review['sourceId'] and any(y['name']==name for y in x['previousRoster']) for x in row['representationHistory'])
assert len(d['ward'])==467 and sum(len(r['members']) for r in d['lga'])==expected_current
assert sum(x['status']=='vacant' for r in d['lga'] for x in r['roster'])==expected_vacancies
verified_replacements={'vic-ward-3030220200423':'Nicola Rooks','vic-ward-3250720240215':'David Thorpe','vic-ward-3520320240215':'Christine Leahy','vic-ward-3370620240215':'Rob Moffatt','vic-ward-3350820200709':'Nikki Kaur','vic-ward-3750620240215':'Kim McAliney'}
for area,name in verified_replacements.items():
 row=next(r for r in d['ward'] if r['id']==area)
 assert row['roster'][0]['name']==name and row['roster'][0]['status']=='current' and row['roster'][0]['checked']=='2026-10-23'
 assert row['roster'][0]['sourceUrl'].startswith('https://')
kinglake=next(r for r in d['ward'] if r['id']=='vic-ward-3550520240528')
assert kinglake['roster'][0]['name']=='Jordyn Princi' and kinglake['roster'][0]['status']=='current'
assert kinglake['roster'][0]['checked']=='2026-10-29' and kinglake['representationHistory'][0]['status']=='vacant'
baird=next(r for r in d['ward'] if r['id']=='vic-ward-3360120151112')
knox=next(r for r in d['lga'] if r['id']=='vic-lga-336')
assert baird['members']==[] and len(knox['members'])==8
assert baird['roster'][0]['name'] is None and baird['roster'][0]['status']=='vacant'
assert baird['roster'][0]['checked']=='2026-10-31'
assert next(r for r in knox['roster'] if r['role']=='Baird Ward')==baird['roster'][0]
assert baird['representationHistory'][0]['previousRoster'][0]['name']=='Peter Lockwood'
assert baird['representationHistory'][0]['endDate']=='2026-10-29'
assert d['scopedRepresentationReview20261031']['changes'][0]['pollingDate'] is None
assert d['retrieved']=='2026-10-02' and d['scopedRepresentationReview']['checked']=='2026-10-23'
for layer,source in [('lga','lga_polygon'),('ward','ward_2024')]:
 raw=(R/f'assets/maps/vic-{layer}.geojson').read_bytes();assert hashlib.sha256(raw).hexdigest()==d['sourceSnapshots'][source]['sha256']
for r in d['lga']:
 if r['kind']=='unincorporated':assert r['statistics'] is None and all(v is None for v in r['sortMetrics'].values());continue
 st=r['statistics'];assert all(isinstance(st[f'erp_{year}'],int) for year in range(2001,2026))
 assert st['erp_2025']-st['erp_2024']==st['erp_change_number_2024_25']
 assert st['natural_increase_2024_25']+st['net_internal_migration_2024_25']+st['net_overseas_migration_2024_25']==st['erp_change_number_2024_25']
 assert all(x['id'].startswith('vic-assembly-') for x in r['overlaps']['assembly'])
assert all(v is None for v in d['finance']['values'].values())
page=(R/'states/vic/map/index.html').read_text(encoding='utf-8');assert page.count('class="vic-local-record"')==554
print('PASS: 79 municipalities, 8 unincorporated areas, 467 ward records, reviewed current councillor/vacancy totals; seven sourced replacements; 1975 annual population values, source hashes, financial nulls and no-JS profiles.')
