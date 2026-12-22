// size: 1500x2000
// out: comics/airflow/images/3-02-params.png
// kit: tools/comic-kit.js
// Reader gets: A dag can be run by hand, and params turn its inputs into a form with types and defaults.
const c3box=(x,y,w,h,s,o={})=>{rect(x,y,w,h,Object.assign({strokeWidth:2.8},o));text(s,x+w/2,y+h/2+13,o.fs||40);};
const c3tick=(x,y,r=26)=>{line(x-r,y,x-r*0.3,y+r*0.7,{strokeWidth:5});line(x-r*0.3,y+r*0.7,x+r,y-r*0.8,{strokeWidth:5});};
const c3cross=(x,y,r=24)=>{line(x-r,y-r,x+r,y+r,{strokeWidth:5});line(x-r,y+r,x+r,y-r,{strokeWidth:5});};
const c3code=(arr,x,y,w,size=40,lh=50)=>{rect(x,y,w,arr.length*lh+40,{strokeWidth:2.4});lines(arr,x+35,y+20+size,size,lh);};

cCaption('bao wants a report right now, for one city. an gives bao a form.',160,{size:60});
rect(330,300,840,370,{strokeWidth:3});line(330,375,1170,375,{strokeWidth:2.4});
text('Trigger city_report',750,348,44);
text('city',380,445,42,'start');
highlight(385,465,730,70);rect(385,465,730,70,{strokeWidth:2.4});text('Hanoi',410,513,42,'start');
text('which city to report',385,575,38,'start',GREY);
c3box(910,570,220,72,'Trigger',{fs:42});
const x=110,y=740;rect(70,695,1360,368,{strokeWidth:2.4});
lines(['@dag(','    schedule=None,','    params={','        "city": Param("Hanoi", type="string",'],x,y,40,43);
text('description="which city to report"),',x+362,y+172,40,'start');
lines(['    },',')','def city_report(): ...'],x,y+215,40,43);
arrow([[740,y+34],[600,y+24],[466,y+34]],{strokeWidth:2.4});
lines(['runs only when someone','or something starts it'],765,y+34,38,46,'start',GREY);

const gy=1875,s=0.5,head=gy-790*s;
person(280,gy,{s,mood:'neutral',look:1});
person(1220,gy,{s,mood:'neutral',look:-1});
cBubble('i pick a city and press trigger?',390,1240,{to:[290,head],size:44,maxW:460});
cBubble('yes. a wrong type is refused before the run starts.',1100,1240,{to:[1210,head],size:44,maxW:460});
cLabel('bao',280-70*s,gy-380*s,{side:'left'});
cLabel('an',1220+70*s,gy-380*s);
signature();
