// size: 1500x2000
// out: comics/dbt/images/1-05-dbt-init.png
// kit: tools/comic-kit.js
// Reader gets: `dbt init` makes the project folder once, with a fixed place for each kind of file.
cCaption('an installs dbt core, the free command-line version, and starts a project',140,{size:56,maxW:1400});
const a=frame(80,320,1340,230,'terminal');
lines(['$ dbt init dbt_project','Your new dbt project "dbt_project" was created!'],120,a+60,44,62);
highlight(160,742,200,62);
text('dbt_project/',100,640,44,'start');
[['dbt_project.yml','settings'],['models/','your selects'],['seeds/','small csv files'],['tests/','checks'],['macros/','reusable sql'],['snapshots/','history'],['analyses/','one-off queries']].forEach(([f,n],i)=>{
  const y=710+i*80;line(120,y-14,165,y-14,{strokeWidth:2.4});text(f,180,y,44,'start');text(n,590,y,44,'start',GREY);});
line(120,655,120,1176,{strokeWidth:2.4});
const gy=1890,s=0.55,head=gy-790*s;
person(1200,gy,{s,pose:'think',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('every dbt project has the same folders. good, i can\u2019t get lost.',500,1420,{to:[1145,head+5],size:44,maxW:560});
cBubble('i will live in models/.',1150,1000,{to:[1200,head],size:46,maxW:300,think:true});
cLabel('an',1200+70*s,gy-380*s);
signature();
