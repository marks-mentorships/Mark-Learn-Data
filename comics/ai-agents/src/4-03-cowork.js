// size: 1500x2000
// out: comics/ai-agents/images/4-03-cowork.png
// kit: tools/comic-kit.js
// Reader gets: Snowflake CoWork is the chat page in front of those agents, and it runs as the person who asks.
cCaption("for people who don't code there is a chat page: snowflake cowork.",130,{size:62});
[[50,'67',"hoa's role: sees",'completed orders only'],[780,'99',"bao's role: sees",'all orders']].forEach(([x,n,a,b])=>{
  frame(x,310,670,370,'browser');text('ai.snowflake.com',x+195,359,36,'start',GREY);
  text('how many orders?',x+40,460,48,'start');text(n,x+335,620,130);
  rect(x+60,710,550,140);text(a,x+335,770,40);text(b,x+335,825,40);});
arrow([[385,865],[450,930],[540,975]]);arrow([[1115,865],[1050,930],[960,975]]);
rect(550,940,400,100);text('the same agent',750,1006,46);
arrow([[750,1050],[750,1085],[750,1125]]);
cyl(600,1135,300,280);text('snowflake',750,1315,46);
highlight(955,1235,430,80);rect(950,1225,440,100);text('row access policy',1170,1290,42);
line(900,1275,950,1275,{strokeWidth:2.6});
text('example roles',60,1200,38,'start',GREY);
lines(['cowork used to be called','snowflake intelligence.'],60,1300,38,52,'start',GREY);
const gy=1890,s=0.5;
person(150,gy,{s,mood:'neutral',look:1});person(1280,gy,{s,mood:'unsure',look:-1});
rc.getDefaultOptions().curveFitting=1; // full-size ovals, so the side tails join them
cBubble('i got 67.',520,1590,{to:[215,1555],size:48,maxW:300});
cBubble('i got 99. same agent?',870,1760,{to:[1215,1600],size:46,maxW:340});
cLabel('hoa',200,gy-170);cLabel('bao',1322,gy-170);
signature();
