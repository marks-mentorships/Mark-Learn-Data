// size: 1500x2000
// out: comics/airflow/images/1-06-first-dag.png
// kit: tools/comic-kit.js
// Reader gets: A DAG is a Python function with `@dag` on top, and the call on the last line is what registers it.
cCaption('an\u2019s first dag is one short python file',170,{size:62,maxW:1360});
const ft=frame(70,270,1360,780,'editor','first_dag.py');
const code=['@dag(','    schedule="@daily",','    start_date=datetime(2024, 1, 1),','    catchup=False,',')','def first_dag():','    @task','    def hello():','        print("Hello from Airflow!")','','    hello()','','first_dag()'];
highlight(105,ft+639,240,56);
lines(code,120,ft+55,40,52);
[[1,'when to run',640],[2,'the earliest date',820],[3,'skip the missed days',600]].forEach(([i,n,x])=>{const y=ft+55+i*52;
  arrow([[950,y-12],[(x+950)/2,y-16],[x,y-12]],{strokeWidth:2,stroke:GREY});text(n,970,y,40,'start',GREY);});
const gy=1880,s=0.5,head=gy-790*s;
person(330,gy,{s,mood:'neutral',look:1});person(1110,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('forget the last line and airflow never sees your dag.',400,1230,{to:[340,head],size:46,maxW:500});
cBubble('it\u2019s just python. i can do this.',1110,1230,{to:[1105,head],size:46,maxW:480});
cLabel('tuan',330-70*s,gy-380*s,{side:'left'});cLabel('an',1110+70*s,gy-380*s);
signature();
