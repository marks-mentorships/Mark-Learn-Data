// size: 1500x2000
// out: comics/terminal/images/3-05-path.png
// kit: tools/comic-kit.js
// Reader gets: the shell finds a program by looking through the folders listed in PATH, in order; command not found means it is in none of them.
cCaption('an copies the script to a tools folder and types its name. the shell looks for it.',140,{size:60,maxW:1400});
const t=frame(130,280,1240,370,'terminal','scripts');
lines(['$ mkdir ~/tools','$ cp daily_report.sh ~/tools/daily-report','$ daily-report','zsh: command not found: daily-report'],180,t+60,40,68,'start');
text('$ echo $PATH',80,715,42,'start');
const bx=[[70,330],[450,220],[720,150],[920,220],[1190,180]];
['/usr/local/bin','/usr/bin','/bin','/usr/sbin','/sbin'].forEach((n,i)=>{const [x,w]=bx[i];
  line(x,750,x+60,750);line(x+60,750,x+80,770);rect(x,770,w,100,{strokeWidth:3});text(n,x+w/2,833,38);text('no',x+w/2,915,40,'middle',GREY);
  if(i<4)arrow([[x+w+5,820],[(x+w+bx[i+1][0])/2,817],[bx[i+1][0]-6,820]],{strokeWidth:2.6});});
highlight(540,940,420,175);
line(560,960,640,960);line(640,960,665,985);rect(560,985,380,115,{strokeWidth:3.2});
text('~/tools',580,1030,40,'start');text('daily-report',750,1080,40);
text('which ls prints /bin/ls: the first match wins',750,1165,40,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(230,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1270,gy,{s,pose:'rest',mood:'neutral',look:-1});
cBubble('but it exists. i just made it.',390,1315,{to:[250,head],size:44,maxW:460});
cBubble('the shell only looks in the folders on its list.',1100,1315,{to:[1260,head],size:44,maxW:600});
cLabel('an',230+60*s,gy-380*s);
cLabel('tuan',1270-60*s,gy-380*s,{side:'left'});
signature();
