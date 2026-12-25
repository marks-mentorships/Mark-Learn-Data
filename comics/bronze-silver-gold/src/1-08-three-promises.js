// size: 1500x2000
// out: comics/bronze-silver-gold/images/1-08-three-promises.png
// kit: tools/comic-kit.js
// Reader gets: bronze promises that nothing is lost, silver one row per thing with the right types, gold numbers that the business agreed on.
cCaption('a name is a promise. what if it breaks?',150,{size:62,maxW:1350});
const D={strokeWidth:2.4,stroke:GREY,strokeLineDash:[16,14],roughness:0.6};
// three cards that climb: name, promise, and one broken example
const card=(x,y,name,promise)=>{const cx=x+220;rect(x,y,440,1690-y,{strokeWidth:3.4});
  line(cx-50,y,cx-18,y+72,{strokeWidth:3});line(cx+50,y,cx+18,y+72,{strokeWidth:3});ell(cx,y+110,96,96,{fill:'#fff',fillStyle:'solid',strokeWidth:3.4});
  text(name,cx,y+240,66);lines(promise,cx,y+325,44,60,'middle');line(x+24,y+455,x+416,y+455,D);text('broken:',cx,y+515,42,'middle',GREY);return cx;};
const a=530,b=430,c=330;
let cx=card(60,a,'bronze',['nothing','is lost.']);
text('Da Nagn',cx,a+610,56,'middle',GREY);line(cx-120,a+596,cx+120,a+588,{strokeWidth:5});text('Da Nang',cx,a+695,56);
lines(['someone fixed the','typo by hand. what','did hoa send?','nobody can say.'],cx,a+800,44,62,'middle');
cx=card(530,b,'silver',['one row per thing,','right types.']);
[0,1].forEach(i=>{rect(570,b+560+i*100,360,86,{strokeWidth:3});text('ad 7',585,b+618+i*100,44,'start');text('4,500,000',916,b+618+i*100,42,'end');});
highlight(578,b+800,344,96);text('9,000,000',cx,b+870,66);
lines(['ad 7 is in twice,','so the cost','is wrong.'],cx,b+985,44,62,'middle');
cx=card(1000,c,'gold',['numbers that we','all agreed on.']);
text('hoa says',cx,c+615,44);text('30,700,000',cx,c+690,62);
text('linh says',cx,c+795,44);text('28,450,000',cx,c+870,62);
lines(['both mean revenue,','Da Nang, in march.','hoa counts the','cancelled stay too.'],cx,c+1000,42,62,'middle');
signature();
