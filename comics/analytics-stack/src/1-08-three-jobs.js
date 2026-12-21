// size: 1500x2000
// out: comics/analytics-stack/images/1-08-three-jobs.png
// kit: tools/comic-kit.js
// Reader gets: every analytics stack does three jobs: collect, process, present (chapters 2, 3 and 4).
cCaption('an sketches the plan. every analytics stack does three jobs.',170,{size:64});
highlight(525,330,450,600);
[[255,'collect'],[750,'process'],[1245,'present']].forEach(([x,s])=>text(s,x,400,60));
rect(25,430,460,480);rect(545,430,410,480);rect(1015,430,460,480);
// collect: three sources land in one table
cyl(80,445,100,90);text('db',130,522,38);
rect(205,455,100,70);text('crm',255,502,38);
rect(335,455,120,70);text('sheet',395,502,38);
arrow([[130,540],[138,558],[132,580]]);arrow([[255,530],[262,555],[255,580]]);arrow([[395,530],[400,555],[397,580]]);
const cx=[40,180,325,470],cy=[585,635,695,755,815,875];
rect(40,585,430,290);cy.slice(1,5).forEach((y,i)=>line(40,y,470,y,{strokeWidth:i?1.6:2.4}));
cx.slice(1,3).forEach(x=>line(x,585,x,875,{strokeWidth:2}));
['city','amount','source'].forEach((h,i)=>text(h,(cx[i]+cx[i+1])/2,622,38,'middle',GREY));
[['Hanoi','12.5','db'],['Hanoi','12.5','crm'],['Hanio','8,5','sheet'],['Saigon','7','db']].forEach((r,j)=>r.forEach((v,i)=>text(v,(cx[i]+cx[i+1])/2,678+j*60,38)));
// process: dupe removed, typo fixed
const px=[575,765,925];
rect(575,470,350,280);[530,600,670].forEach((y,i)=>line(575,y,925,y,{strokeWidth:i?1.6:2.4}));line(765,470,765,750,{strokeWidth:2});
['city','amount'].forEach((h,i)=>text(h,(px[i]+px[i+1])/2,512,40,'middle',GREY));
[['Hanoi','12.5'],['Hanoi','8.5'],['Saigon','7']].forEach((r,j)=>r.forEach((v,i)=>text(v,(px[i]+px[i+1])/2,580+j*70,42)));
text('dupe removed',750,815,40,'middle',GREY);text('typo fixed',750,862,40,'middle',GREY);
// present: a chart
frame(1040,455,410,430,'browser');
rect(1110,568,100,252,{fill:INK,fillStyle:'hachure',hachureGap:9,strokeWidth:2.4});text('21',1160,552,40);
rect(1290,736,100,84,{fill:INK,fillStyle:'hachure',hachureGap:9,strokeWidth:2.4});text('7',1340,720,40);
line(1070,822,1420,822,{strokeWidth:2.4});
text('Hanoi',1160,866,38);text('Saigon',1340,866,38);
arrow([[489,672],[512,658],[541,672]]);arrow([[959,672],[982,658],[1011,672]]);
[[255,'one central place','chapter 2'],[750,'clean + model','chapter 3'],[1245,'answer questions','chapter 4']].forEach(([x,a,b])=>{
  text(a,x,975,40,'middle',GREY);text(b,x,1030,40);});
// people
const gy=1880,s=0.58,head=gy-790*s;
person(400,gy,{s,pose:'point',to:[400+210*s,gy-640*s],mood:'happy',look:1});
person(1150,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('process makes raw data trustworthy.',420,1200,{to:[395,head],size:46,maxW:460});
cBubble('and present is the chart i get!',1130,1200,{to:[1150,head],size:46,maxW:400});
cLabel('an',400-70*s,gy-380*s,{side:'left'});
cLabel('linh',1150+70*s,gy-380*s);
signature();
