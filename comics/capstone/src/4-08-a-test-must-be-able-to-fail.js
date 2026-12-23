// size: 1500x2000
// out: comics/capstone/images/4-08-a-test-must-be-able-to-fail.png
// kit: tools/comic-kit.js
// Reader gets: a test of the code runs the whole pipeline in a temporary warehouse, and you trust it only after you have seen it fail.
cCaption('an breaks the code on purpose, to see if the tests notice',130,{size:60,maxW:1100});
let ty=frame(30,280,1440,440,'editor','tests/test_pipeline.py');
[['def test_rerun_changes_nothing(stack):',0],['counts = "select count(*), sum(revenue) from ..."',1],['stack.run_day("2020-01-04")',1],['first = stack.query(counts)',1],['stack.run_day("2020-01-04")',1],['assert stack.query(counts) == first',1]]
 .forEach(([s,d],i)=>text(s,70+d*40,ty+55+i*56,38,'start'));
text('mart_daily_revenue.sql',60,790,38,'start',GREY);
text('on p.paid_date = d.date_day',60,850,40,'start');
const t=text('and p.city = c.city',600,850,40,'start');line(595,858,935,820,{strokeWidth:2.6});
ty=frame(30,900,700,210,'terminal','before');lines(['$ uv run pytest -q','3 passed'],60,ty+55,38,55);
ty=frame(770,900,700,210,'terminal','after');
highlight(788,ty+70,420,52);lines(['$ uv run pytest -q','2 failed, 1 passed'],800,ty+55,38,55);
cCaption('stack: an empty warehouse and its own API, for each test',1158,{size:38,maxW:1350,color:GREY});
cCaption('without that part, every city gets the money of every city',1210,{size:38,maxW:1350,color:GREY});
const gy=1900,s=0.42,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});person(1150,gy,{s,mood:'happy',look:-1});
text('an',230,gy+75,46);text('tuan',1150,gy+75,46);
cBubble('red. good. now i trust the green.',420,1365,{to:[240,head],size:44,maxW:460});
cBubble('put the line back.',1080,1395,{to:[1148,head],size:44,maxW:460});
signature();
