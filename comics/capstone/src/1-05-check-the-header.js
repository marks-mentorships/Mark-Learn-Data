// size: 1500x2000
// out: comics/capstone/images/1-05-check-the-header.png
// kit: tools/comic-kit.js
// Reader gets: check the column names before you load a file, because a renamed column does not stop a load by itself.
cCaption('one day somebody renames a column in the sheet. the load would not complain.',140,{size:60,maxW:1400});
[['expected',430,['city','region','commission_pct']],['found',560,['city','region','commission']]].forEach(([n,y,c])=>{
  text(n,100,y,48,'start',GREY);c.forEach((v,i)=>text(v,[480,720,1090][i],y,48));});
ell(1090,545,330,100,{stroke:BLUE,strokeWidth:3.6});
// closed barrier in front of raw
line(330,880,330,700,{strokeWidth:6});line(820,880,820,780,{strokeWidth:6});
rect(330,740,520,60,{fill:'#fff',fillStyle:'solid'});for(let x=370;x<800;x+=90)line(x,800,x+40,740,{strokeWidth:7});
line(260,880,880,880);
cyl(960,650,280,240);text('raw',1100,810,48);
const ty=frame(40,940,1420,240,'terminal');
highlight(562,ty+28,628,56);
text('ValueError: city_sheet.csv: missing columns [\'commission_pct\'],',80,ty+70,38,'start');
text('unexpected columns [\'commission\']',80,ty+125,38,'start');
const gy=1900,s=0.45,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});person(1150,gy,{s,pose:'think',mood:'unsure',look:-1});
text('bao',230,gy+75,46);text('an',1150,gy+75,46);
cBubble('i made the name shorter. nicer, no?',370,1350,{to:[240,head],size:44,maxW:470});
cBubble('my check reads the header first. it stopped.',1085,1350,{to:[1148,head],size:44,maxW:580});
signature();
