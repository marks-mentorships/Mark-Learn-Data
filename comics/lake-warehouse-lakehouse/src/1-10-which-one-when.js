// size: 1500x2000
// out: comics/lake-warehouse-lakehouse/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// kit: comics/lake-warehouse-lakehouse/kit.js
// Reader gets: mostly tables, SQL and a small team: warehouse. photos, logs and raw files: lake. very big tables that several engines share: lakehouse. many teams use a lake and a warehouse together.
cCaption('mostly tables? start with a warehouse. add the lake for the rest.',125,{size:62,maxW:1200});
const card=(y,name,ls,tag)=>{rect(60,y,1380,345,{strokeWidth:3});if(tag)highlight(550,y+30,330,68);
  text(name,565,y+82,60,'start');if(tag)text(tag,1400,y+75,44,'end');
  text('take this when',565,y+150,42,'start',GREY);ls.forEach((l,i)=>text(l,565,y+215+i*62,46,'start'));};
card(280,'warehouse',['you have mostly tables, you write','SQL, and the team is small.'],'start here');
cyl(140,305,330,295);lTable(152,405,[['id',100,'end'],['amount',206,'end']],[[237,'3,700,000'],[238,'400,000']],{size:38,rh:48});
card(650,'lake',['you keep photos, logs and raw files,','and somebody keeps them in order.']);
lWave(90,520,715);lFile(110,755,210,75,['photo.jpg'],{size:38,rot:-6});lFile(300,825,190,75,['app.log'],{size:38,rot:6});lFile(110,900,230,75,['raw.csv'],{size:38,rot:-3});
card(1020,'lakehouse',['several engines share very big tables,','and somebody does the chores.']);
lHouse(190,1120,230,105,{roof:70,stilts:60});text('the list',305,1187,42);
lWave(90,520,1262);[0,1,2].forEach(i=>lFile(125+i*125,1288,105,58,['file'],{size:38}));
const gy=1885,s=0.58,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});cLabel('an',230+75*s,gy-130*s);
cBubble('we take two. bookings go to the warehouse, logs and photos to the lake.',860,1600,{to:[285,head+30],size:50,maxW:640});
text('the lakehouse can wait until a second',790,1868,42,'middle',GREY);text('engine needs the same big tables.',790,1921,42,'middle',GREY);
signature();
