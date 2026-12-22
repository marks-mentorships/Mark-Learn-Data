// size: 2000x1125
// out: decks/analytics-stack/images/03-contents-2.png
// Reader gets: chapter 3 (data modeling) is the heart of it, then chapter 4 (using data) and the end; each section shows its slides.
text('what\u2019s inside: chapters 3 to 5',1000,115,80);
// [chapter, slides, [[section, slides], ...]]: numbers generated from slides.js when the deck was renumbered
const B=[['3 · data modeling for analytics', '26-38', [['3.1 data modeling layer & concepts', '27-30'], ['3.2 Kimball’s dimensional data modeling', '31-36'], ['3.3 modeling example: a real-world use case', '37']]], ['4 · using data', '39-45', [['4.1 data servicing: a tale of three jobs', '40-41'], ['4.2 navigating the BI tool space', '42'], ['4.3 the arc of adoption', '43-44']]], ['5 · conclusion', '46-47', [['the end', '46-47']]]];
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
