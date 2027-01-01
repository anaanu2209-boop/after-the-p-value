# Signals under scrutiny · Research record

Which conclusions survive when a small crossover study measures thousands of RNA signals at once?

## Knowledge map

- [Evidence](http://127.0.0.1:8777/signals/references) — Human adipose arrays
- [Method](http://127.0.0.1:8777/signals/knowledge) — Paired differences and multiplicity
- [Experiment](http://127.0.0.1:8777/signals/poc) — Change period assumptions
- [Decision](http://127.0.0.1:8777/signals/idea) — Separate screens from discoveries
- [Test](http://127.0.0.1:8777/signals/thesis) — Independent cohort replication
- [Remaining gap](http://127.0.0.1:8777/signals/future) — Carryover and small samples

## Idea

### A real-data stress test

A nutrition platform can show a large number of apparent RNA differences after a small dietary intervention. Here we evaluate how study design and multiple testing change that summary, using public measurements [S1].

### The pilot finding

At the 5% raw threshold, the paired model selected 1,921 probe sets. Accounting for possible period effects gave 3,159. Both yielded zero Benjamini–Hochberg discoveries at 5%. A count of raw screens would support a very different story. Zero adjusted discoveries does not establish zero biological effects.

### Applied gap

Could a standard reporting audit help analysts distinguish exploratory signals from independently reproducible findings? The primary contribution proposed is an evaluation of reporting reliability in small crossover datasets, rather than a new multiple-testing procedure.

### Scope

These are historical measurements of human white adipose tissue following fish oil versus placebo. No whole-salmon, genetic-variant, protein, disease or individual-response prediction follows from this contrast.

## Thesis proposal

### MSc · Reproducibility of nutritional transcriptome summaries

Compare naive threshold summaries with reports that include paired design, adjusted results, stability and explicit abstention. Hypothesis: the richer display reduces unsupported replication claims by at least 10 points in a blinded analyst study with no more than a 10% increase in median review time.

### Analysis unit and comparators

Use published human crossover studies, grouped by trial. Define unsupported claims with an expert panel blind to the tool. Compare paired ordinary tests, period sensitivity, moderated models [S3] and prespecified multiplicity rules [S2]. Hold out entire trials and separate assay platforms.

### Evaluation

Primary endpoint is the proportion of trial reports judged to overstate replication. Counterbalance report order. Fit a crossed reviewer and study model, and bootstrap by trial as a sensitivity check. Estimate power using pilot disagreement rates and cluster correlation. Require 80% power before a confirmatory study. Report attrition and abstentions.

### PhD · Calibration across small intervention studies

Develop uncertainty-aware summaries of between-study reproducibility under correlated tests, unbalanced availability and platform heterogeneity. Test with negative controls, independent datasets and structured simulations. A related question is when the data are too sparse to estimate a transportable effect.

### 24 months

Months 1–6 replicate the audit. Months 7–12 select comparable trials and a moderated-model baseline. Months 13–18 conduct a preregistered evaluation after required approvals. Months 19–24 externally validate, publish software and report null results.

## Methods and assumptions

### Data and contrast

The GSE27386 matrix [S1] contains 33 processed arrays. Match participants by the numeric field of the sample title. Retain 11 fish-oil and 11 placebo observations. Omit the third arm. The series title mentions several tissues, but this matrix contains white adipose tissue.

### Two estimators

For each probe set regress fish oil minus placebo on an intercept. This gives the paired t test with 10 residual degrees of freedom. Sensitivity adds differences in two indicators for the B and C sample suffixes, assuming they encode periods. That fit has eight residual degrees of freedom. Verify period labels from a protocol before interpreting it. Carryover is unresolved [S4].

### Multiplicity and stability

Compute two-sided t probabilities on the supplied RMA scale. Apply Benjamini–Hochberg [S2] or Bonferroni to all 54,675 tests, then apply an optional effect filter. A subsequent subset does not inherit automatic FDR control. Sign stable means all 11 deletions kept direction. Retained additionally requires the same error and effect screens in every deletion. These deletions overlap.

### Reading the figures

Each volcano tile counts probe sets. The horizontal axis is the mean difference or adjusted intercept. The vertical axis is minus log10 raw p. Values beyond ±1 and six vertical units are pooled at the edges. The histogram uses 20 equal bins. Probe sets need not map one-to-one to genes.

### Reproducibility and privacy

Python computes aggregate histograms, filters and counts. An independent R QR fit checks the two default screens. No sample identifiers, genotypes or individual expression arrays are served. Results are secondary, exploratory analyses, not the original investigators’ conclusions.

## Future work

### 01 · Verify the design

Confirm sequence, washout, calendar period, carryover assumptions and missing-array handling against the trial documentation. Keep the unadjusted paired model primary until then.

### 02 · Challenge inference

Compare ordinary and moderated variance estimates, account for correlated probes and test the error rate in design-matched simulations. Prespecify the tested family.

### 03 · Validate outside the pilot

Repeat on eligible independent human studies with consistent tissue, formulation and timing. Report why incompatible studies were excluded. Never rank foods or make patient recommendations from these screens.

## Evidence review · 2026-12-31

Roadmap pp. 25–26. [GEO](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE27386) and [BH](https://doi.org/10.1111/j.2517-6161.1995.tb02031.x)

Paired and possible period-adjusted counts differ. Neither yielded discoveries at BH 0.05. This is an exploratory analysis of adipose tissue after a supplement. Verify design assumptions before publication.

The private roadmap supplied questions. Pages 18–24 include simulated values that cannot support empirical claims.

Targeted search, 31 December 2026. Queries included the following exact strings. We screened primary records, abstracts, repository metadata and methods documentation for relevance and contradictory findings. This is not a systematic review. Full-text quality appraisal, forward citations and a new novelty search are required before manuscript submission.

- site:ncbi.nlm.nih.gov/geo salmon intervention fish diet gene expression PBMC human fish oil randomized microarray nutrition GEO
- site:pubmed.ncbi.nlm.nih.gov limma powers differential expression 2015
- Benjamini Hochberg controlling false discovery rate 1995 doi

This targeted review is preliminary. Repeat the literature search, document exclusions and confirm data rights before claiming novelty or preparing a submission.

## References

- **S1** · NCBI GEO · GSE27386. [Fish oil and placebo · human white adipose tissue](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE27386). The series matrix is adipose tissue. The umbrella study mentions additional tissues.
- **S2** · Benjamini & Hochberg · 1995. [Controlling the False Discovery Rate](https://doi.org/10.1111/j.2517-6161.1995.tb02031.x). Multiple testing procedure and assumptions.
- **S3** · Ritchie et al. · 2015. [limma powers differential expression analyses](https://pubmed.ncbi.nlm.nih.gov/25605792/). Moderated models are a proposed sensitivity comparison, not run in this pilot.
- **S4** · Wellek & Blettner · 2012. [On the proper use of the crossover design in clinical trials](https://pubmed.ncbi.nlm.nih.gov/22567063/). Period and carryover considerations.
- **S5** · Dragsted et al. · 2018. [Validation of biomarkers of food intake](https://pubmed.ncbi.nlm.nih.gov/29861790/). Framework for evaluating candidate intake markers. Exposure does not imply efficacy.
