// size: 1500x2000
// out: comics/analytics-stack/images/5-01-ideas-outlast-tools.png
// kit: tools/comic-kit.js
// Reader gets: the tools change every few years, but the ideas (warehouse in the middle, ELT, model once, define metrics once) stay.
cCaption('epilogue: a few years later, a shiny new tool comes out',170,{size:64,maxW:1250});
// whiteboard
rect(90,360,1320,760,{strokeWidth:3});
text('tools change',420,490,56,'middle',GREY);
const F='#999';
['cubes','desktop charts','cloud warehouses'].forEach((t,i)=>{const y=620+i*120;text(t,420,y,48,'middle',F);
  line(420-t.length*12.5,y-15,420+t.length*12.5,y-12,{stroke:F,strokeWidth:2.4});});
line(740,420,742,990,{strokeWidth:2});
highlight(912,440,296,80);
text('ideas stay',1060,490,56);
['warehouse in the middle','ELT','model once','define metrics once'].forEach((t,i)=>{const y=620+i*120;
  curve([[800,y-22],[820,y+2],[858,y-44]],{strokeWidth:3.6});text(t,875,y,44,'start');});
text('collect \u2192 process \u2192 present',750,1070,46,'middle',GREY);
// people
const gy=1880,s=0.5,hair=gy-790*s;
person(330,gy,{s,pose:'think',mood:'unsure',look:1});
person(1120,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('linh',370,gy-130);
cLabel('an',1080,gy-130,{side:'left'});
cBubble('is our stack out of date already?',470,1290,{to:[330,hair],size:44,maxW:430});
cBubble('the tools will change. the ideas stay.',1060,1290,{to:[1130,hair],size:44,maxW:430});
signature();
