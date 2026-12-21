// size: 2000x1125
// out: decks/analytics-stack/images/02-contents.png
// Reader gets: the deck follows the book's table of contents: five chapters, fifteen sections, each with its slide numbers.
text('what\u2019s inside',1000,115,80);
// [heading, slides, [[section, slides],...]]
const L=[
 ['1 \u00b7 high-level overview','3-11',[['1.1 start here: who it\u2019s for','4'],['1.2 a simple setup to start','5-7'],['1.3 a modern analytics stack','8-9'],['1.4 our biases','10']]],
 ['2 \u00b7 centralizing data','12-23',[['2.1 consolidating source data','13-14'],['2.2 the data warehouse','15-17'],['2.3 ETL vs. ELT','18-19'],['2.4 transforming in ELT','20-22']]]];
const R=[
 ['3 \u00b7 data modeling','24-36',[['3.1 modeling layer & concepts','25-28'],['3.2 Kimball\u2019s dimensional modeling','29-34'],['3.3 a real-world use case','35']]],
 ['4 \u00b7 using data','37-43',[['4.1 a tale of three jobs','38-39'],['4.2 navigating the BI tool space','40'],['4.3 the arc of adoption','41-42']]],
 ['5 \u00b7 conclusion','44',[['the end','44']]]];
const LH=74,GAP=36;
function col(blocks,x0,x1,hiIdx){text('slides',x1,190,38,'end',GREY);let y=255;
  blocks.forEach(([h,n,secs],bi)=>{
    const t=text(h,x0,y,50,'start');
    if(bi===hiIdx){const g=highlight(x0-16,y-50,h.length*50*0.48+34,66);svg.insertBefore(g,t);}
    text(n,x1,y,38,'end',GREY);
    secs.forEach(([s,sn],i)=>{const yy=y+(i+1)*LH;text(s,x0+34,yy,40,'start');text(sn,x1,yy,38,'end',GREY);});
    y+=(secs.length+1)*LH+GAP;});}
col(L,70,950,-1);
col(R,1050,1930,0);
signature();
