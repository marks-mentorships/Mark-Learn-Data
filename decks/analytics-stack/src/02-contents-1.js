// size: 2000x1125
// out: decks/analytics-stack/images/02-contents-1.png
// Reader gets: the talk follows the book: chapter 1 is the high-level overview, chapter 2 is centralizing data; each section shows its slides.
text('what\u2019s inside: chapters 1 and 2',1000,115,80);
// [chapter, slides, [[section, slides], ...]]: numbers generated from slides.js when the deck was renumbered
const B=[['1 · high-level overview of an analytics setup', '4-12', [['1.1 start here: who this talk is for', '5'], ['1.2 a simple setup for people just starting out', '6-8'], ['1.3 a modern analytics stack', '9-10'], ['1.4 our biases of a good analytics stack', '11']]], ['2 · centralizing data', '13-24', [['2.1 consolidating data from source systems', '14-15'], ['2.2 understanding the data warehouse', '16-18'], ['2.3 ETL vs. ELT: what’s the big deal?', '19-20'], ['2.4 transforming data in the ELT paradigm', '21-23']]]];
const X0=230,X1=1770,LH=74,GAP=30;
text('slides',X1,200,38,'end',GREY);
let y=275;
B.forEach(([h,n,secs],bi)=>{
  const t=text(h,X0,y,60,'start');
  if(bi===0){const g=highlight(X0-18,y-56,h.length*60*0.47+40,76);svg.insertBefore(g,t);}
  text(n,X1,y,42,'end',GREY);
  secs.forEach(([s,sn],i)=>{const yy=y+(i+1)*LH;text(s,X0+50,yy,46,'start');text(sn,X1,yy,42,'end',GREY);});
  y+=(secs.length+1)*LH+GAP;});
signature();
