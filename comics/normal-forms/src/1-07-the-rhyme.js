// size: 1500x2000
// out: comics/normal-forms/images/1-07-the-rhyme.png
// kit: tools/comic-kit.js
// Reader gets: after 1NF, one line helps you remember 2NF and 3NF: every column tells about the key, the whole key, and nothing but the key.
cCaption('one line to remember it by.',150,{size:64});
// three stairs
[[70,1320],[520,1080],[970,840]].forEach(([x,y])=>{line(x,y,x+450,y,{strokeWidth:4});line(x,y,x,x===70?1685:y+240,{strokeWidth:4});});
line(1420,840,1420,1685,{strokeWidth:4});line(70,1685,1420,1685,{strokeWidth:4});
highlight(998,1010,290,130);
const st=(a,b,c,x,y,z)=>{text(a,x+40,y+115,84,'start');lines(b,x+40,y+205,z,66);lines(c,x+40,y+205+b.length*66,40,50,'start',GREY);};
st('1NF',['one value per cell'],['hosts got rows','of their own'],70,1320,44);
st('2NF',['the whole key'],['title and joining','date moved out'],520,1080,54);
st('3NF',['nothing but','the key'],['the region','moved out'],970,840,54);
person(1200,840,{s:0.62,mood:'happy',look:-1});
person(230,1320,{s:0.55,mood:'happy',look:1});
cBubble('every column tells about the key, the whole key, and nothing but the key.',560,500,{to:[1120,840-790*0.62+60],size:50,maxW:560});
cLabel('an',1200+75*0.62,840-200*0.62);cLabel('hoa',230+75*0.55,1320-200*0.55);
lines(['the line is from William Kent. it helps you remember,','it is not the full definition.','there are higher forms too. 3NF is enough for most apps.'],70,1775,40,56,'start',GREY);
signature();
