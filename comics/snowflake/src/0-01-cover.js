// size: 1500x2000
// out: comics/snowflake/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: this is a comic about learning snowflake: one copy of the data in the middle, and separate compute you switch on when you need it.
[[270,'load',1],[750,'transform',1],[1230,'dashboard',0]].forEach(([x,n,on])=>{const c=on?INK:GREY;
  rect(x-170,190,340,230,{stroke:c});text(n,x,270,50,'middle',c);
  rect(x-75,310,90,46,{stroke:c,strokeWidth:2.6});ell(on?x-10:x-52,333,34,34,{stroke:c,fill:c,fillStyle:on?'solid':'hachure',strokeWidth:2});
  text(on?'on':'off',x+35,348,40,'start',c);});
curve([[240,425],[170,700],[230,1080],[500,1300]]);
curve([[800,425],[1050,520],[1270,700],[1240,1000],[985,1185]]);
curve([[1330,425],[1390,700],[1340,1100],[1005,1330]],{stroke:GREY});
highlight(590,790,320,100);
text('learn snowflake,',750,720,112);text('drawn',750,860,112);
text('a comic in four chapters',750,975,56,'middle',GREY);
// own cylinder: cyl()'s rough ellipse comes out narrower than its walls
ell(750,1205,543,110);line(500,1205,500,1595);line(1000,1205,1000,1595);curve([[500,1595],[625,1641],[750,1650],[875,1641],[1000,1595]]);
text('one copy',750,1420,54);text('of the data',750,1490,54);
person(1270,1800,{s:0.6,pose:'point',mood:'happy',look:-1,to:[1160,1500]});
arrow([[1150,1500],[1085,1478],[1015,1475]],{stroke:BLUE,strokeWidth:3.4});
text('an',1270,1875,50);
signature();
