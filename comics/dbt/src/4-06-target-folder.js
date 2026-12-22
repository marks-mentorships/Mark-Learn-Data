// size: 1500x2000
// out: comics/dbt/images/4-06-target-folder.png
// kit: tools/comic-kit.js
// Reader gets: the target/ folder shows what dbt did: the SQL it filled in, the SQL it ran, the project map and the last results.
cCaption('something looks odd. an opens the folder dbt writes for itself.',140,{size:60,maxW:1300});
// folder
line(90,340,330,340);line(90,340,90,390);line(330,340,370,390);rect(90,390,1320,500);
text('target/',120,377,42,'start');
[['compiled/','your sql, with ref() filled in'],['run/','the full sql that was sent'],['manifest.json','the map of the project'],['run_results.json','what passed, what failed, how long']].forEach(([n,d],i)=>{
  const y=485+i*112;text(n,140,y,46,'start');text(d,580,y,42,'start',GREY);});
text('before',140,985,40,'start',GREY);
text("{{ ref('stg__bookings') }}",W/2,985,46);
arrow([[750,1010],[765,1050],[750,1095]],{stroke:BLUE,strokeWidth:3.4});
text('after',140,1160,40,'start',GREY);
highlight(440,1118,620,60);
text('"dev"."main"."stg__bookings"',W/2,1160,46);
text('$ dbt retry',140,1270,46,'start');
text('reads run_results.json, runs what',500,1250,40,'start',GREY);text('failed or was skipped',500,1300,40,'start',GREY);
const gy=1890,s=0.56,head=gy-790*s;
person(1150,gy,{s,pose:'think',mood:'neutral',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('i never edit this folder. but i read it when i\u2019m stuck.',600,1520,{to:[1125,head+10],size:46,maxW:560});
cLabel('an',1150+80*s,gy-380*s);
signature();
