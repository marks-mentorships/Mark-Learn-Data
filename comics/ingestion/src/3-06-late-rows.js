// size: 1500x2000
// out: comics/ingestion/images/3-06-late-rows.png
// kit: tools/comic-kit.js
// Reader gets: some changes arrive late, behind the watermark, so start each fetch a few hours earlier.
const w3=(s,size)=>{const t=text(s,0,-100,size,'start');const w=t.getComputedTextLength();t.remove();return w;};
document.fonts.load('40px hand').then(()=>{
cCaption('booking 121 was cancelled at 20:15. the API only shows it a day later.',150,{size:62});
text('11 january',90,400,44,'start',GREY);
const X=m=>150+(m-1140)*5.45,a=X(1160),b=X(1215),c=X(1240),e=X(1340),ly=800;
add(rc.rectangle(a,560,e-a,ly-560,O({stroke:'none',fill:'#bbb',fillStyle:'hachure',hachureGap:22,fillWeight:1.6})));
line(70,ly,1430,ly,{strokeWidth:3.4});
line(a,ly-15,a,ly+15);line(e,480,e,ly+20,{strokeWidth:5});
text('watermark',e,455,44);
[[b,'121','20:15'],[c,'122','20:40']].forEach(([x,n,t])=>{line(x,720,x,ly);rect(x-45,625,90,90,{fill:'#fff',fillStyle:'solid'});text(n,x,688,44);text(t,x,ly+60,40);});
text('19:20',a,ly+60,40);text('22:20',e,ly+60,40);
ell(b,670,150,150,{stroke:BLUE,strokeWidth:3.6});
rect(b-20,450,230,66,{stroke:'none',fill:'#fff',fillStyle:'solid'});text('late rows',(b+c)/2,500,44);
const bw=w3('look back 3 hours',44);
rect((a+e)/2-bw/2-10,905,bw+20,60,{stroke:'none'});text('look back 3 hours',(a+e)/2,950,44);
curve([[a,885],[a+20,905],[(a+e)/2-bw/2-20,935]]);curve([[e,885],[e-20,905],[(a+e)/2+bw/2+20,935]]);
const t1='day 3 from the watermark: ',t2='day 3 with the lookback: ';
highlight(180+w3(t2,44)-8,1125,w3('56 rows',44)+16,60);
text(t1+'46 rows, 121 stays paid',180,1060,44,'start');text(t2+'56 rows, 121 is cancelled',180,1170,44,'start');
line(105,1025,145,1065,{strokeWidth:5});line(145,1025,105,1065,{strokeWidth:5});
curve([[100,1150],[120,1172],[150,1125]],{strokeWidth:5});
const gy=1900,s=0.45,head=gy-790*s;
person(330,gy,{s,pose:'think',mood:'unsure',look:1});
person(1170,gy,{s,mood:'neutral',look:-1});
cLabel('an',285,1760,{side:'left'});cLabel('tuan',1215,1760);
cBubble('i get ten extra rows. the merge doesn\u2019t mind.',400,1350,{to:[335,head-6],size:44,maxW:560});
cBubble('one of my servers was offline. sorry.',1120,1350,{to:[1165,head-6],size:44,maxW:440});
signature();
});
