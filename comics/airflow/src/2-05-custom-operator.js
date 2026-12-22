// size: 1500x2000
// out: comics/airflow/images/2-05-custom-operator.png
// kit: tools/comic-kit.js
// Reader gets: When nothing fits, write your own: the hook knows how to connect, the operator decides what to do.
cCaption("nobody ships a check for an's tables. so an writes one, once, for every dag.",110,{size:58,maxW:1250});
const yc=frame(70,230,1360,770,'editor');
highlight(284,yc+590,812,50);
lines(['class WarehouseHook(BaseHook):','    def count(self, table): ...','','class DataQualityOperator(BaseOperator):','    def __init__(self, table, min_rows=1, **kwargs):','        super().__init__(**kwargs)','        self.table = table','        self.min_rows = min_rows','','    def execute(self, context):','        n = WarehouseHook().count(self.table)','        if n < self.min_rows:','            raise ValueError(f"{self.table} has {n} rows")'],110,yc+50,38,48);
text('how to connect',1100,yc+50,40,'middle',GREY);
text('what to do',1100,yc+50+3*48,40,'middle',GREY);
rect(70,1025,460,90); text('check_bookings',255,1083,42);
line(450,1048,495,1093,{strokeWidth:5}); line(495,1048,450,1093,{strokeWidth:5});
text('ValueError: bookings has 42 rows',580,1083,42,'start');
text('min_rows=100',580,1142,40,'start',GREY);
const gy=1900,s=0.45,head=gy-790*s;
person(280,gy,{s,pose:'think',mood:'unsure',look:1});
person(1220,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('an',235,gy-180,{side:'left'}); cLabel('tuan',1265,gy-180);
cBubble('42 bookings in a day? something is broken.',370,1325,{to:[285,head-6],size:44,maxW:440});
cBubble('raise an error and the task fails. good.',1100,1325,{to:[1215,head-6],size:44,maxW:440});
signature();
