// size: 2000x1125
// out: decks/analytics-stack/images/25-metrics-drift.png
// Reader gets: two dashboards show different numbers for the same metric because each defines it differently, and one shared definition fixes it.
text('metrics drift',1000,115,80);

// violet under the two disagreeing numbers, drawn first
highlight(70,392,290,112);
highlight(1330,392,290,112);

// a small dashboard: label, big number, bars
const dash=(x,name,num,bars)=>{
  text(name,x+320,200,54);
  frame(x,225,640,370,'browser','');
  text('revenue, march',x+30,350,40,'start',GREY);
  text(num,x+30,470,100,'start');
  bars.forEach((h,i)=>rect(x+370+i*52,570-h,34,h,{strokeWidth:2.4}));
};
dash(50,'marketing','1.20M',[70,95,60,120,150]);
dash(1310,'sales','1.35M',[80,105,70,135,165]);

// formulas
lines(['sum(amount)',"where status = 'paid'"],70,665,40,52,'start');
lines(['sum(amount)','where status in',"('paid', 'pending')"],1330,665,40,52,'start');

// the gap: pending
ell(1500,845,400,84,{stroke:BLUE,strokeWidth:3});
text('pending = 0.15M',1500,858,42);
text('1.20 + 0.15 = 1.35',1330,950,40,'start',GREY);

// confused person between the two
person(1000,600,{s:0.5,pose:'think',mood:'unsure'});
text('?',905,270,90); text('?',1105,250,100);
text('which is right?',1000,670,44);

// the fix
text('the fix',60,832,54,'start');
rect(60,858,420,120,{strokeWidth:3});
text('one shared',270,914,46); text('definition',270,962,46);
arrow([[490,898],[560,870],[640,865]],{strokeWidth:3});
arrow([[490,940],[560,970],[640,972]],{strokeWidth:3});
rect(650,830,450,75,{strokeWidth:3}); text('marketing 1.20M',875,886,42);
rect(650,935,450,75,{strokeWidth:3}); text('sales 1.20M',875,991,42);
signature();
