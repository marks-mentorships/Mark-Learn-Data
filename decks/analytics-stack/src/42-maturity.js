// size: 2000x1125
// out: decks/analytics-stack/images/42-maturity.png
// Reader gets: questions mature in three steps, from reporting a number to finding insights to predicting what users will do.
text('reporting, insights, predictions',1000,115,80);

// violet behind the top step's name, drawn first
highlight(1415,258,400,92);

// three rising steps
rect(90,790,600,215,{strokeWidth:3.2});
rect(700,560,600,445,{strokeWidth:3.2});
rect(1310,330,600,675,{strokeWidth:3.2});
text('reporting',390,765,62); text('insights',1000,535,62); text('predictions',1610,315,62);

// step 1: one number
lines(['"how many new users','last week?"'],390,850,38,44,'middle',GREY);
text('1,240',390,975,84);

// step 2: two sources side by side
rect(740,610,230,70,{strokeWidth:2.6}); text('churn data',855,658,38);
text('+',1000,658,50);
rect(1030,610,230,70,{strokeWidth:2.6}); text('CRM data',1145,658,38);
arrow([[1000,700],[1004,730],[1000,765]],{strokeWidth:2.6});
lines(['sales are chasing','the wrong segment'],1000,830,40,50,'middle');

// step 3: a pattern that predicts
lines(['users with 7+ friends','in their first 10 days'],1610,405,40,50,'middle');
[0,1,2,3,4,5,6,7,8,9].forEach(i=>rect(1350+i*52,520,40,50,{strokeWidth:2.2,fill:i<7?'#fff':'none'}));
text('day 1',1370,610,38,'start',GREY); text('day 10',1870,610,38,'end',GREY);
arrow([[1610,660],[1612,720],[1610,775]],{strokeWidth:2.6});
text('tend to stay',1610,880,56);

// someone climbing the steps
person(160,790,{s:0.42,pose:'point',mood:'happy',look:1,to:[330,470]});
signature();
