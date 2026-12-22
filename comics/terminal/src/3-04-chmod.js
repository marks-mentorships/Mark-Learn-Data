// size: 1500x2000
// out: comics/terminal/images/3-04-chmod.png
// kit: tools/comic-kit.js
// Reader gets: chmod +x switches on the right to run a file, and ./ means the file in this folder.
cCaption('chmod +x turns the switch on.',160,{size:68});
const x0=250,bw=100;
const row=(str,y,lab)=>{[...str].forEach((c,i)=>{rect(x0+i*bw,y,bw,100,{strokeWidth:3,roughness:1});text(c,x0+i*bw+50,y+70,56,'middle',i?INK:GREY);});text(lab,x0-30,y+66,42,'end',GREY);};
row('-rw-r--r--',270,'before');
highlight(x0+3*bw+7,567,bw-14,86);
row('-rwxr-xr-x',560,'after');
arrow([[520,390],[505,460],[520,540]],{strokeWidth:3.4});
text('chmod +x daily_report.sh',570,478,44,'start');
const t=frame(130,720,1240,480,'terminal','scripts');
lines(['$ chmod +x daily_report.sh','$ ./daily_report.sh','5 Hanoi','3 Saigon','2 Hue'],180,t+75,44,75,'start');
line(212,t+168,250,t+168,{strokeWidth:2.6,roughness:0.8});
text('./ : the file in this folder',700,t+160,42,'start',GREY);
rect(600,1250,800,160,{strokeWidth:2.6});
text('you will also see chmod 755.',1000,1315,40,'middle',GREY);
text('same result here: 7 = rwx, 5 = r-x',1000,1375,40,'middle',GREY);
const gy=1880,s=0.55,head=gy-790*s;
person(300,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('it runs! bao gets the count with one line.',850,1620,{to:[360,head+40],size:48,maxW:620});
cLabel('an',300-60*s,gy-380*s,{side:'left'});
signature();
