// size: 1500x2000
// out: comics/scd-vs-snapshots/images/1-09-the-home-that-left.png
// kit: tools/comic-kit.js
// Reader gets: when a row is deleted, the daily copy stops showing it. a type 2 table needs someone to close the row, and a dbt snapshot ignores deletes unless you set hard_deletes.
const tick=(x,y)=>{curve([[x-34,y],[x-20,y+20],[x-12,y+26]],{strokeWidth:5});curve([[x-12,y+26],[x+6,y-8],[x+34,y-34]],{strokeWidth:5});};
const cross=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5});line(x+22,y-22,x-22,y+22,{strokeWidth:5});};

cCaption('what if the home is deleted?',150,{size:64});
text('a copy a day',385,270,52);text('type 2',1110,270,52);
[['tonight',310,true],['tomorrow night',610,false]].forEach(([t,y,has])=>{rect(60,y,650,265);line(60,y+68,710,y+68,{strokeWidth:2.4});text(t,90,y+48,42,'start',GREY);
  [['7','Bamboo Villa','1,500,000'],['8','Train Street Flat','900,000'],['9','Beach Cabin','450,000']].forEach(([n,h,p],i)=>{const yy=y+122+i*62;
    if(i===1&&!has){rect(80,yy-42,610,54,{stroke:GREY,strokeWidth:2.2,strokeLineDash:[12,10],roughness:0.6});text('no row',385,yy,40,'middle',GREY);return;}
    text(n,90,yy,40,'start');text(h,135,yy,40,'start');text(p,685,yy,40,'end');});});
rect(790,310,640,340);
[['title','Train Street Flat'],['nightly_price_vnd','900,000'],['valid_from','2020-05-20'],['valid_to','9999-12-31']].forEach(([k,v],i)=>{const y=378+i*76;text(k,820,y,40,'start',GREY);text(v,1400,y,44,'end');});
ell(1306,590,232,76,{stroke:BLUE,strokeWidth:4});
text('nobody closed the row,',1110,725,46);text('so "now" still says 900,000',1110,783,46);cross(1110,840);
text('a dbt snapshot has a setting for this: hard_deletes',750,975,44);
rect(150,1005,1200,235);
[['ignore','leaves the row open (the default)'],['invalidate','closes the row'],['new_record','adds a row that says "deleted"']].forEach(([k,v],i)=>{const y=1066+i*68;text(k,185,y,44,'start');text(v,520,y,42,'start',GREY);});
text('dbt 1.9 or later',1350,1288,38,'end',GREY);
const gy=1880,s=0.6,head=gy-790*s;
person(1130,gy,{s,pose:'think',mood:'unsure',look:-1});
cBubble('the home still looks open, until a job closes the row.',560,1610,{to:[1072,head+50],size:50,maxW:500});
cLabel('an',1190,1760);
signature();
