// size: 1500x2000
// out: comics/python/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: this is a comic about python: a few lines of code take a messy booking and give back a clean one.
const pyl=(a,x,y,sz,lh,c=INK)=>a.forEach((s,i)=>{const n=s.match(/^ */)[0].length;text(s.slice(n),x+n*18,y+i*lh,sz,'start',c);});

text('python for data,',750,220,120);text('drawn',750,360,120);
text('a comic in four chapters',750,460,56,'middle',GREY);
// crumpled paper above the file, neat paper below it
const crumple=[[150,560],[250,540],[330,565],[430,545],[520,570],[505,620],[530,670],[440,690],[350,672],[260,695],[160,678],[175,630],[150,560]];
for(let i=0;i<crumple.length-1;i++)line(...crumple[i],...crumple[i+1],{strokeWidth:3});
line(180,575,210,596,{strokeWidth:1.6});line(470,665,500,630,{strokeWidth:1.6});line(300,685,330,660,{strokeWidth:1.6});
text('"  HANIO "',340,636,52);
arrow([[540,620],[660,650],[720,745]]);
frame(120,760,1260,450,'editor','clean.py');
pyl(['city = "  HANIO "','city = city.strip().title()','city = city.replace("Hanio", "Hanoi")','print(city)'],190,915,50,78);
arrow([[720,1225],[730,1310],[640,1370]],{stroke:BLUE,strokeWidth:4});
rect(240,1330,380,150,{strokeWidth:3});
highlight(330,1366,200,76);text('Hanoi',430,1425,64);
const gy=1850,s=0.65;
person(1150,gy,{s,pose:'point',look:-1,mood:'happy',to:[860,1270]});
text('an',1150,gy+80,52);
signature();
