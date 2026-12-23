// size: 1500x2000
// out: comics/dashboards/images/3-02-a-script-is-a-page.png
// kit: tools/comic-kit.js
// Reader gets: Streamlit turns a python script into a web page, and each st. call draws one thing on it.
cCaption('linh wants to see the numbers herself. an writes a short script, and streamlit makes it a page.',130,{size:60,maxW:1300});
highlight(62,932,485,50);
frame(40,350,940,690,'editor','homestay_page.py');
lines(['import duckdb','import streamlit as st','','DB = "data/homestay.duckdb"','','with duckdb.connect(DB, read_only=True) as con:','    sql = "SELECT count(*) FROM dim_listings"','    listings = con.execute(sql).fetchone()[0]','','st.title("Homestay")','st.metric("Listings", listings)'],70,475,38,49);
frame(40,1070,940,200,'terminal');
lines(['$ streamlit run homestay_page.py','Local URL: http://localhost:8501'],70,1190,40,52);
frame(1000,640,470,630,'browser','localhost:8501');
text('Homestay',1235,930,70);
text('Listings',1235,1020,42);
text('120',1235,1150,120);
line(440,903,1065,908,{stroke:GREY,strokeWidth:2,roughness:0.8});
line(560,953,1150,1008,{stroke:GREY,strokeWidth:2,roughness:0.8});
const gy=1895,s=0.45,head=gy-790*s;
person(130,gy,{s,mood:'happy',look:1});
person(1370,gy,{s,mood:'happy',look:-1});
cBubble('you built a website?',480,1380,{to:[145,head],size:46,maxW:560});
cBubble('i wrote a script. streamlit draws the page.',910,1590,{to:[1355,head],size:44,maxW:470});
cLabel('linh',180,1810);cLabel('an',1320,1810,{side:'left'});
signature();
