// size: 1500x2000
// out: comics/ingestion/images/3-08-new-shape.png
// kit: tools/comic-kit.js
// Reader gets: a source can add, remove, rename or retype a field without warning, and the quiet changes are the dangerous ones.
const w3=(s,size)=>{const t=text(s,0,-100,size,'start');const w=t.getComputedTextLength();t.remove();return w;};
document.fonts.load('40px hand').then(()=>{
cCaption('13 january. tuan ships a new version of the app. nobody tells an.',150,{size:62});
text('booking 570',350,370,48);text('booking 571',1130,370,48);
rect(130,400,440,450);rect(910,400,440,450);
[['id','id'],['listing_id','listing_id'],['nights 4','night_count 5'],['amount 1680000','amount 2950000'],['','channel app']].forEach(([a,b],i)=>{
  const y=480+i*80;if(a)text(a,170,y,44,'start');text(b,950,y,44,'start');});
[[480,170+w3('id',44),950],[560,170+w3('listing_id',44),950],[720,170+w3('amount 1680000',44),950]].forEach(([y,x1,x2])=>line(x1+20,y-15,x2-20,y-15,{strokeWidth:2.4}));
arrow([[170+w3('nights 4',44)+20,625],[930,625]],{stroke:BLUE,strokeWidth:3.6});
text('what the old load does:',130,950,44,'start',GREY);
highlight(130+w3('nights: ',44)-8,1062,w3('NULL, no error',44)+16,60);
['channel: ignored, no error','nights: NULL, no error','amount "n/a" in booking 577: stops'].forEach((l,i)=>text(l,130,1030+i*78,44,'start'));
const gy=1900,s=0.45,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
person(1170,gy,{s,mood:'unsure',look:-1});
cLabel('tuan',285,1760,{side:'left'});cLabel('an',1215,1760);
cBubble('small cleanup. better names!',420,1340,{to:[332,head-6],size:48,maxW:420});
cBubble('my new bookings have no nights.',1080,1340,{to:[1168,head-6],size:48,maxW:420});
signature();
});
