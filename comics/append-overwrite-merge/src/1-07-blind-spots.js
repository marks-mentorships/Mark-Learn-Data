// size: 1500x2000
// out: comics/append-overwrite-merge/images/1-07-blind-spots.png
// kit: tools/comic-kit.js
// kit: comics/append-overwrite-merge/kit.js
// Reader gets: append keeps the doubles until somebody drops them by id, overwrite misses a late row of an older day, and a plain merge keeps deleted rows and needs a real key.
cCaption('so is one of them always right?\nno. each one has a blind spot.',150,{size:64,maxW:1400});
const X=[255,750,1245];
[500,1000].forEach(x=>line(x,310,x,1820,{strokeWidth:2,stroke:GREY}));
['append','overwrite','merge'].forEach((t,i)=>text(t,X[i],375,66));
[['what if nobody','cleans the pile?'],['what if booking 42','(31 december) comes','late, on 4 january?'],['what if the app','deletes booking 43?']].forEach((l,i)=>lines(l,X[i],455,42,56,'middle'));
pile(105,1270,300,110,[['43'],['44'],['43'],['44']],{size:64});
dayBox(605,950,290,320,'4 january',[['43'],['44']],{ch:92,size:58,lab:46,m:20});
bCard(650,720,200,92,'42','',{size:58,dash:1});crossAt(905,766,1.1);
rack(1055,910,380,180,[['43','43'],['44','44']],{size:58,vsize:64,tab:110});
text('gone in the app',1245,840,44,'middle',GREY);arrow([[1245,855],[1248,875],[1245,900]],{strokeWidth:3});
[['the doubles stay.','every sum counts','them again.'],['the job fills only the','box of 4 january.','42 never gets in.'],['a plain merge keeps','it. a row with no id','comes in twice.']].forEach((l,i)=>lines(l,X[i],1390,42,58,'middle'));
line(60,1590,1440,1590,{strokeWidth:3});
text('repair',X[0],1665,42,'middle',GREY);text('repair',X[1],1665,42,'middle',GREY);text('repair',X[2],1665,42,'middle',GREY);
[['drop doubles by id','when you read'],['refill the last','few days too'],['let the app only','mark it as deleted']].forEach((l,i)=>lines(l,X[i],1735,44,60,'middle'));
text('merge: compare updated_at, so an old version never wins.',60,1895,42,'start',GREY);
signature();
