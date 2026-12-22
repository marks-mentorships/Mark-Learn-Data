// size: 1500x2000
// out: comics/snowflake/images/1-04-connect.png
// kit: tools/comic-kit.js
// Reader gets: programs on your laptop find snowflake through one private file, connections.toml, which stays in your home folder.
cCaption('an connects from a laptop. the login lives in one private file.',150,{size:62,maxW:1200});
frame(90,300,1320,540,'editor','~/.snowflake/connections.toml');
highlight(130,405,160,56);
lines(['[learn]','account = "myorg-myaccount"','user = "AN"','password = "********"','authenticator = "username_password_mfa"','warehouse = "COMPUTE_WH"'],140,447,42,70);
frame(90,880,1320,250,'terminal');
lines(['$ chmod 600 ~/.snowflake/connections.toml','$ snow connection test -c learn'],140,1020,40,65);
const gy=1880,s=0.5,head=gy-790*s;
person(280,gy,{s,mood:'unsure',look:1});person(980,gy,{s,mood:'happy',look:-1});
cLabel('tuan',240,gy-210,{side:'left'});cLabel('an',940,gy-210,{side:'left'});
rect(1160,1520,210,310,{strokeWidth:3.4});line(1230,1550,1300,1550,{strokeWidth:2.4});
text('approve?',1265,1670,40);rect(1205,1715,120,55,{strokeWidth:2.4});text('yes',1265,1756,40);
cBubble('that file never goes into git.',380,1265,{to:[290,head],size:44,maxW:400});
cBubble('never. it stays in my home folder.',1050,1265,{to:[985,head],size:44,maxW:420});
signature();
