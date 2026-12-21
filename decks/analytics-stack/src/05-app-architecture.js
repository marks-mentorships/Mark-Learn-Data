// size: 2000x1125
// out: decks/analytics-stack/images/05-app-architecture.png
// Reader gets: an app has three parts: the front end you click, the back end that runs the rules, and the app database that stores every record.
text('what\u2019s inside an app',1000,115,80);
const X=[100,770,1490], BW=440;
// front end: the screen you click
const fy=frame(X[0],280,BW,330,'browser');
text('listing 2',X[0]+BW/2,fy+90,46);
rect(X[0]+BW/2-90,fy+140,180,70,{strokeWidth:3});text('book',X[0]+BW/2,fy+190,44);
// back end: the rules
rect(X[1],280,BW,330,{strokeWidth:3});
lines(['GET /listings','POST /bookings','check, then save'],X[1]+40,370,40,70);
// app db: stores every record
highlight(X[2]-10,255,BW+20,380);
cyl(X[2]+50,280,BW-100,330);
text('app db',X[2]+BW/2,445,52);
text('users, listings,',X[2]+BW/2,510,36,'middle',GREY);text('bookings',X[2]+BW/2,555,36,'middle',GREY);
// request / response, read / write
arrow([[X[0]+BW+15,400],[X[0]+BW+115,385],[X[1]-15,400]],{strokeWidth:3});text('request',(X[0]+BW+X[1])/2,365,38);
arrow([[X[1]-15,520],[X[0]+BW+115,535],[X[0]+BW+15,520]],{strokeWidth:3});text('response',(X[0]+BW+X[1])/2,585,38);
arrow([[X[1]+BW+15,400],[X[1]+BW+115,385],[X[2]+35,400]],{strokeWidth:3});text('write',(X[1]+BW+X[2])/2,365,38);
arrow([[X[2]+35,520],[X[1]+BW+115,535],[X[1]+BW+15,520]],{strokeWidth:3});text('read',(X[1]+BW+X[2])/2,585,38);
// names
[['front end','what you see and click','browser or phone app'],['back end','the rules, on a server','python, java, node...'],['app database','stores every record','MySQL, Postgres']]
  .forEach(([a,b,c],i)=>{text(a,X[i]+BW/2,710,56);text(b,X[i]+BW/2,770,40,'middle',GREY);text(c,X[i]+BW/2,822,40,'middle',GREY);});
text('analytics data starts here: in the app db',1000,960,46);
arrow([[1460,945],[1600,920],[1700,860]],{stroke:BLUE,strokeWidth:3});
signature();
