// size: 1500x2000
// out: comics/dashboards/images/3-03-from-the-top-again.png
// kit: tools/comic-kit.js
// Reader gets: when the reader changes a widget, Streamlit runs the whole script again from the first line.
cCaption('linh picks another city. the whole script runs again, from line one.',150,{size:62,maxW:1250});
highlight(222,968,445,54);
const box=(x,y,ls)=>{rect(x,y,610,180);lines(ls,x+305,y+(ls.length>1?78:105),44,56,'middle');};
box(110,310,['1  the script runs,','top to bottom']);
box(780,310,['2  the page appears:','Hanoi $394,020']);
box(780,930,['3  linh picks Da Nang']);
box(110,930,['4  the script runs again:','Da Nang $316,520']);
frame(130,540,1240,340,'editor','revenue_app.py');
lines(['st.title("Paid revenue, March 2026")','city = st.selectbox("City", ["Hanoi", "Da Nang"], key="city")','revenue = load_revenue(city)','st.metric("Paid revenue", f"${revenue:,.0f}")'],160,670,38,56);
arrow([[722,400],[750,396],[776,400]]);
arrow([[1392,420],[1445,520],[1448,860],[1396,980]]);
arrow([[778,1020],[750,1016],[724,1020]]);
arrow([[106,990],[52,860],[52,520],[104,420]],{stroke:BLUE,strokeWidth:4});
lines(['a widget = a control on the page','nothing in a variable survives from run to run'],W/2,1165,40,50,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
text('City',330,1600,40,'start');rect(330,1625,310,80);text('Da Nang',355,1680,42,'start');line(575,1655,595,1675);line(595,1675,615,1655);
person(150,gy,{s,pose:'point',to:[330,1665],mood:'happy',look:1});
person(1330,gy,{s,look:-1});
cBubble('i only clicked once.',420,1385,{to:[165,head],size:44,maxW:560});
cBubble('one click, one full run.',1030,1365,{to:[1320,head],size:44,maxW:400});
cLabel('linh',220,1840);cLabel('an',1270,1840,{side:'left'});
signature();
