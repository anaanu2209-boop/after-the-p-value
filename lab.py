"""Signals under scrutiny · local analysis of the bundled research snapshot."""
from functools import lru_cache
from pathlib import Path
ROOT = Path(__file__).resolve().parent
import json
@lru_cache(maxsize=18)
def read(name):
    return json.loads((Path(__file__).parent/'data'/(name+'.json')).read_text())

def signals(model,alpha,cutoff):
    info=read('expression')
    rec=info['models'][model]
    rows=[]
    for k in ('raw','bh','bonf'):
        for row in rec['tab']:
            if row['alpha']==alpha/100:
                rows.append(dict(method=k,cutoff=row['cutoff'],alpha=row['alpha'],**row[k]))
    return dict(rows=rows,current=[r for r in rows if r['cutoff']==cutoff],
                grid=rec['grid'],bins=rec['bins'],min_bh=rec['min_bh'],df=rec['df'],
                pairs=info['pairs'],probes=info['probes'],source='GSE27386 · paired human adipose array analysis',
                input_sha256=info['sha256'])

OPTIONS = {
    "signals": {
        "model": [
            "paired",
            "period"
        ],
        "alpha": [
            5,
            1,
            10
        ],
        "cutoff": [
            0,
            0.1,
            0.25,
            0.5
        ]
    }
}
RUNNERS = {"signals": signals}

@lru_cache(maxsize=24)
def run(project,query=()):
    opts = OPTIONS[project]
    if len(dict(query))!=len(query) or set(dict(query))-set(opts):
        raise ValueError('Unexpected or repeated control')
    values = {}
    for key,choices in opts.items():
        raw = dict(query).get(key,str(choices[0]))
        matches = [v for v in choices if str(v)==raw]
        if not matches:
            raise ValueError('Invalid value for '+key)
        values[key] = matches[0]
    result = RUNNERS[project](**values)
    return dict(result,project=project,parameters=values,version='2.0')
