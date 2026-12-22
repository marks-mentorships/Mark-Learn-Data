// size: 1500x2000
// out: comics/ai-agents/images/1-07-four-small-steps.png
// kit: tools/comic-kit.js
// Reader gets: ask for explore, plan, build and check as four small steps, so a mistake costs one step.
cCaption('linh wants daily revenue. an asks for it in four small steps, not one big one.',140,{size:60,maxW:1380});
const step=(x,y,h,title,ls)=>{rect(x,y,740,h,{fill:'#fff',fillStyle:'solid'});text(title,x+30,y+60,48,'start');lines(ls,x+30,y+120,40,52);};
step(40,310,215,'1 explore',['list the staging models for Stripe','and show their columns.']);
step(100,550,215,'2 plan',[]);
highlight(425,678,285,58);
lines(['propose fct_daily_revenue: grain,','sources, tests. no code yet.'],130,670,40,52);
step(160,790,270,'3 build',['write the model and its tests. run','dbt build --select fct_daily_revenue','on dev.']);
step(220,1085,215,'4 check',['compare last month with','stg_stripe__charges.']);
arrow([[910,860],[1010,840],[1045,920],[1000,985],[910,975]],{stroke:BLUE,strokeWidth:3.4});
const gy=1880,s=0.55,head=gy-790*s;
person(1230,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('if step 3 goes wrong, i fix step 3. not everything.',1230,1175,{to:[1230,head],size:44,maxW:360});
cLabel('an',1295,gy-200);
signature();
