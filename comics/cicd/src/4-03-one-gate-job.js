// size: 1500x2000
// out: comics/cicd/images/4-03-one-gate-job.png
// kit: tools/comic-kit.js
// Reader gets: require one gate job that needs all the others and always runs, because a skipped job counts as success.
const tick=(x,y,r=30)=>{ell(x,y,r*2,r*2,{strokeWidth:2.6,roughness:1});line(x-r*0.5,y,x-r*0.12,y+r*0.42,{strokeWidth:3.6,roughness:0.8});line(x-r*0.12,y+r*0.42,x+r*0.52,y-r*0.42,{strokeWidth:3.6,roughness:0.8});};
const cross=(x,y,r=30)=>{ell(x,y,r*2,r*2,{strokeWidth:2.6,roughness:1});line(x-r*0.42,y-r*0.42,x+r*0.42,y+r*0.42,{strokeWidth:3.6,roughness:0.8});line(x+r*0.42,y-r*0.42,x-r*0.42,y+r*0.42,{strokeWidth:3.6,roughness:0.8});};
const measure=(s,z)=>{const t=text(s,0,0,z,'start');const w=t.getComputedTextLength();t.remove();return w;};
const dashed={strokeLineDash:[14,12],disableMultiStroke:true};
cCaption('main asks for one check, not a list. that check asks all the others.',140,{size:60});
rect(100,270,340,100);text('lint',240,336,48);cross(385,320,30);
rect(580,270,340,100);text('test',720,336,48);tick(865,320,30);
rect(1060,270,340,100,dashed);text('warehouse',1230,312,44);text('skipped',1230,350,38,'middle',GREY);
rect(580,420,340,100);text('ci-ok',720,488,50);cross(865,470,30);
arrow([[270,380],[420,430],[570,460]],{strokeWidth:2.8});arrow([[750,378],[752,395],[750,415]],{strokeWidth:2.8});arrow([[1230,380],[1080,430],[930,460]],{strokeWidth:2.8});
const t=frame(90,530,1320,490,'editor','ci.yml');
const code=['  ci-ok:','    needs: [lint, test, warehouse]','    if: always()','    runs-on: ubuntu-latest','    steps:','      - run: |','          test "${{ needs.lint.result }}" = success','          test "${{ needs.test.result }}" = success','          test "${{ needs.warehouse.result }}" = success'];
highlight(130+measure('    ',38)-10,t+99,230,46);
lines(code,130,t+40,38,45);
rect(70,1035,660,150,{strokeWidth:2.6});rect(770,1035,660,150,{strokeWidth:2.6});
text('without always():',400,1076,40);
lines(['lint fails, ci-ok is skipped, and','skipped counts as success'],400,1122,38,46,'middle',GREY);
text('with always():',1100,1076,40);
text('ci-ok runs, and turns red',1100,1145,38,'middle',GREY);
const gy=1880,s=0.55,head=gy-790*s;
person(190,gy,{s,pose:'think',mood:'neutral',look:1});
person(1310,gy,{s,pose:'rest',mood:'neutral',look:-1});
cBubble('skipped counts as success? then my gate would open.',560,1340,{to:[250,head+40],size:44,maxW:500});
cBubble('exactly when it should stay shut.',860,1650,{to:[1250,head+40],size:44,maxW:500});
cLabel('an',220,1720);cLabel('tuan',1280,1800,{side:'left'});
signature();
