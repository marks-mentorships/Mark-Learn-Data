// size: 1500x2000
// out: comics/dbt/images/4-07-pull-request.png
// kit: tools/comic-kit.js
// Reader gets: a change goes through a pull request, where a separate build tests it and a person reviews it before it reaches production.
cCaption('nobody changes production alone.\nnot even an.',140,{size:64});
const box=(x,y,wd,ls)=>{rect(x,y,wd,170);ls.forEach((l,i)=>text(l,x+wd/2,y+(ls.length>1?72:100)+i*58,44));};
highlight(990,458,420,130);
box(80,430,300,['branch']);box(500,430,340,['pull request']);box(960,430,480,['dbt build in a test','schema (dbt_pr_142)']);
arrow([[390,515],[440,510],[490,515]]);arrow([[850,515],[900,510],[950,515]]);
// check mark on the test build
line(1370,400,1395,428,{strokeWidth:5});line(1395,428,1455,355,{strokeWidth:5});
text('a copy only for this change.',1200,660,40,'middle',GREY);text('real tables stay untouched.',1200,712,40,'middle',GREY);
arrow([[1200,740],[1220,800],[1200,860]]);
box(980,870,440,['tuan reviews']);box(500,870,360,['merge to main']);
arrow([[970,955],[920,950],[870,955]]);
arrow([[490,955],[440,950],[390,955]],{stroke:BLUE,strokeWidth:3.4});
cyl(110,830,260,260);text('prod',240,1000,50);
const gy=1920,s=0.5,head=gy-790*s;
person(330,gy,{s,pose:'rest',mood:'happy',look:1});
person(1170,gy,{s,pose:'think',mood:'neutral',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('all tests are green on my copy. can you look?',385,1270,{to:[325,head],size:46,maxW:500});
cBubble('i read it. one question about the join, then we merge.',1095,1270,{to:[1170,head],size:46,maxW:520});
cLabel('an',330-70*s,gy-380*s,{side:'left'});cLabel('tuan',1170+80*s,gy-380*s);
signature();
