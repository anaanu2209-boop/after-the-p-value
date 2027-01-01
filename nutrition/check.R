# Independent check of aggregate counts via R QR decomposition.
con <- gzfile(commandArgs(trailingOnly=TRUE)[1],"rt")
lines <- readLines(con)
close(con)
title <- strsplit(gsub('"','',grep("^!Sample_title",lines,value=TRUE)),"\t")[[1]][-1]
m <- as.matrix(read.delim(text=lines[(grep("^!series_matrix_table_begin",lines)+1):(grep("^!series_matrix_table_end",lines)-1)],row.names=1,check.names=FALSE))
pick <- function(arm) {
  idx <- grep(arm,title)
  idx[order(sub("HWAT_([0-9]+).*","\\1",title[idx]))]
}
a <- pick("FISHOIL")
b <- pick("PLACEBO")
stopifnot(length(a)==11,all(substr(title[a],1,7)==substr(title[b],1,7)),nrow(m)==54675)
d <- t(m[,a]-m[,b])
period <- model.matrix(~factor(substr(title,8,8)))[,-1]
for(adjust in c(FALSE,TRUE)){
  design <- matrix(1,length(a),1)
  if(adjust)design <- cbind(design,period[a,]-period[b,])
  model <- lm.fit(design,d)
  df <- model$df.residual
  se <- sqrt(colSums(model$residuals^2)/df*chol2inv(qr.R(model$qr))[1,1])
  p <- 2*pt(-abs(model$coefficients[1,]/se),df)
  print(c(raw=sum(p<=.05),BH=sum(p.adjust(p,"BH")<=.05),minBH=min(p.adjust(p,"BH"))))
}
