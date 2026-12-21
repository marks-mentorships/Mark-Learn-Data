// size: 1500x2000
// out: comics/analytics-stack/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 2 is about an bringing data from many places into one warehouse.
const y0=cChapter('chapter 2','centralizing data','an\u2019s next job: get all the data into one place');
// sources along the top, all pointing into one warehouse
cyl(170,y0+130,170,150); text('app db',255,y0+330,40);
rect(560,y0+150,240,100); text('CRM',680,y0+215,44);
rect(1040,y0+130,280,170,{strokeWidth:2.8});
[0,1,2].forEach(i=>line(1040,y0+130+(i+1)*42,1320,y0+130+(i+1)*42,{strokeWidth:1.8,stroke:GREY}));
line(1180,y0+130,1180,y0+300,{strokeWidth:1.8,stroke:GREY}); text('a sheet',1180,y0+345,40,'middle',GREY);
const wy=y0+520;
cyl(560,wy,300,330); text('warehouse',710,wy+200,48);
arrow([[260,y0+370],[380,wy+20],[540,wy+120]],{strokeWidth:3});
arrow([[680,y0+270],[690,y0+380],[700,wy-10]],{strokeWidth:3});
arrow([[1150,y0+380],[1000,wy+20],[880,wy+120]],{strokeWidth:3});
const gy=wy+560,s=0.5;
person(1150,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('an',1195,gy-190);
signature();
