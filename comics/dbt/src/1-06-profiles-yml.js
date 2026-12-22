// size: 1500x2000
// out: comics/dbt/images/1-06-profiles-yml.png
// kit: tools/comic-kit.js
// Reader gets: `profiles.yml` tells dbt which warehouse to connect to, and `dbt debug` checks that the connection works.
cCaption('the project says what to build. profiles.yml says where.',140,{size:62,maxW:1200});
const a=frame(60,270,800,530,'editor','profiles.yml');
lines(['dbt_project:','  target: dev','  outputs:','    dev:','      type: duckdb','      path: ../database/dev.duckdb','      threads: 4'],90,a+58,40,62);
arrow([[755,a+360],[880,a+320],[1010,500]],{stroke:BLUE,strokeWidth:3.6});
cyl(1025,370,340,330);text('dev.duckdb',1195,575,44);
lines(['a practice warehouse','in one file'],1195,765,40,50,'middle',GREY);
highlight(100,1030,385,58);
const b=frame(60,830,1000,270,'terminal');
lines(['$ dbt debug','Connection test: [OK connection ok]','All checks passed!'],110,b+60,42,58);
const gy=1890,s=0.48,head=gy-790*s;
person(250,gy,{s,pose:'rest',mood:'neutral',look:1});
person(1250,gy,{s,pose:'rest',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('never put real passwords in git. here it\u2019s just a file path.',390,1280,{to:[255,head],size:42,maxW:500});
cBubble('when something breaks, dbt debug comes first.',1110,1280,{to:[1245,head],size:42,maxW:460});
cLabel('tuan',250-70*s,gy-380*s,{side:'left'});
cLabel('an',1250+70*s,gy-380*s);
signature();
