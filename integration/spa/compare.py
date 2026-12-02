#!/usr/bin/env python3
"""Compare public query semantics, excluding optional diagnostics and opaque ids."""
import json, sys
from decimal import Decimal

def normalize(response):
    body = response.get('json', {})
    body.pop('debug', None)
    # Both APIs allow optional empty metadata on ungrouped results.
    if body.get('rowMeta') == []:
        body.pop('rowMeta')
    for col in body.get('columns', []):
        if col['type'] in ('decimal', 'float', 'integer'):
            for row in body.get('rows', []):
                v = row.get(col['id'])
                if v is not None:
                    row[col['id']] = str(Decimal(str(v)).normalize())
    if any(m.get('rollupKind') in ('subtotal', 'total') for m in body.get('rowMeta', [])):
        pairs = sorted(zip(body['rows'], body['rowMeta']), key=lambda p: json.dumps(p, sort_keys=True))
        body['rows'] = [p[0] for p in pairs]
        body['rowMeta'] = [p[1] for p in pairs]
    for series in body.get('graph', {}).get('series', []):
        series.pop('id', None)  # opaque local stable identity
    return response

left, right = [json.load(open(p)) for p in sys.argv[1:3]]
assert len(left) == len(right)
failed = []
for i, (a, b) in enumerate(zip(left, right), 1):
    a, b = normalize(a), normalize(b)
    if a != b:
        failed.append(i)
        print(f'Probe {i} differs:\nPerl: {json.dumps(a, sort_keys=True)}\nReference: {json.dumps(b, sort_keys=True)}')
print(f'{len(left)-len(failed)}/{len(left)} normalized responses match')
sys.exit(bool(failed))
