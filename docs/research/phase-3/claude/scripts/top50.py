"""Balanced top-50 from incremental-keywords.csv: country quotas, max 4 per country+service, plural/word-order/stopword variants merged."""
import csv, collections, re, os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
r = list(csv.DictReader(open(os.path.join(B, 'incremental-keywords.csv'), encoding='utf-8')))
STOP = {'in', 'the', 'a', 'for', 'of', 'and', 'to', 'best', 'top'}
def norm(k): return ' '.join(sorted(re.sub(r's\b', '', w) for w in k.split() if w not in STOP))
# Commercial only: buyer_intent high and volume >= 50. Each of the four services gets at least 3 slots
# (landing pages qualify from P2, since new landing-page terms are low volume; most demand is already in the ledger).
key = lambda x: (-int(x['editorial_score_100']), -int(x['volume'] or 0))
ok = lambda x: x['buyer_intent'] == 'high' and int(x['volume'] or 0) >= 50
cand = sorted([x for x in r if x['priority'] in ('P0', 'P1') and ok(x)], key=key)
land = sorted([x for x in r if x['service'] in ('Landing page', 'Lead generation') and x['priority'] in ('P0', 'P1', 'P2') and ok(x)], key=key)[:3]
cand = land + [x for x in cand if x not in land]
quota = {'us': 10, 'uk': 9, 'in': 9, 'ca': 8, 'ae': 7, 'sg': 7}
pick, seen, pc, pcs = [], set(), collections.Counter(), collections.Counter()
for x in cand:
    n = norm(x['keyword'])
    if n in seen or pc[x['db']] >= quota[x['db']] or pcs[(x['db'], x['service'])] >= 4:
        continue
    seen.add(n); pc[x['db']] += 1; pcs[(x['db'], x['service'])] += 1; pick.append(x)
for x in cand:  # second pass without country quotas if short
    if len(pick) >= 50: break
    n = norm(x['keyword'])
    if n not in seen and pcs[(x['db'], x['service'])] < 4:
        seen.add(n); pcs[(x['db'], x['service'])] += 1; pick.append(x)
pick = pick[:50]
assert len(pick) == 50, len(pick)
H = list(r[0].keys())
with open(os.path.join(B, 'top-50-keywords.csv'), 'w', encoding='utf-8', newline='') as f:
    w = csv.writer(f, quoting=csv.QUOTE_ALL); w.writerow(['rank'] + H)
    for i, x in enumerate(pick, 1): w.writerow([i] + [x[h] for h in H])
for i, x in enumerate(pick, 1):
    print(f"| {i} | {x['db'].upper()} | {x['keyword']} | {x['service']} | {x['volume']} | {x['kd']} | {x['cpc_usd']} | {x['editorial_score_100']} | {x['priority']} | {x['recommended_destination']} |")
