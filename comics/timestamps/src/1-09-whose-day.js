// size: 1500x2000
// out: comics/timestamps/images/1-09-whose-day.png
// kit: tools/comic-kit.js
// kit: comics/timestamps/kit.js
// Reader gets: a date needs a place too. 02:30 on the 4th in Hanoi is still the 3rd in UTC, so convert to the business time zone first, then take the date.
cCaption('now every dashboard counts days in UTC.\nwhat if a guest in Hanoi books at 02:30?',130,{size:60,maxW:1400});
// 1 hour = 34 px. Hanoi midnight of the 4th at x=470, UTC midnight 7 hours later
const h=34,m=470,u=m+7*h,pin=m+2.5*h;
const strip=(y,cut,name,a,b)=>{line(60,y,1440,y,{strokeWidth:3.2});line(60,y+190,1440,y+190,{strokeWidth:3.2});line(cut,y-25,cut,y+215,{strokeWidth:5});
  text(name,60,y-35,52,'start');text(a,cut===m?cut-35:pin-40,y+118,60,'end');text(b,cut+(cut===m?290:35),y+118,60,'start');};
highlight(m+4,600,7*h-8,190);
strip(600,m,'the day in Hanoi','3 january','4 january');strip(940,u,'the day in UTC','3 january','4 january');
// the next midnight in Hanoi. the one in UTC is off the page
const next=m+24*h;line(next,575,next,815,{strokeWidth:5});text('5 jan',next+78,715,48);
line(pin,603,pin,1130,{strokeWidth:4,stroke:BLUE,roughness:0.6});
tsPin(pin,600,1.35);text('a guest books, 02:30 on the 4th',pin+75,460,48,'start');
text('19:30, still the 3rd',pin,1215,48);
line(m,862,u,862,{strokeWidth:3});[m,u].forEach(x=>line(x,848,x,876,{strokeWidth:3}));text('7 hours',u+25,877,44,'start');
const gy=1850,s=0.55,head=gy-790*s;
person(170,gy,{s,look:1,mood:'unsure'});person(1330,gy,{s,look:-1,mood:'happy'});
cBubble('i count the 4th.\nwhere is this guest?',640,1420,{to:[215,head+55],size:48,maxW:600});
cBubble('convert to Hanoi first,\nthen take the date.',800,1698,{to:[1285,head+85],size:46,maxW:640});
lines(['some teams use UTC days. fine too,','if every report does the same.'],690,1900,40,50,'middle',GREY);
cLabel('hoa',215,gy-90,{size:44});cLabel('an',1285,gy-10,{size:44,side:'left'});
signature();
