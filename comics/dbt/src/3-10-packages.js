// size: 1500x2000
// out: comics/dbt/images/3-10-packages.png
// kit: tools/comic-kit.js
// Reader gets: a package is a set of macros other people wrote; you list it in `packages.yml`, run `dbt deps`, and call it.
cCaption('someone has solved this before.\nan installs a package.',150,{size:62});
frame(100,290,1300,300,'editor','packages.yml');
lines(['packages:','  - package: dbt-labs/dbt_utils','    version: [">=1.1.0", "<2.0.0"]'],150,420,42,62);
frame(100,620,1300,230,'terminal');
lines(['$ dbt deps','Installing dbt-labs/dbt_utils'],150,750,42,62);
highlight(190,988,708,60);
frame(100,880,1300,260,'editor','fct_bookings.sql');
lines(['{{ dbt_utils.generate_surrogate_key(',"    ['b.booking_id', 'b.user_id']) }} as booking_key"],150,1032,42,66);
const tx=[330,640,1170];
rect(330,1175,840,140,{strokeWidth:2.8});line(330,1245,1170,1245,{strokeWidth:2.4});line(640,1175,640,1315,{strokeWidth:2});
['booking_id','booking_key'].forEach((h,i)=>text(h,(tx[i]+tx[i+1])/2,1224,42));
['44','a9553fdd...'].forEach((h,i)=>text(h,(tx[i]+tx[i+1])/2,1295,42));
text('one key made from two columns',750,1375,40,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(1180,gy,{s,pose:'wave',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('one line in a file, one command, and i can use their macros.',600,1600,{to:[1140,head+20],size:46,maxW:560});
cLabel('an',1180+70*s,gy-300*s);
signature();
