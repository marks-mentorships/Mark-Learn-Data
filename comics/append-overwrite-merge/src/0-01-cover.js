// size: 1500x2000
// out: comics/append-overwrite-merge/images/0-01-cover.png
// kit: tools/comic-kit.js
// kit: comics/append-overwrite-merge/kit.js
// Reader gets: the same job ran twice. An append adds the rows again, and an overwrite or a merge leaves the table as it was after the first run.
text('append,',W/2,190,125);text('overwrite, merge',W/2,330,125);
text('what if the same job runs twice?',W/2,440,56);
const fl=1620;
// append: the pile has grown
pile(85,fl,340,130,[['43'],['44'],['43'],['44']],{mark:2,size:76});
person(255,fl-528,{s:0.64,mood:'unsure',look:1});
// overwrite: the box of one day
dayBox(580,1244,340,376,'4 january',[['43'],['44']],{ch:120,size:76,lab:54,m:22});
// merge: one slot per id
rack(1085,1300,340,160,[['43','43'],['44','44']],{size:56,vsize:76,tab:100});
[[255,'append'],[750,'overwrite'],[1255,'merge']].forEach(([x,t])=>text(t,x,1735,80));
signature();
