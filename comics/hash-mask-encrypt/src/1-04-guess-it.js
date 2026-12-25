// size: 1500x2000
// out: comics/hash-mask-encrypt/images/1-04-guess-it.png
// kit: tools/comic-kit.js
// kit: comics/hash-mask-encrypt/kit.js
// Reader gets: there are only so many phone numbers. A brute-force guess hashes one after the other and compares: the 10 million numbers that start with 012 take a laptop 4.3 seconds.
cCaption('but what if these hashes leak?\nsomebody can try every phone number.',130,{size:62});
text('the leaked hash:',90,375,46,'start');hmStrip(637,360,350,'84d89877',60);text('whose number is it?',860,375,46,'start');
frame(90,460,1320,640,'terminal');
[['try',360,'end'],['number',480,'start'],['its hash',850,'start'],['the same?',1360,'end']].forEach(([h,x,a])=>text(h,x,590,42,a,GREY));
line(110,615,1390,615,{strokeWidth:2.2});
highlight(115,990,1270,82);
[['1','0120000000','18ae347e'],['2','0120000001','79088461'],['3','0120000002','fe0a0537'],['...','...','...'],['3,456,789','0123456788','f76ecd51'],['3,456,790','0123456789','84d89877']].forEach((r,i)=>{const y=675+i*74;
  text(r[0],360,y,44,'end');text(r[1],480,y,44,'start');text(r[2],850,y,44,'start');if(i!==3)(i===5?hmTick:hmCross)(1285,y-15,i===5?1:0.55);});
text('a made-up number',1395,1130+18,40,'end',GREY);
// the time it took
line(150,1290,1350,1290,{strokeWidth:4});[150,569,1350].forEach(x=>line(x,1265,x,1315,{strokeWidth:4}));
text('0 s',150,1370,46);text('1.5 s: found',569,1370,50);text('4.3 s: all of them',1410,1370,50,'end');
text('on our laptop: the 10 million numbers that start with 012',W/2,1235,46);
const gy=1815,s=0.52,head=gy-790*s;
person(1270,gy,{s,look:-1,mood:'unsure'});
cBubble('one laptop, a few seconds. a plain hash does not really hide a phone number.',620,1640,{to:[1225,head+20],size:50,maxW:600});
text('tuan, engineer',1270,gy+52,42);
signature();
