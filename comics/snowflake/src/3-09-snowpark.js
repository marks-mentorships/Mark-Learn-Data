// size: 1500x2000
// out: comics/snowflake/images/3-09-snowpark.png
// kit: tools/comic-kit.js
// Reader gets: with snowpark you write python steps, nothing runs until the last one, and then it goes to the warehouse as SQL.
const tb=(x,y,cw,rh,rows,fs=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x;cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.7,fs,'middle',i?INK:GREY);c+=cw[j];});});};
cCaption('for whole tables an uses snowpark. it waits until someone asks for a result.',150,{size:62});
frame(50,300,1150,400,'editor','snowpark');
highlight(278,555,258,52);
lines(['payments = session.table("RAW.RAW_PAYMENTS")','totals = (payments.group_by("PAYMENT_METHOD")','          .agg(sum_("AMOUNT").alias("TOTAL")))','totals.write.save_as_table("WORK.PAYMENT_TOTALS",','                           mode="overwrite")'],80,430,38,56);
const brace=(y1,y2)=>{const m=(y1+y2)/2;curve([[1215,y1],[1240,y1+15],[1240,m-15],[1258,m],[1240,m+15],[1240,y2-15],[1215,y2]],{roughness:0.8});};
brace(395,550);lines(['nothing','runs yet'],1280,465,40,50);
brace(565,665);lines(['now it','runs'],1280,607,40,50);
text('PAYMENT_TOTALS',W/2,765,44);
tb(400,790,[420,280],58,[['PAYMENT_METHOD','TOTAL'],['credit_card','87100'],['bank_transfer','41100'],['gift_card','20500'],['coupon','18500']],40);
text('cents',1130,960,40,'start',GREY);
const gy=1880,s=0.5,head=gy-790*s;

person(330,gy,{s,mood:'unsure',look:1});person(1150,gy,{s,mood:'happy',look:-1});
cLabel('tuan',280,1690,{side:'left'});cLabel('an',1200,1690);
cBubble('so the rows come to your laptop?',390,1250,{to:[330,head],size:44,maxW:420});
cBubble('no. python sends SQL. the rows stay in snowflake.',1060,1250,{to:[1145,head],size:44,maxW:500});
signature();
