// size: 1500x2000
// out: comics/cicd/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 4 in one place.
text('chapter 4',W/2,150,44,'middle',GREY);
text('what an learned',W/2,270,80);
highlight(158,871,955,66);
['a red check needs a rule to stop a merge','one gate job, and it always runs','the version tells readers what changed','build aside, smoke test, then move the link','main deploys, my laptop does not']
  .forEach((a,i)=>{const y=450+i*155;line(95,y-15,135,y-15,{strokeWidth:4});text(a,170,y,48,'start');});
const gy=1880,s=0.65,head=gy-790*s;
person(300,gy,{s,mood:'happy',look:1});
cBubble('i shipped on a friday. i am not even scared.',910,1340,{to:[350,head+10],size:46,maxW:520,think:true});
cLabel('an',300-70*s,gy-330*s,{side:'left'});
signature();
