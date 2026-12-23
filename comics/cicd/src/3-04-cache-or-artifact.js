// size: 1500x2000
// out: comics/cicd/images/3-04-cache-or-artifact.png
// kit: tools/comic-kit.js
// Reader gets: a cache only saves time and may be gone, and an artifact is how one job hands a file to the next.
cCaption('jobs do not share files. there are two shelves, for two different needs.',130,{size:60,maxW:1200});
const shelf=(y)=>{line(70,y,1430,y,{strokeWidth:4});line(130,y,160,y+40);line(1370,y,1340,y+40);};
text('cache',100,370,56,'start');
rect(90,420,620,130);text('pre-commit-Linux-9b24041d...',400,500,40);shelf(552);
['things i could download again','a changed config file gives a new key','may be empty tomorrow'].forEach((l,i)=>text(l,755,410+i*55,38,'start',GREY));
highlight(90,678,225,66);text('artifact',100,730,56,'start');
cyl(290,775,300,190);text('stays.duckdb',440,900,40);shelf(968);
text('things this run made',755,850,38,'start',GREY);text('kept 90 days by default',755,905,38,'start',GREY);
rect(180,1190,240,100);text('build',300,1255,48);
arrow([[300,1180],[330,1100],[380,1015]]);
text('actions/upload-artifact@v7',370,1350,38);
rect(940,1190,240,100);text('report',1060,1255,48);
arrow([[550,1015],[800,1070],[1020,1178]],{stroke:BLUE,strokeWidth:3.6});
text('actions/download-artifact@v8',1060,1350,38);
text('report needs build, or it starts too early',W/2,1430,42,'middle',GREY);
const gy=1900,s=0.52,head=gy-790*s;
person(250,gy,{s,mood:'happy',look:1});
cBubble('a cache is a favour. an artifact is a delivery.',860,1650,{to:[300,head+20],size:48,maxW:520});
cLabel('an',250-60*s,gy-380*s,{side:'left'});
signature();
