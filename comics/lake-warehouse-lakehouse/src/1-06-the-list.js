// size: 1500x2000
// out: comics/lake-warehouse-lakehouse/images/1-06-the-list.png
// kit: tools/comic-kit.js
// kit: comics/lake-warehouse-lakehouse/kit.js
// Reader gets: a table format, such as Iceberg, Delta Lake or Hudi, keeps a list of the files that are the table now. a write swaps the list in one step (atomic), so readers see all of it or none. in Iceberg one such list is a snapshot.
cCaption('a lakehouse hangs a list on the wall. only the files on the list count.',130,{size:62,maxW:1200});
// one scene: the house with its list, the files in the water, the answer a reader gets
const scene=(y,title,list,rows,n,ans,hl)=>{
  text(title,1440,y-70,48,'end');
  lHouse(90,y,410,295,{roof:120,stilts:150});
  lList(125,y+25,340,list,rows,{size:42,hl});
  lWave(0,1500,y+375);
  lFile(560,y+410,215,145,['until','6 april'],{size:42});
  [237,238,239,240,241].forEach((id,i)=>lFile(800+i*130,y+410,110,145,[String(id)],{size:42,dash:i>=n}));
  text('a reader counts',1050,y+90,46);text(ans,1050,y+225,130);
  arrow([[530,y+170],[680,y+178],[850,y+180]],{strokeWidth:3});};
scene(460,'what if the job stops after three files?','list 1',['until 6 april'],3,'236',false);
line(60,1090,1440,1090,{strokeWidth:2,stroke:GREY});
scene(1290,'all five are there. swap the list in one step.','list 2',['until 6 april','237, 238, 239,','240, 241'],5,'241',true);
text('a table format keeps the list: Iceberg, Delta Lake, Hudi',610,1935,40,'middle',GREY);
text('all or nothing: an atomic swap',1440,1275,40,'end',GREY);
signature();
