// size: 1500x2000
// out: comics/terraform/images/2-03-a-secret-in-the-notes.png
// kit: tools/comic-kit.js
// Reader gets: the state can hold passwords as plain text, so it never goes into git.
cCaption('an hides a password from the screen. it is still in the notes.',110,{size:60,maxW:1200});
text('on the screen',90,285,42,'start',GREY);
let y=frame(80,305,1340,220,'terminal','secrets');
lines(['$ terraform output','warehouse_password = <sensitive>'],120,y+58,40,56);
text('in the file',90,595,42,'start',GREY);
y=frame(80,615,1340,270,'terminal','secrets');
highlight(472,y+74,452,54);
lines(['$ grep \'"result"\' terraform.tfstate','            "result": "3y62SIZvyYG6J2ZwDpVl",','...'],120,y+58,40,56);
text('in git',290,960,50);
rect(70,985,440,250); lines(['main.tf','.terraform.lock.hcl'],105,1070,40,70);
text('never in git',780,960,50);
rect(560,985,440,250,{strokeWidth:5}); lines(['terraform.tfstate','.terraform/'],595,1070,40,70);
rect(1080,985,350,250); text('.gitignore',1255,1040,40); line(1080,1065,1430,1065,{strokeWidth:2});
lines(['*.tfstate*','.terraform/'],1120,1125,40,60);
const gy=1880,s=0.5,head=gy-790*s;
person(100,gy,{s,mood:'unsure',look:1});
person(1400,gy,{s,mood:'neutral',look:-1});
cBubble('sensitive hides it here, but not there!',500,1620,{to:[150,1570],size:44,maxW:300});
cBubble('who can read the state can read your secrets.',1000,1620,{to:[1350,1570],size:44,maxW:300});
cLabel('an',130,1810); cLabel('tuan',1370,1810,{side:'left'});
signature();
