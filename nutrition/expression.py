"""Aggregate statistical sensitivity of paired human white-adipose expression arrays.
No personal metadata or probe identifiers are exported. Run from the studio.
"""
import csv, gzip, hashlib, io, json, re, sys
from pathlib import Path
from urllib.request import urlopen
import numpy as np
from scipy.stats import t as student, false_discovery_control

url='https://ftp.ncbi.nlm.nih.gov/geo/series/GSE27nnn/GSE27386/matrix/GSE27386_series_matrix.txt.gz'
raw=Path(sys.argv[1]).read_bytes() if len(sys.argv)>1 else urlopen(url,timeout=90).read()
blob=gzip.decompress(raw)
src=csv.reader(io.StringIO(blob.decode('utf-8')),delimiter='\t')
for line in src:
    if not line: continue
    if line[0]=='!Sample_title': titles=line[1:]
    if line[0]=='!Sample_data_processing': assert all('RMA' in x for x in line[1:])
    if line[0]=='ID_REF':
        assert len(line)==len(titles)+1
        break
pairs={}
for j,title in enumerate(titles):
    who,period,arm=re.fullmatch(r'HWAT_(\d+)([ABC])_(FIBRATE|FISHOIL|PLACEBO)',title).groups()
    if arm=='FIBRATE': continue
    person=pairs.setdefault(who,{})
    assert arm not in person
    person[arm]=(j,period)
assert len(pairs)==11 and all(len(p)==2 for p in pairs.values())
arr=np.asarray([l[1:] for l in src if len(l)==len(titles)+1],float)
assert np.isfinite(arr).all() and len(arr)>50000
def group(key):
    idx,period=zip(*(p[key] for p in pairs.values()))
    return arr[:,idx].T,np.array([[int(a=='B'),int(a=='C')] for a in period])
fish,ff=group('FISHOIL')
control,cc=group('PLACEBO')
diff=fish-control
def fit(y,x):
    rank=np.linalg.matrix_rank(x)
    assert rank==x.shape[1]
    coef=np.einsum('ij,jk->ik',np.linalg.pinv(x),y)
    residual=y-np.einsum('ij,jk->ik',x,coef)
    df=len(y)-rank
    scale=np.sqrt(np.sum(residual**2,axis=0)/df*np.linalg.inv(x.T@x)[0,0])
    stat=np.divide(coef[0],scale,out=np.zeros_like(scale),where=scale>0)
    return coef[0],2*student.sf(abs(stat),df)

output=dict(accession='GSE27386',sha256=hashlib.sha256(blob).hexdigest(),pairs=len(pairs),
            probes=len(arr),models={})
for key,X in [('paired',np.ones((11,1))),('period',np.column_stack([np.ones(11),ff-cc]))]:
    effect,p=fit(diff,X)
    bh=false_discovery_control(p,method='bh')
    # Leave out one participant at a time, never one array in isolation.
    loo,loo_p=np.stack([fit(np.delete(diff,i,axis=0),np.delete(X,i,axis=0)) for i in range(11)],axis=1)
    loo_bh=false_discovery_control(loo_p,axis=1,method='bh')
    stable=np.all(np.sign(loo)==np.sign(effect),axis=0)
    bins=np.histogram(p,bins=20,range=(0,1))[0]
    # Raster counts for a volcano plot. Overflow is included in boundary bins.
    counts=np.histogram2d(np.clip(effect,-1,1),np.clip(-np.log10(np.maximum(p,1e-30)),0,6),
                          bins=(60,36),range=((-1,1),(0,6)))[0]
    tab=[]
    for alpha in (.01,.05,.10):
        for cutoff in (0,.1,.25,.5):
            keep=np.abs(effect)>=cutoff
            def record(v,lp,limit):
                stays=stable & np.all((lp<=limit)&(abs(loo)>=cutoff),axis=0)
                return dict(total=int(np.sum(v)),stable=int(np.sum(v&stable)),
                            retained=int(np.sum(v&stays)),
                            positive=int(np.sum(v&(effect>0))))
            tab.append(dict(alpha=alpha,cutoff=cutoff,raw=record(keep&(p<=alpha),loo_p,alpha),
                            bh=record(keep&(bh<=alpha),loo_bh,alpha),
                            bonf=record(keep&(p<=alpha/len(arr)),loo_p,alpha/len(arr))))
    output['models'][key]=dict(bins=bins.tolist(),grid=counts.astype(int).tolist(),tab=tab,
                               min_p=float(p.min()),min_bh=float(bh.min()),df=11-X.shape[1])
    print(key,tab[4],float(bh.min()))
print(output['probes'],output['sha256'])
(Path(__file__).resolve().parents[1]/'data/expression.json').write_text(json.dumps(output,allow_nan=False))
