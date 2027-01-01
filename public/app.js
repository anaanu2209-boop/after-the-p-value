const paper = {
  "id": "007",
  "code": "S",
  "folder": "nutrition-gene-stats",
  "field": "Biostatistics · Transcriptomics",
  "title": "Signals under scrutiny",
  "question": "Which conclusions survive when a small crossover study measures thousands of RNA signals at once?",
  "dataset": "GSE27386",
  "sample": "11 paired participants",
  "method": "Multiplicity audit",
  "map": [
    [
      "references",
      "Evidence",
      "Human adipose arrays"
    ],
    [
      "knowledge",
      "Method",
      "Paired differences and multiplicity"
    ],
    [
      "poc",
      "Experiment",
      "Change period assumptions"
    ],
    [
      "idea",
      "Decision",
      "Separate screens from discoveries"
    ],
    [
      "thesis",
      "Test",
      "Independent cohort replication"
    ],
    [
      "future",
      "Remaining gap",
      "Carryover and small samples"
    ]
  ],
  "idea": [
    [
      "A real-data stress test",
      "A nutrition platform can show a large number of apparent RNA differences after a small dietary intervention. Here we evaluate how study design and multiple testing change that summary, using public measurements [S1]."
    ],
    [
      "The pilot finding",
      "At the 5% raw threshold, the paired model selected 1,921 probe sets. Accounting for possible period effects gave 3,159. Both yielded zero Benjamini–Hochberg discoveries at 5%. A count of raw screens would support a very different story. Zero adjusted discoveries does not establish zero biological effects."
    ],
    [
      "Applied gap",
      "Could a standard reporting audit help analysts distinguish exploratory signals from independently reproducible findings? The primary contribution proposed is an evaluation of reporting reliability in small crossover datasets, rather than a new multiple-testing procedure."
    ],
    [
      "Scope",
      "These are historical measurements of human white adipose tissue following fish oil versus placebo. No whole-salmon, genetic-variant, protein, disease or individual-response prediction follows from this contrast."
    ]
  ],
  "thesis": [
    [
      "MSc · Reproducibility of nutritional transcriptome summaries",
      "Compare naive threshold summaries with reports that include paired design, adjusted results, stability and explicit abstention. Hypothesis: the richer display reduces unsupported replication claims by at least 10 points in a blinded analyst study with no more than a 10% increase in median review time."
    ],
    [
      "Analysis unit and comparators",
      "Use published human crossover studies, grouped by trial. Define unsupported claims with an expert panel blind to the tool. Compare paired ordinary tests, period sensitivity, moderated models [S3] and prespecified multiplicity rules [S2]. Hold out entire trials and separate assay platforms."
    ],
    [
      "Evaluation",
      "Primary endpoint is the proportion of trial reports judged to overstate replication. Counterbalance report order. Fit a crossed reviewer and study model, and bootstrap by trial as a sensitivity check. Estimate power using pilot disagreement rates and cluster correlation. Require 80% power before a confirmatory study. Report attrition and abstentions."
    ],
    [
      "PhD · Calibration across small intervention studies",
      "Develop uncertainty-aware summaries of between-study reproducibility under correlated tests, unbalanced availability and platform heterogeneity. Test with negative controls, independent datasets and structured simulations. A related question is when the data are too sparse to estimate a transportable effect."
    ],
    [
      "24 months",
      "Months 1–6 replicate the audit. Months 7–12 select comparable trials and a moderated-model baseline. Months 13–18 conduct a preregistered evaluation after required approvals. Months 19–24 externally validate, publish software and report null results."
    ]
  ],
  "knowledge": [
    [
      "Data and contrast",
      "The GSE27386 matrix [S1] contains 33 processed arrays. Match participants by the numeric field of the sample title. Retain 11 fish-oil and 11 placebo observations. Omit the third arm. The series title mentions several tissues, but this matrix contains white adipose tissue."
    ],
    [
      "Two estimators",
      "For each probe set regress fish oil minus placebo on an intercept. This gives the paired t test with 10 residual degrees of freedom. Sensitivity adds differences in two indicators for the B and C sample suffixes, assuming they encode periods. That fit has eight residual degrees of freedom. Verify period labels from a protocol before interpreting it. Carryover is unresolved [S4]."
    ],
    [
      "Multiplicity and stability",
      "Compute two-sided t probabilities on the supplied RMA scale. Apply Benjamini–Hochberg [S2] or Bonferroni to all 54,675 tests, then apply an optional effect filter. A subsequent subset does not inherit automatic FDR control. Sign stable means all 11 deletions kept direction. Retained additionally requires the same error and effect screens in every deletion. These deletions overlap."
    ],
    [
      "Reading the figures",
      "Each volcano tile counts probe sets. The horizontal axis is the mean difference or adjusted intercept. The vertical axis is minus log10 raw p. Values beyond ±1 and six vertical units are pooled at the edges. The histogram uses 20 equal bins. Probe sets need not map one-to-one to genes."
    ],
    [
      "Reproducibility and privacy",
      "Python computes aggregate histograms, filters and counts. An independent R QR fit checks the two default screens. No sample identifiers, genotypes or individual expression arrays are served. Results are secondary, exploratory analyses, not the original investigators’ conclusions."
    ]
  ],
  "future": [
    [
      "01 · Verify the design",
      "Confirm sequence, washout, calendar period, carryover assumptions and missing-array handling against the trial documentation. Keep the unadjusted paired model primary until then."
    ],
    [
      "02 · Challenge inference",
      "Compare ordinary and moderated variance estimates, account for correlated probes and test the error rate in design-matched simulations. Prespecify the tested family."
    ],
    [
      "03 · Validate outside the pilot",
      "Repeat on eligible independent human studies with consistent tissue, formulation and timing. Report why incompatible studies were excluded. Never rank foods or make patient recommendations from these screens."
    ]
  ],
  "refs": [
    [
      "NCBI GEO · GSE27386",
      "Fish oil and placebo · human white adipose tissue",
      "https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE27386",
      "The series matrix is adipose tissue. The umbrella study mentions additional tissues."
    ],
    [
      "Benjamini & Hochberg · 1995",
      "Controlling the False Discovery Rate",
      "https://doi.org/10.1111/j.2517-6161.1995.tb02031.x",
      "Multiple testing procedure and assumptions."
    ],
    [
      "Ritchie et al. · 2015",
      "limma powers differential expression analyses",
      "https://pubmed.ncbi.nlm.nih.gov/25605792/",
      "Moderated models are a proposed sensitivity comparison, not run in this pilot."
    ],
    [
      "Wellek & Blettner · 2012",
      "On the proper use of the crossover design in clinical trials",
      "https://pubmed.ncbi.nlm.nih.gov/22567063/",
      "Period and carryover considerations."
    ],
    [
      "Dragsted et al. · 2018",
      "Validation of biomarkers of food intake",
      "https://pubmed.ncbi.nlm.nih.gov/29861790/",
      "Framework for evaluating candidate intake markers. Exposure does not imply efficacy."
    ]
  ]
}
const main=document.querySelector('main')
const id = 'signals'
const page = location.pathname.split('/')[2] || 'idea'
const tabs={idea:'Idea',poc:'Working POC',thesis:'Thesis proposal',references:'References',knowledge:'Knowledge',future:'Future work'}
const pct=(n,d=1)=>(n*100).toFixed(d)+'%', num=n=>Math.round(n).toLocaleString('en-US')
const link=(slug,key,text)=>`<a href="/${slug}/${key}">${text}</a>`

const btn=(href,label)=>`<a class="btn" href="${href}">${label} <span>↗</span></a>`
const title=(kicker,heading,subtitle)=>`<section class="intro"><div class="eyebrow">${kicker}</div><h1>${heading}</h1><p>${subtitle}</p></section>`
const select=(n,vals)=>`<select id="${n}" name="${n}">${vals.map(v=>`<option value="${v[0]}">${v[1]}</option>`).join('')}</select>`
const refs=s=>s.replace(/([FBGTCNS])(\d+)/g,(_,a,b)=>`<a class="cite" href="/${id}/references#${a+b}">${a+b}</a>`)
function map(){
  document.title=paper.title+' · Knowledge map'
  main.className=id
  main.innerHTML=title(paper.title,'Knowledge map',paper.question)+
    '<section class="branches"><article>'+paper.map.map(([route,label,detail])=>
      link(id,route,'<small>'+label+'</small>'+detail+' <span>↗</span>')).join('')+'</article></section>'
 }
function project(){
 document.title=paper.title+' · '+tabs[page]+' | Anushka'
 main.className=id
 main.innerHTML=`<section class="mast"><div><div class="eyebrow"><a href="/">Overview</a> / ${paper.id} &nbsp; · &nbsp; ${paper.field}</div><h1>${paper.title}</h1><p>${paper.question}</p></div>
 ${page==='poc'?'<button id="download" disabled>Download results ↓</button>':btn('/'+id+'/poc','Open experiment')}</section>
 <nav class="tabs" aria-label="Project">${Object.entries(tabs).map(([k,t])=>`<a href="/${id}/${k}" ${k===page?'aria-current="page"':''}>${t}</a>`).join('')}</nav><div id="panel"></div>`
 const panel=document.querySelector('#panel')
 if(page==='poc') return experiment(panel)
 const isRefs=page==='references'
 const sections=isRefs?paper.refs:paper[page]
 panel.innerHTML=`<div class="reading"><aside><div class="eyebrow">${paper.id} / ${tabs[page]}</div>
 <h2>${isRefs?sections.length+' sources':paper.method}</h2><p>${isRefs?'Targeted literature review, 31 Dec 2026. Follow links for the original work.':'Research pilot · '+paper.folder+' · '+paper.sample}</p>
 <button id="print">Print / save PDF</button></aside><div>
 ${sections.map(([a,b,c,d],i)=>isRefs?`<section class="ref" id="${paper.code+(i+1)}"><small>[${paper.code+(i+1)}] &nbsp; ${a}</small><h3><a href="${c}" target="_blank" rel="noopener">${b} ↗</a></h3><p>${d}</p><span class="printurl">${c}</span></section>`:`<section><h3>${a}</h3><p>${refs(b)}</p></section>`).join('')}
 <div class="actions">${btn('/'+id+'/poc','Run the pilot')}${link(id,page==='future'?'idea':Object.keys(tabs)[Object.keys(tabs).indexOf(page)+1],'Continue →')}</div></div></div>`
 document.querySelector('#print').onclick=()=>window.print()
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
const controls={"signals":[["model","Analysis",[["paired","Paired"],["period","Period sensitivity"]]],["alpha","Error threshold",[[5,"5%"],[1,"1%"],[10,"10%"]]],["cutoff","Minimum |difference|",[[0,"None"],[0.1,"0.10"],[0.25,"0.25"],[0.5,"0.50"]]]]}
async function experiment(panel){
 const search=new URLSearchParams(location.search)
 panel.innerHTML=`<form>${controls[id].map(([n,t,v])=>`<label>${t}${select(n,v)}</label>`).join('')}<button type="reset">Reset</button></form>
 <div id="out" aria-live="polite"></div>`
 const form=panel.querySelector('form'),out=panel.querySelector('#out'),down=document.querySelector('#download')
 for(const el of form.querySelectorAll('select'))if([...el.options].some(o=>o.value===search.get(el.name)))el.value=search.get(el.name)
 let request=0
 async function update(){
  const ticket=++request,q=new URLSearchParams(new FormData(form))
  down.disabled=true
  out.innerHTML='<p>Computing the comparison…</p>'
  try{
   const res=await fetch('/api/'+id+'?'+q)
   if(!res.ok)throw Error('API error')
   const data=await res.json()
   if(ticket!==request)return
   history.replaceState(null,'','?'+q)
   out.innerHTML=nutritionPanel(data,{metrics,figure,table,pct})+
   `<div class="actions"><button id="csv">Export rows · CSV ↓</button>${link(id,'knowledge','Methods and assumptions →')}</div>`
   const view=out.querySelector('#view')
   const redraw=()=>nutritionChart(data,view.value)
   view.onchange=redraw
   redraw()
   down.disabled=false
   down.onclick=()=>download(JSON.stringify(data,null,2),'json')
   out.querySelector('#csv').onclick=()=>{
    const keys=Object.keys(data.rows[0])
    const csv=v=>typeof v==='string'?'"'+v.replaceAll('"','""')+'"':v??''
    download([keys.join(','),...data.rows.map(r=>keys.map(k=>csv(r[k])).join(','))].join('\n'),'csv')
   }
  }catch(e){if(ticket===request)out.innerHTML='<p role="alert">Could not load this run. Check the local container and retry.</p>';console.error(e)}
 }
 form.onchange=update
 form.onreset=()=>setTimeout(update,0)
 await update()
}
function download(s,ext){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([s],{type:ext==='json'?'application/json':'text/csv'}))
 a.download=paper.folder+'-'+id+'.'+ext
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
const metrics=items=>`<div class="metrics">${items.map(([name,value,sub])=>`<div><small>${name}</small><strong>${value}</strong><span>${sub}</span></div>`).join('')}</div>`
const figure=(heading,options)=>`<section class="figure"><div class="fighead"><h2>${heading}</h2><label>View ${select("view",options)}</label></div><div id="plot"></div></section>`
const table=(summary,cols,rows)=>`<details open><summary>${summary}</summary><div class="scroll"><table><thead><tr>${cols.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table></div></details>`

function nutritionPanel(d,{metrics,figure,table}){
 const p=d.parameters
 const [raw,bh,bonf]=d.current
 return metrics([['Pairs',d.pairs,'White adipose tissue'],['Raw screens',raw.total,'Of '+d.probes.toLocaleString()+' probe sets'],['BH discoveries',bh.total,'Min adjusted p '+d.min_bh.toFixed(3)],['Bonferroni',bonf.total,'Family-wise screen']])+
 figure('Fish oil vs placebo',[['volcano','Volcano density'],['hist','P-value histogram']])+
 '<aside class="notice"><b>Stability</b> '+raw.retained+' of '+raw.total+' raw screens retain direction and pass both filters in every leave-one-participant-out fit. These fits overlap. All probes enter each correction before effect filtering.</aside>'+
 table('Current analysis · '+d.df+' residual degrees of freedom',['Rule','Selected','Positive','Sign stable','Retained in all 11'],d.current.map(r=>[r.method.toUpperCase(),r.total,r.positive,r.stable,r.retained]))+
 '<p class="note">RMA units. Probe sets can overlap genes. Zero discoveries cannot establish absence of a response. This dataset measured a supplement, not salmon. <a href="/signals/references">Sources ↗</a></p>'
}
function nutritionChart(d,view){
 const box=document.querySelector('#plot'),p=d.parameters
 let svg='',info,n,start=0
  const hist=view==='hist'
  n=hist?20:60
  start=hist?0:30
  const max=Math.max(...(hist?d.bins:d.grid.flat()))
  const Y=v=>250-220*v/(hist?max:6)
  if(hist){
    d.bins.forEach((c,i)=>{svg+='<rect x="'+(66+i*30)+'" y="'+Y(c)+'" width="28" height="'+(250-Y(c))+'" fill="#136c67"/>'})
    info=i=>'p '+(i/20).toFixed(2)+' to '+((i+1)/20).toFixed(2)+' · '+d.bins[i]+' probe sets'
  }else{
    d.grid.forEach((row,i)=>row.forEach((c,j)=>{if(c)svg+='<rect x="'+(65+10*i)+'" y="'+Y((j+1)/6)+'" width="10" height="6.2" fill="#405ba0" opacity="'+(.19+.81*Math.log1p(c)/Math.log1p(max))+'"/>'}))
    svg+='<path stroke="#b24c17" stroke-dasharray="5 4" d="M65 '+Y(-Math.log10(p.alpha/100))+'H665"/>'
    for(const sign of [-1,1])svg+='<path stroke="#45545c" stroke-dasharray="3 4" d="M'+(365+300*sign*p.cutoff)+' 30V250"/>'
    info=i=>'Difference bin near '+((i+.5)/30-1).toFixed(2)+' · '+d.grid[i].reduce((a,b)=>a+b,0)+' probe sets'
  }
  for(let i=0;i<=4;i++)svg+='<text x="'+(65+150*i)+'" y="274" text-anchor="middle">'+(hist?i/4:i/2-1)+'</text><text x="58" y="'+(254-55*i)+'" text-anchor="end">'+(hist?Math.round(max*i/4):i*1.5)+'</text>'
  svg='<svg class="chart" role="img" aria-label="'+view+'" viewBox="0 0 700 290">'+svg+'<line id="probe" stroke="#a1480c" y1="30" y2="250"/></svg><p class="axis">'+(hist?'Raw p-value · count per 0.05 bin':'Mean difference vs −log₁₀(raw p) · darker bins contain more probes. Orange line marks the raw threshold. Extremes pooled at edges.')+'</p>'
 box.innerHTML=svg+'<input aria-label="Inspect evidence" type="range" min="0" max="'+(n-1)+'"><output></output>'
 const range=box.querySelector('input')
 range.value=start
 range.oninput=()=>{
  const i=Number(range.value)
  box.querySelector('output').textContent=info(i)
  for(const attr of ['x1','x2'])box.querySelector('#probe').setAttribute(attr,65+600*(i+.5)/n)
 }
 range.oninput()
}

document.querySelector('header nav a[href="'+(location.pathname==='/map'?'/map':'/')+'"]').setAttribute('aria-current','page')
if(location.pathname==='/map')map()
else project()
