// size: 1500x2000
// out: comics/data-modeling/images/2-02-a-key-of-our-own.png
// kit: tools/comic-kit.js
// Reader gets: a surrogate key is a number your model makes up, so each row of a dimension has its own key that does not depend on the app.
// tb2(x,y,cols,rows): table with a header rule; cols = [[name,width,'start'|'end'],...], each column at a fixed x
const tb2=(x,y,cols,rows,sz=40,rh=62)=>{const w=cols.reduce((a,c)=>a+c[1],0);
  rect(x,y,w,rh*(rows.length+1),{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let cx=x;cols.forEach(([n,cw,al='start'],i)=>{const tx=al==='end'?cx+cw-22:cx+22;
    text(n,tx,y+rh*0.7,sz,al,GREY);rows.forEach((r,j)=>text(r[i],tx,y+rh*(j+1)+rh*0.7,sz,al,r[i]==='...'?GREY:INK));cx+=cw;});};
cCaption('until now an used the app\u2019s ids. now each guest gets a key of our own.',150,{size:62,maxW:1250});
text('ours: a surrogate key',110,320,44,'start');arrow([[230,342],[240,380],[235,420]],{strokeWidth:2.6});
text('the app\u2019s: a natural key',560,390,44,'start');arrow([[555,382],[500,390],[465,422]],{strokeWidth:2.6});
text('dim_guest',1390,475,46,'end');
highlight(122,498,218,372);
tb2(120,500,[['guest_key',230,'end'],['guest_id',220,'end'],['full_name',410],['country_name',410]],
  [['1','10','Seoyeon Kim','South Korea'],['2','11','Khoa Nguyen','Vietnam'],['3','12','Seoyeon Kim','South Korea'],
   ['...','...','...','...'],['55','5','Jia Koh','Singapore']]);
const y=frame(100,910,1300,180,'editor','dim_guest');
text('row_number() OVER (ORDER BY u.email) AS guest_key',140,y+70,40,'start');
text('numbered by email, so key and id differ',750,1145,40,'middle',GREY);
const gy=1870,s=0.55,head=gy-790*s;
person(230,gy,{s,mood:'neutral',look:1});
person(1260,gy,{s,mood:'happy',look:-1});
cBubble('my ids were not good enough?',460,1330,{to:[245,head-6],size:44,maxW:400});
cBubble('two systems can use the same id for different people. ours never clash.',820,1610,{to:[1220,head+10],size:44,maxW:520});
cLabel('tuan',280,1730);cLabel('an',1305,1730);
signature();
