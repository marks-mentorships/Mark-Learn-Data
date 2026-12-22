// size: 1500x2000
// out: comics/terminal/images/4-08-a-pair-of-keys.png
// kit: tools/comic-kit.js
// Reader gets: an SSH key is two files: a public half you may share, and a private half that never leaves your computer.
cCaption('github does not take your password for git. it takes a key, and a key is two files.',140,{size:58,maxW:1320});
let y=frame(80,315,1340,170,'terminal','make a key');
text('$ ssh-keygen -t ed25519 -C "an@example.com"',110,y+72,44,'start');
add(document.createElementNS('http://www.w3.org/2000/svg','g'));const first=svg.lastChild;
// public card: padlock
rect(50,610,810,600);
curve([[405,730],[405,660],[505,660],[505,730]],{strokeWidth:5});rect(375,725,160,120);ell(455,775,26,26,{fill:INK,fillStyle:'solid'});line(455,780,455,815,{strokeWidth:5});
text('id_ed25519.pub',455,930,52);text('public: share it',455,1010,46);
text('ssh-ed25519 AAAAC3...  an@example.com',455,1130,38);
// private card: key in a safe
rect(890,610,560,600);
rect(1050,660,240,200);rect(1070,680,200,160,{strokeWidth:2});line(1075,862,1075,880);line(1265,862,1265,880);
ell(1120,760,56,56);line(1148,760,1240,760);line(1215,760,1215,792);line(1238,760,1238,786);
text('id_ed25519',1170,940,52);
highlight(928,1070,490,62);text('private:',1170,1035,42);text('never share it,',1170,1115,42);text('never show it',1170,1185,42);
// lift both cards by 100px
[...svg.children].slice([...svg.children].indexOf(first)+1).forEach(n=>n.setAttribute('transform','translate(0,-100)'));
text('both live in ~/.ssh',750,1165,42,'middle',GREY);text('already have a key? answer n to overwrite',750,1212,42,'middle',GREY);
const gy=1930,s=0.46,head=gy-790*s;
person(250,gy,{s,look:1});person(1140,gy,{s,mood:'happy',look:-1});
cLabel('tuan',320,1770);cLabel('an',1210,1770);
cBubble('hand out the padlock. keep the key.',400,1370,{to:[268,head],size:44,maxW:520});
cBubble('only the file that ends in .pub.',1090,1370,{to:[1135,head],size:44,maxW:450});
signature();
