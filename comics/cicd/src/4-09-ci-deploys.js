// size: 1500x2000
// out: comics/cicd/images/4-09-ci-deploys.png
// kit: tools/comic-kit.js
// Reader gets: a workflow does the deploy after the checks, only from main, and one at a time.
cCaption('tuan approves, an merges pull request 12, and a workflow does the deploy.',130,{size:60});
const t=frame(60,270,1380,590,'editor','deploy.yml');
highlight(148,t+70,258,50);
lines(['  deploy:','    needs: check',"    if: github.ref == 'refs/heads/main'",'    runs-on: ubuntu-latest','    environment: production','    concurrency:','      group: deploy-production','      cancel-in-progress: false','    ...'],100,t+52,38,52);
[['after the checks',1,412,1088],['only main',2,768,1248],['one at a time',5,422,1172],['let a running deploy finish',7,644,958]].forEach(([s,i,a,b])=>{
  const y=t+52+i*52;text(s,1420,y,38,'end',GREY);line(a,y-12,b,y-12,{strokeWidth:2,roughness:0.8});});
text('two merges, one minute apart',750,925,46);
line(470,955,470,1180,{strokeWidth:3});
[['10:00','deploy A starts'],['10:01','deploy B waits'],['10:03','A ends, B starts'],['10:06','B ends']].forEach(([h,w],i)=>{const y=990+i*60;
  ell(470,y-13,22,22,{fill:INK,fillStyle:'solid',strokeWidth:1.5});text(h,430,y,42,'end');text(w,520,y,42,'start');});
const gy=1880,s=0.55,head=gy-790*s;
person(190,gy,{s,pose:'rest',mood:'happy',look:1});
person(1310,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('not from my laptop?',560,1340,{to:[250,head+40],size:44,maxW:500});
cBubble('your laptop has your files. main has the checked ones.',860,1650,{to:[1250,head+40],size:44,maxW:500});
cLabel('an',220,1720);cLabel('tuan',1280,1800,{side:'left'});
signature();
