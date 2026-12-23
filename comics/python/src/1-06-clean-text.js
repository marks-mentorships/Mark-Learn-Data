// size: 1500x2000
// out: comics/python/images/1-06-clean-text.png
// kit: tools/comic-kit.js
// Reader gets: string methods clean text one step at a time, and each one gives back a new text.
const pyl=(a,x,y,sz,lh,c=INK)=>a.forEach((s,i)=>{const n=s.match(/^ */)[0].length;text(s.slice(n),x+n*18,y+i*lh,sz,'start',c);});

cCaption('the old typo is back, with spaces and capitals. three small steps fix it.',150,{size:60,maxW:1350});
const slip=(y,t)=>{rect(150,y,420,88,{strokeWidth:3});text(t,360,y+60,48);};
rect(150,300,420,88,{strokeWidth:3});
// the spaces of the first text, drawn as empty cells
text('"',193,362,48);[208,246].forEach(x=>rect(x,330,32,40,{stroke:GREY,strokeWidth:2,roughness:0.8}));
text('HANIO',372,362,48);[462].forEach(x=>rect(x,330,32,40,{stroke:GREY,strokeWidth:2,roughness:0.8}));text('"',514,362,48);
highlight(268,744,184,66);
slip(444,'"HANIO"');slip(588,'"Hanio"');slip(732,'"Hanoi"');
['.strip()','.title()','.replace("Hanio", "Hanoi")'].forEach((t,i)=>{const y=390+i*144;arrow([[360,y],[361,y+27],[360,y+52]]);text(t,400,y+36,40,'start');});
frame(100,860,920,380,'editor');
pyl(['raw = "  HANIO "','print(raw == "Hanoi")'],135,980,40,56);
pyl(['city = raw.strip().title().replace("Hanio", "Hanoi")','print(city == "Hanoi")'],135,1085,40,110);
frame(1050,860,350,230,'terminal');
lines(['False','True'],1110,990,44,64);
text('store the result. raw does not change',135,1140,38,'start',GREY);
line(150,1100,205,1100,{stroke:GREY,strokeWidth:3});
const gy=1860,s=0.6,head=gy-790*s;
person(1080,gy,{s,pose:'wave',mood:'happy',look:-1});
text('an',1080,gy+80,52);
cBubble('i used to fix this by hand. every morning.',620,1425,{to:[1060,head],size:48,maxW:480});
signature();
