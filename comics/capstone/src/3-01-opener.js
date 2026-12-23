// size: 1500x2000
// out: comics/capstone/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 3 defines revenue once, tests it, and loads it day after day.
cChapter('chapter 3','one number, every day','the tables are built.\nnow somebody has to guard them');
// calendar pages
[['1',130],['2',370],['3',610],['...',850],['31',1180]].forEach(([n,x])=>{
  if(n==='...'){text(n,x+40,1060,70);return;}
  rect(x,950,180,180);line(x,995,x+180,995);line(x+45,935,x+45,965,{strokeWidth:6});line(x+135,935,x+135,965,{strokeWidth:6});
  text(n,x+90,1095,70);});
// gate
rect(520,1330,36,190);rect(944,1330,36,190);rect(520,1280,460,70,{fill:'#fff',fillStyle:'solid'});text('tests',625,1332,52);
arrow([[750,1160],[744,1300],[750,1440],[750,1575]],{stroke:BLUE,strokeWidth:3.8});
rect(400,1600,700,240,{strokeWidth:5});text('revenue',750,1750,90);
signature();
