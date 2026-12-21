// size: 2000x1125
// out: decks/analytics-stack/images/46-the-end.png
// Reader gets: tools change every few years but the ideas (warehouse in the middle, ELT, model once, define metrics once) stay.
// violet behind the word "ideas" in the title, drawn first
highlight(655,52,200,100);
text('ideas outlast tools',1000,115,80);

// recap: the three jobs, small
[['collect',560],['process',1000],['present',1440]].forEach(([t,x])=>{rect(x-125,190,250,72,{strokeWidth:2.6});text(t,x,242,42);});
arrow([[695,226],[750,216],[858,226]],{strokeWidth:2.6});
arrow([[1135,226],[1190,216],[1298,226]],{strokeWidth:2.6});

// left: tools change (faded, crossed out)
const F='#999';
text('tools change',390,400,58,'middle',F);
const rows=[545,675,805];
// cubes
rect(100,rows[0]-60,70,70,{stroke:F,strokeWidth:2.6}); line(100,rows[0]-60,125,rows[0]-85,{stroke:F,strokeWidth:2.6});line(170,rows[0]-60,195,rows[0]-85,{stroke:F,strokeWidth:2.6});line(125,rows[0]-85,195,rows[0]-85,{stroke:F,strokeWidth:2.6});line(195,rows[0]-85,195,rows[0]-15,{stroke:F,strokeWidth:2.6});line(170,rows[0]+10,195,rows[0]-15,{stroke:F,strokeWidth:2.6});
text('cubes',250,rows[0],52,'start',F);
// desktop charts
rect(95,rows[1]-80,100,70,{stroke:F,strokeWidth:2.6}); line(145,rows[1]-10,145,rows[1]+10,{stroke:F,strokeWidth:2.6}); line(120,rows[1]+12,170,rows[1]+12,{stroke:F,strokeWidth:2.6});
[0,1,2].forEach(i=>rect(110+i*26,rows[1]-30-[20,40,28][i],16,[20,40,28][i],{stroke:F,strokeWidth:2}));
text('desktop charts',250,rows[1],52,'start',F);
// cloud warehouses
cyl(100,rows[2]-80,100,90,{stroke:F,strokeWidth:2.6});
text('cloud warehouses',250,rows[2],52,'start',F);
[[250,390],[250,620],[250,680]].forEach(([a,b],i)=>line(a-10,rows[i]-16,b+(i==0?0:0)+ [0,0,0][i],rows[i]-12,{stroke:F,strokeWidth:2.4}));

// right: ideas stay
text('ideas stay',1250,400,62);
const ideas=['warehouse in the middle','ELT','model once','define metrics once'];
ideas.forEach((t,i)=>{const y=500+i*110;
  curve([[880,y-22],[902,y+2],[945,y-48]],{strokeWidth:4});
  text(t,985,y,54,'start');});

// goodbye
person(1810,990,{s:0.5,pose:'wave',mood:'happy',look:-1});
text('bye!',1765,590,54);

text('concepts from the analytics setup guidebook, by holistics',60,1040,40,'start',GREY);
signature();
