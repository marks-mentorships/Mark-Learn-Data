// size: 1500x2000
// out: comics/snowflake/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 3 is about letting other people in: what they may see, how fast it is and how they look at it.
cChapter('chapter 3','safe, fast, visible','the tables are fresh. now everyone wants in.');
// gate with its sign
rect(640,1080,36,720);rect(1000,1080,36,720);
for(let x=720;x<990;x+=65)line(x,1210,x,1800,{strokeWidth:3});
line(676,1300,1000,1300);line(676,1700,1000,1700);
rect(690,940,300,100,{fill:'#fff',fillStyle:'solid'});text('DBT_PROD',840,1008,52);line(730,1040,660,1085);line(950,1040,1015,1085);
const gy=1800,s=0.7;
person(180,gy,{s,mood:'happy',look:1});person(460,gy,{s,mood:'neutral',look:1});
person(1220,gy,{s,pose:'point',to:[1120,1400],mood:'happy',look:-1});
// key ring in an's hand
ell(1115,1405,56,56,{strokeWidth:4});
[-44,0,44].forEach(d=>{const x=1115+d,y=1520;line(1115+d*0.25,1432,x,y-40,{strokeWidth:3.4});
  ell(x,y-22,30,34,{strokeWidth:3});line(x,y-5,x,y+70,{strokeWidth:4});line(x,y+68,x+22,y+68,{strokeWidth:4});line(x,y+46,x+16,y+46,{strokeWidth:4});});
text('hoa',180,1870,48);text('bao',460,1870,48);text('an',1220,1870,48);
signature();
