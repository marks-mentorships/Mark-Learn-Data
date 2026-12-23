// size: 1500x2000
// out: comics/cicd/images/4-08-stop-at-the-first-failure.png
// kit: tools/comic-kit.js
// Reader gets: a script runs on after a failed line unless you tell it to stop, so a deploy script starts with set -euo pipefail.
const tick=(x,y,r=30)=>{ell(x,y,r*2,r*2,{strokeWidth:2.6,roughness:1});line(x-r*0.5,y,x-r*0.12,y+r*0.42,{strokeWidth:3.6,roughness:0.8});line(x-r*0.12,y+r*0.42,x+r*0.52,y-r*0.42,{strokeWidth:3.6,roughness:0.8});};
const cross=(x,y,r=30)=>{ell(x,y,r*2,r*2,{strokeWidth:2.6,roughness:1});line(x-r*0.42,y-r*0.42,x+r*0.42,y+r*0.42,{strokeWidth:3.6,roughness:0.8});line(x+r*0.42,y-r*0.42,x-r*0.42,y+r*0.42,{strokeWidth:3.6,roughness:0.8});};
const sign=(x,y)=>{line(x,y,x,y+170,{strokeWidth:4});line(x-45,y+170,x+45,y+170,{strokeWidth:3});rect(x-110,y-42,220,78,{fill:'#fff',fillStyle:'solid',strokeWidth:3});text('current',x,y+12,46);};
cCaption('a shell script does not stop when a line fails. a deploy script has to.',130,{size:60});
const t=frame(90,270,1320,560,'editor','scripts/deploy.sh');
highlight(118,t+12,306,50);
lines(['set -euo pipefail','...','STAYS_DB="$new/stays.duckdb" dbt build --target prod','...','python scripts/smoke_test.py "$new/stays.duckdb"','...','mv "$new/stays.duckdb" "$release/stays.duckdb"','ln -sfn "$release" "$DEPLOY_DIR/current"','echo "deployed $VERSION"'],130,t+48,38,52);
text('same bad data, twice',750,885,40,'middle',GREY);
rect(60,910,670,540,{strokeWidth:2.6});rect(770,910,670,540,{strokeWidth:2.6});
text('without the first line',395,968,44);text('with it',1105,968,44);
text('deployed 1.4.0',395,1040,42);
lines(['smoke test failed:','city_revenue is empty'],1105,1030,40,50,'middle');
text('exit code 0',220,1160,42);tick(380,1145,30);text('a lie',430,1160,42,'start');
text('exit code 1',1060,1160,42);cross(1225,1145,30);
sign(200,1260);arrow([[315,1262],[380,1255],[445,1265]],{strokeWidth:3});
cyl(460,1195,150,170);text('1.4.0, empty',535,1405,42);
sign(910,1260);arrow([[1025,1262],[1090,1255],[1155,1265]],{strokeWidth:3});
rect(1172,1212,146,135,{stroke:'none',fill:GREY,fillStyle:'hachure',hachureGap:14});cyl(1170,1195,150,170);text('1.3.0, full',1245,1405,42);
const gy=1880,s=0.55,head=gy-790*s;
person(190,gy,{s,mood:'happy',look:1});
cBubble('it failed, and readers still have yesterday\u2019s good file.',830,1660,{to:[255,head+50],size:46,maxW:640});
cLabel('an',220,1720);
signature();
