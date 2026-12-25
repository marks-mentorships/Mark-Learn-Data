// size: 1500x2000
// out: comics/four-data-jobs/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// kit: comics/four-data-jobs/kit.js
// Reader gets: choose the job by the work you like: running pipelines, putting tables in order, answering questions, or predicting. Start with one small project.
cCaption('no job here is the best one.\nwhich work do you like?',120,{size:62});
[[fRaw,'data engineer','programs that move data while you sleep.','load one public data set, every night.'],
 [fClean,'analytics engineer','order, clear names and clear rules.','turn three messy tables into one clean one.'],
 [fChart,'data analyst','questions, and the people who ask them.','answer one question with one chart.'],
 [fGuess,'data scientist','statistics, and testing your own guesses.','make guesses, wait, count the right ones.']].forEach(([f,n,a,b],i)=>{const y=275+i*335;
  rect(60,y,1380,305,{strokeWidth:3.2});f(230,y+158);text(n,430,y+60,52,'start');
  text('take this job when you like',430,y+118,40,'start',GREY);text(a,430,y+167,46,'start');
  text('a first project',430,y+222,40,'start',GREY);text(b,430,y+272,46,'start');});
const gy=1930,s=0.38,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});
cBubble('first learn SQL and python.\nall four jobs use them.',760,1775,{to:[208,head+50],size:48,maxW:760});
cLabel('an',205,gy-70);
signature();
