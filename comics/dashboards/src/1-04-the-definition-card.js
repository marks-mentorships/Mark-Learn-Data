// size: 1500x2000
// out: comics/dashboards/images/1-04-the-definition-card.png
// kit: tools/comic-kit.js
// Reader gets: a metric definition has a name and seven parts, so two people cannot read it in two ways.
cCaption('the team agrees: revenue means paid. an writes down every part of it.',150,{size:62,maxW:1250});
highlight(95,838,400,62);
frame(60,320,1380,850,'editor','metric_spec.yml');
['name: paid_revenue','description: Sum of amount for paid bookings, by booking','  date. Pending and cancelled bookings are left out.','expression: sum(amount)','table: fct_bookings',"filter: status = 'paid'",'time_column: created_at','unit: USD','owner: An'].forEach((l,i)=>text(l,110,470+i*82,40,'start'));
[[3,'what do you add up?'],[4,'from where?'],[5,'which rows count?'],[6,'which date?'],[7,'measured in what?'],[8,'who do you ask?']].forEach(([i,t])=>text(t,850,470+i*82,40,'start',GREY));
const gy=1890,s=0.65,head=gy-790*s;
person(150,gy,{s,mood:'happy',look:1});
person(1350,gy,{s,mood:'happy',look:-1});
cBubble('why is there a name on it?',600,1320,{to:[180,head],size:48,maxW:420});
cBubble('so you know who to ask.',830,1630,{to:[1325,head],size:48,maxW:420});
text('linh',150,1950,44);
cLabel('an',1300,1780,{side:'left'});
signature();
