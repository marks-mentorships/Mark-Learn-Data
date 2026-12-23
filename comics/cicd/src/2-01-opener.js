// size: 1500x2000
// out: comics/cicd/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 2 is about tests that can fail, and a workflow that runs them on a fresh machine for every change.
cChapter('chapter 2','let a clean machine check it','tests that can fail, and a robot that runs them');
// an's laptop, with stickers, papers and crumbs
rect(150,1140,420,290,{strokeWidth:3.4});rect(175,1165,370,240,{strokeWidth:2});
line(150,1430,90,1500);line(570,1430,630,1500);line(90,1500,630,1500,{strokeWidth:3.4});
ell(230,1215,70,70,{strokeWidth:2.4});rect(440,1330,80,52,{strokeWidth:2.4});ell(490,1230,54,40,{strokeWidth:2.4});
curve([[215,1215],[230,1232],[248,1212]],{strokeWidth:2});
[[70,1300,100,130],[590,1260,90,120],[110,1540,150,80],[480,1530,110,90]].forEach(([x,y,w,h])=>{rect(x,y,w,h,{strokeWidth:2.2,fill:'#fff',fillStyle:'solid'});[0.3,0.5,0.7].forEach(f=>line(x+14,y+h*f,x+w-18,y+h*f,{strokeWidth:1.4}));});
[[300,1545],[330,1575],[365,1540],[400,1590],[425,1555],[290,1600],[640,1530],[665,1560]].forEach(([x,y])=>ell(x,y,13,10,{strokeWidth:2}));
// the new, empty machine
rect(1000,1150,350,400,{strokeWidth:3.4});line(1040,1500,1120,1500);ell(1300,1500,26,26);
rect(1250,1090,120,70,{fill:'#fff',fillStyle:'solid'});text('new',1310,1142,48);
arrow([[710,1340],[985,1340]],{stroke:BLUE,strokeWidth:4});text('my change',845,1300,48,'middle',BLUE);
signature();
