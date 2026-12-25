// size: 1500x2000
// out: comics/normal-forms/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: three takeaways and one sentence for an interview about normal forms: 1NF, 2NF, 3NF, and when to denormalize.
text('what an learned',W/2,210,92);
highlight(1000,514,362,66);
[['1NF: one value in each cell.'],['2NF and 3NF: every column needs the whole key,','and hangs on nothing else.'],['tidy where people write.','copies are fine where a job writes.']].forEach((l,i)=>{const y=[420,560,770][i];
  ell(118,y-16,16,16,{fill:INK,fillStyle:'solid'});lines(l,165,y,52,72);});
line(110,930,1390,926,{strokeWidth:2,stroke:GREY});
text('in one breath:',110,1020,50,'start',GREY);
const gy=1850,s=0.62,head=gy-790*s;
person(210,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('normal forms keep\neach fact in one place, so i\nchange it once, and a warehouse\noften copies some back, so\nquestions need fewer joins.',900,1290,{to:[290,head+50],size:50,maxW:840});
cLabel('an',210+75*s,gy-200*s);
signature();
