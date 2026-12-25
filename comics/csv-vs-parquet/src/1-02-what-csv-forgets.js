// size: 1500x2000
// out: comics/csv-vs-parquet/images/1-02-what-csv-forgets.png
// kit: tools/comic-kit.js
// Reader gets: a CSV has no schema, no list of types. Each reader guesses them: a phone number can lose its first 0, and 03/04 is March or April.
cCaption('but the file never says what a value is. so every reader guesses.',150,{size:64,maxW:1200});
text('what if hoa sends a guest list too?',W/2,370,46,'middle',GREY);
highlight(343,538,905,84);
rect(170,410,1160,250,{strokeWidth:4});
text('guest,phone,check_in',220,490,48,'start',GREY);
text('mai,0901234567,03/04/2020',220,605,76,'start');
arrow([[470,680],[440,750],[390,820]],{strokeWidth:3.6});arrow([[1030,680],[1060,750],[1110,820]],{strokeWidth:3.6});
const card=(x,t,a,b,px)=>{rect(x,840,650,450,{strokeWidth:3.4});text(t,x+325,910,46);line(x,945,x+650,945,{strokeWidth:2.6});
  text('phone',x+45,1008,42,'start',GREY);text(a,px,1084,72,'start');text('check_in',x+45,1168,42,'start',GREY);text(b,x+45,1246,72,'start');};
card(60,'a spreadsheet, US dates','901234567','march 4',160);
card(790,'one database','0901234567','3 april',835);
rect(105,1030,44,62,{strokeWidth:2.6,strokeLineDash:[9,9],roughness:0.6});
text('no 0',540,1080,46,'start');
const gy=1880,s=0.66,head=gy-790*s;
person(250,gy,{s,look:1,mood:'unsure'});
cBubble('one file, two answers. it has no schema: no list of the types.',850,1560,{to:[312,head+70],size:54,maxW:620});
cLabel('an',310,gy-190*s);
signature();
