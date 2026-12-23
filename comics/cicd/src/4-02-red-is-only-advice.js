// size: 1500x2000
// out: comics/cicd/images/4-02-red-is-only-advice.png
// kit: tools/comic-kit.js
// Reader gets: a red check does not block a merge by itself, and a ruleset on main turns the advice into a gate.
const tick=(x,y,r=30)=>{ell(x,y,r*2,r*2,{strokeWidth:2.6,roughness:1});line(x-r*0.5,y,x-r*0.12,y+r*0.42,{strokeWidth:3.6,roughness:0.8});line(x-r*0.12,y+r*0.42,x+r*0.52,y-r*0.42,{strokeWidth:3.6,roughness:0.8});};
const cross=(x,y,r=30)=>{ell(x,y,r*2,r*2,{strokeWidth:2.6,roughness:1});line(x-r*0.42,y-r*0.42,x+r*0.42,y+r*0.42,{strokeWidth:3.6,roughness:0.8});line(x+r*0.42,y-r*0.42,x-r*0.42,y+r*0.42,{strokeWidth:3.6,roughness:0.8});};
cCaption('a red check is only advice. the merge button\nstill works, until main has rules.',200,{size:60,maxW:1450});
// pull request card
rect(60,520,500,520);text('pull request',310,590,46);line(60,620,560,620,{strokeWidth:2.4});
text('a change',310,700,52);
cross(190,800,36);text('check',250,815,46,'start');
rect(170,900,280,90,{strokeWidth:4});text('Merge',310,963,52);
text('still works',310,1095,40,'middle',GREY);
arrow([[575,780],[620,765],[670,780]],{strokeWidth:3.4});
// gate with the rules
rect(690,480,36,640);rect(1404,480,36,640);
text('main',1065,465,60);
rect(755,520,620,90);text('ruleset, active',1065,582,48);
const rules=['changes come by pull request','1 approval','check ci-ok must be green','branch must be up to date','no force push','no deleting main'];
highlight(768,776,540,54);
rules.forEach((r,i)=>text(r,783,690+i*63,40,'start'));
for(let i=0;i<6;i++)ell(758,677+i*63,10,10,{fill:INK,fillStyle:'solid',strokeWidth:1.5});
line(726,1085,1404,1085);
text('free for public repos. a private repo needs a paid plan',750,1182,40,'middle',GREY);
const gy=1880,s=0.55,head=gy-790*s;
person(190,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1310,gy,{s,pose:'rest',mood:'neutral',look:-1});
cBubble('so anybody could merge my friday rename.',560,1340,{to:[250,head+40],size:44,maxW:640});
cBubble('not now. you need a green ci-ok, and me.',860,1650,{to:[1250,head+40],size:44,maxW:500});
cLabel('an',220,1720);cLabel('tuan',1280,1800,{side:'left'});
signature();
