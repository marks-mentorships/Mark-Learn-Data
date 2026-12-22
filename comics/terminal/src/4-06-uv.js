// size: 1500x2000
// out: comics/terminal/images/4-06-uv.png
// kit: tools/comic-kit.js
// Reader gets: uv installs Python and gives each project its own private set of libraries.
cCaption('the data tools run on python. uv sets it up without a mess.',140,{size:62,maxW:1200});
let y=frame(80,290,1340,465,'terminal','uv');
highlight(142,y+144,180,58);
[['$ uv python install','gets python for you, no sudo'],['$ uv venv','a private folder of libraries for this project'],['$ uv pip install requests','adds a library to it']].forEach(([c,d],i)=>{
  const b=y+62+i*125;text(c,110,b,44,'start');text(d,170,b+50,38,'start',GREY);});
[[330,'project one'],[830,'project two']].forEach(([x,n])=>{rect(x,780,340,160);text(n,x+170,832,44);rect(x+80,852,180,70,{strokeWidth:2.4});text('.venv',x+170,900,44);});
rect(80,960,1340,180,{strokeWidth:2.4});
text('careful',750,1005,38,'middle',GREY);
text('curl -LsSf https://astral.sh/uv/install.sh | sh',750,1063,40);
text('this runs a script from the internet. only from the tool\'s official site.',750,1118,38,'middle',GREY);
const gy=1910,s=0.48,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});person(1200,gy,{s,look:-1});
cLabel('an',300,1770);cLabel('tuan',1270,1770);
cBubble('that curl line has a pipe in it. i can read it now!',480,1300,{to:[250,head],size:44,maxW:480});
cBubble('good. read before you paste.',1130,1310,{to:[1195,head],size:44,maxW:400});
signature();
