// size: 1500x2000
// out: comics/correlation-vs-causation/images/1-08-the-test.png
// kit: tools/comic-kit.js
// kit: comics/correlation-vs-causation/kit.js
// Reader gets: in an A/B test chance decides who gets the change. It spreads the hosts who care over both halves, about evenly, so a big difference most likely comes from the photos (randomisation).
cCaption('cut the string.\nlet chance choose 12 homes for photos.',150,{size:64,maxW:1300});
// a hat with 24 numbers
ell(750,520,360,70,{strokeWidth:3.4});ell(750,520,230,40,{strokeWidth:3});
curve([[636,528],[648,600],[672,660],[750,676],[828,660],[852,600],[864,528]],{strokeWidth:3.4});
[[655,440,'14',-1],[750,415,'8',0],[845,440,'19',1]].forEach(([x,y,t])=>{rect(x-38,y-36,76,64,{strokeWidth:2.6,fill:'#fff',fillStyle:'solid'});text(t,x,y+14,46);});
text('so hosts who care',930,410,46,'start');text('land in both halves',930,466,46,'start');
arrow([[640,600],[520,625],[400,700]],{strokeWidth:4});arrow([[860,600],[980,625],[1100,700]],{strokeWidth:4});
highlight(1120,520,290,84);text('A/B test',1265,582,60);
// the string between the host and the photos is cut
ccHand(215,435,0.5);text('a host',290,400,46,'start');text('who cares',290,456,46,'start');
ccString([[215,437],[213,470],[204,505]]);ccString([[222,535],[216,555],[215,578]]);ccTag('photos',215,578,230,84,50);
line(180,508,268,530,{strokeWidth:3.4});line(180,535,268,508,{strokeWidth:3.4});ell(286,537,38,28,{strokeWidth:3});ell(286,502,38,28,{strokeWidth:3});
const A=[1,3,5,7,8,11,12,15,18,21,22,23],B=[2,4,6,9,10,13,14,16,17,19,20,24];
[[70,A,'A: photos'],[780,B,'B: no photos yet']].forEach(([x,g,t],k)=>{rect(x,720,650,500,{strokeWidth:3.4});text(t,x+325,785,54);
  g.forEach((h,i)=>{const cx=x+100+(i%4)*150,by=915+Math.floor(i/4)*130;ccHouse(cx,by,92);text(String(h),cx,by-14,42);
    if(!k){rect(cx+30,by-34,42,32,{strokeWidth:2.4,fill:'#fff',fillStyle:'solid',roughness:0.8});ell(cx+51,by-18,17,17,{strokeWidth:2.2,roughness:0.6});}});});
text('before the test: 175 bookings',395,1280,42);text('before the test: 225 bookings',1105,1280,42);
text('add photos, wait, then compare how much each half grew.',750,1355,46);
const gy=1860,s=0.54,head=gy-790*s;
person(200,gy,{s,look:1});person(1270,gy,{s,look:-1,mood:'happy'});
cBubble('so a difference comes\nfrom the photos?',600,1512,{to:[240,head+30],size:44,maxW:560});
cBubble('or from luck. 24 homes are few,\nso only a big difference counts.',780,1782,{to:[1215,head+80],size:42,maxW:760});
cLabel('linh',244,gy-170);cLabel('an',1312,gy-130);
signature();
