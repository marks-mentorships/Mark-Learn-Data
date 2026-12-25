// size: 1500x2000
// out: comics/lake-warehouse-lakehouse/images/1-07-old-lists-stay.png
// kit: tools/comic-kit.js
// kit: comics/lake-warehouse-lakehouse/kit.js
// Reader gets: the old lists stay for a while, so you can read the table as it was yesterday. this is called time travel.
cCaption('list 1 is still on the wall.\nso linh can look at yesterday.',140,{size:62,maxW:1100});
lHouse(150,490,1200,330,{roof:180,stilts:125});
lList(230,525,420,'list 1, old',['until 6 april'],{size:46});
lList(850,525,420,'list 2, now',['until 6 april','237 to 241'],{size:46});
lWave(0,1500,905);
lFile(120,980,360,150,['until 6 april'],{size:46});
[237,238,239,240,241].forEach((id,i)=>lFile(620+i*158,980,132,150,[String(id)],{size:46}));
arrow([[400,705],[370,840],[330,965]],{strokeWidth:3});
arrow([[850,690],[640,800],[430,965]],{strokeWidth:2.4,stroke:GREY});
arrow([[1070,765],[1050,860],[1005,952]],{strokeWidth:2.4,stroke:GREY});line(620,962,1384,962,{strokeWidth:2.4,stroke:GREY});
const c=frame(480,1210,960,345,'editor','yesterday, please');
lines(['SELECT count(*) FROM bookings','TIMESTAMP AS OF','  \'2020-04-07 07:00\''],520,c+68,46,62);
highlight(1175,c+130,230,110);text('236',1290,c+222,110);
const gy=1870,s=0.65,head=gy-790*s;
person(210,gy,{s,mood:'happy',look:1});
cLabel('linh',210+75*s,gy-150*s);
cBubble('that is the number i saw yesterday.',790,1735,{to:[290,head+175],size:46,maxW:480});
text('this is time travel. many warehouses have it too.',650,1940,40,'middle',GREY);
signature();
