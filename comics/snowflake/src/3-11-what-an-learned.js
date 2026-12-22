// size: 1500x2000
// out: comics/snowflake/images/3-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the chapter's ideas in five lines: mask columns, filter rows, read the profile, let files be skipped, know whose role runs.
text('chapter 3',W/2,105,44,'middle',GREY);
text('what an learned',750,200,90);
rect(90,290,1320,860);
highlight(460,972,530,62);
['a policy hides columns or rows, by role','a tag protects every column that carries it','read the profile before you buy a bigger size','data in order means fewer files to read','always ask: whose role runs this?'].forEach((t,i)=>{
  const y=420+i*150;ell(150,y-15,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.6});text(t,190,y,50,'start');});
const gy=1850,s=0.7;
person(420,gy,{s,pose:'point',to:[560,1320],mood:'happy',look:1});
person(1080,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('hoa',350,1650,{side:'left'});cLabel('an',1150,1650);
signature();
