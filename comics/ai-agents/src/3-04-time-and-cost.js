// size: 1500x2000
// out: comics/ai-agents/images/3-04-time-and-cost.png
// kit: tools/comic-kit.js
// Reader gets: a small warehouse, a 30-second timeout and a query tag limit each query and make it easy to find later.
cCaption('a read-only query can still run for hours. so an sets limits, then a name tag.',130,{size:58,maxW:1420});
frame(50,300,970,440,'editor','session settings');
highlight(105,538,830,56);
['USE WAREHOUSE LEARN_WH;','ALTER SESSION SET','  STATEMENT_TIMEOUT_IN_SECONDS = 30;','ALTER SESSION SET',"  QUERY_TAG = 'learn-agent';"]
  .forEach((t,i)=>text(t,80,440+i*68,40,'start'));
rect(1150,410,170,70);text('XSMALL',1235,458,38);
ell(1130,565,100,100);line(1130,515,1130,495);line(1110,492,1150,492);line(1130,565,1155,540);text('30 s',1200,580,44,'start');
text('the default is 2 days.',1455,655,38,'end',GREY);
curve([[1060,757],[1085,735],[1120,755]],{strokeWidth:2.4});
line(1120,755,1155,720);line(1155,720,1420,720);line(1420,720,1420,795);line(1420,795,1155,795);line(1155,795,1120,755);ell(1150,757,16,16);
text('learn-agent',1290,772,38);ell(1262,759,430,135,{stroke:BLUE,strokeWidth:3.4});
rect(50,850,1400,240);line(50,930,1450,930);line(400,850,400,1090,{stroke:GREY,strokeWidth:2});line(50,1010,1450,1010,{stroke:GREY,strokeWidth:2});
[['QUERY_TAG','QUERY_TEXT'],['learn-agent','SELECT COUNT(*) FROM ...RAW_ORDERS'],['learn-agent','DESCRIBE TABLE ...RAW_PAYMENTS']]
  .forEach((r,i)=>{const y=904+i*80,c=i?INK:GREY;text(r[0],80,y,40,'start',c);text(r[1],430,y,40,'start',c);});
const gy=1890,s=0.5,head=gy-790*s;
person(250,gy,{s,mood:'neutral',look:1});
person(1200,gy,{s,mood:'neutral',look:-1});
cLabel('tuan',250+45,gy-190);cLabel('an',1200-45,gy-190,{side:'left'});
cBubble('what did it run last night?',330,1300,{to:[260,head],size:44,maxW:360});
cBubble('search for the tag. every query is there.',1080,1300,{to:[1190,head],size:44,maxW:520});
signature();
