# Data provenance

- GEO [matrix](https://ftp.ncbi.nlm.nih.gov/geo/series/GSE27nnn/GSE27386/matrix/GSE27386_series_matrix.txt.gz), decompressed SHA-256 266fbd8df58a878c6e6d946778735576005f64054bf3530785de7d1320fcf7a5. Alternatively supply a downloaded gzip file to both `python nutrition/expression.py FILE.gz` and `Rscript nutrition/check.R FILE.gz`. Use it locally, following repository terms. The released nutrition JSON contains only aggregate results. The R script confirms raw and BH counts and minimum adjusted p-values. The grade of evidence for an individual biomarker remains undetermined.

Keep the original snapshot when regenerating results. Run the procedures in the repository README in a separate copy.
