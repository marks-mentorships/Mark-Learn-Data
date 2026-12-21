// size: 2000x1125
// out: decks/analytics-stack/images/33-scd-types.png
// Reader gets: when a product's department changes there are three fixes, and adding a new row (type 2) keeps old reports unchanged.
text('slowly changing dimensions',1000,115,80);
const tbl=(x,y,cw,head,rows,rh=66)=>{const w=cw.reduce((a,b)=>a+b,0);rect(x,y,w,rh*(rows.length+1));line(x+8,y+rh,x+w-8,y+rh,{strokeWidth:2.4});
  let cx=x;cw.forEach((c,j)=>{if(j)line(cx,y+8,cx,y+rh*(rows.length+1)-8,{strokeWidth:1.6,stroke:GREY});
    text(head[j],cx+16,y+rh-20,38,'start',GREY);rows.forEach((r,i)=>text(r[j],cx+16,y+rh*(i+2)-20,40,'start'));cx+=c;});return w;};
const H4=['product_key','description','department','sku'];
const C4=[270,380,260,230];
highlight(40,415,1210,300);   // type 2 panel
text('type 1: overwrite',60,205,50,'start');
tbl(60,235,C4,H4,[['12345','IntelliKidz 1.0','Strategy','ABC922-Z']]);
ell(835,325,252,76,{stroke:BLUE,strokeWidth:3});
text('old Education reports',1290,298,42,'start');
text('silently change',1290,350,42,'start');
text('type 2: add a row',60,470,50,'start');
tbl(60,495,C4,H4,[['12345','IntelliKidz 1.0','Education','ABC922-Z'],['25984','IntelliKidz 1.0','Strategy','ABC922-Z']]);
text('new orders use 25984',1290,575,42,'start');
text('old reports stay the same',1290,627,42,'start');
text('type 3: add a column',60,810,50,'start');
tbl(60,835,[270,380,260,370,230],['product_key','description','department','prior_department','sku'],[['12345','IntelliKidz 1.0','Strategy','Education','ABC922-Z']]);
text('keeps one old value',60,1030,42,'start',GREY);
signature();
