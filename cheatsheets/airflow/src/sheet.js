// size: 2480x3508
// out: cheatsheets/airflow/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the Airflow patterns of the course on one page, in course order.
csSheet({title:'Airflow',slug:'airflow',sub:'Airflow 3. UI: port 8090, or 8091 (Docker). airflow commands: export (box 7), then uv run.',boxes:[
  {title:'start and check',items:[
    [['./start.sh','docker compose up -d'],'Stages 0-2 (standalone), then Stage 3 (Celery)','apart'],
    ['airflow dags list-import-errors','why is my DAG missing?'],
  ]},
  {title:'write a DAG',items:[
    ['from airflow.sdk import dag, task','the two decorators you always need'],
    [['@dag(schedule="@daily", catchup=False,','     start_date=datetime(2024, 1, 1))','def my_pipeline():'],'from datetime import datetime'],
    [['@task','def extract():','    return {"rows": 100}'],'one task. write it inside the DAG function'],
    ['load(transform(extract()))','pass data: return values become XComs'],
    ['a >> [b, c] >> d','order only: b and c run together, d waits'],
    ['my_pipeline()','last line. without it there is no DAG'],
  ]},
  {title:'config, operators, data',items:[
    ['airflow variables set course_env learning','save a Variable'],
    ['env = Variable.get("course_env")','from airflow.sdk. read it inside a task'],
    [['airflow connections add my_db \\','--conn-type postgres --conn-host localhost'],'save how to reach a system'],
    [['BashOperator(task_id="run_script",','  bash_command="echo \'Hello\' && date")'],'in airflow.providers.standard.operators.bash'],
    [['HttpHook(method="GET",','  http_conn_id="http_example").run("/get")'],'in airflow.providers.http.hooks.http'],
    [['ti.xcom_push(key="key1", value="value1")','ti.xcom_pull(task_ids="producer",','             key="key1")'],'push and pull by key. ti = context["ti"]','apart'],
  ]},
  {title:'schedule and trigger',items:[
    ['schedule="0 6 * * *"','cron: minute hour day month weekday'],
    ['catchup=True','also run every missed interval'],
    [['CronDataIntervalTimetable("0 6 * * *",','    timezone="UTC")'],'as schedule=, sets data_interval_start/end'],
    [['airflow dags trigger manual_trigger \\','  --conf \'{"env": "learning"}\''],'unpause first. read it from dag_run.conf'],
    ['params={"env": Param("dev",type="string")}','typed input. read context["params"]["env"]'],
  ]},
  {title:'wait, connect, branch',items:[
    [['FileSensor(task_id="wait_for_file",','  filepath="/tmp/trigger.txt",','  mode="reschedule", poke_interval=5)'],'wait for a file. needs fs_default connection'],
    [['@task(outlets=[my_asset])','@dag(schedule=[my_asset])'],'my_asset = Asset("s3://..."): update starts a DAG','apart'],
    [['TriggerDagRunOperator(task_id="trigger",','  trigger_dag_id="trigger_target_dag")'],'start another DAG from a task'],
    ['process_item.expand(item=get_items())','one task copy per list item'],
    [['@task.branch','@task.short_circuit'],'return the next task_id / return False to stop','apart'],
  ]},
  {title:'failures and limits',items:[
    ['@task(trigger_rule="all_done")','run even if an upstream task failed'],
    [['@task(retries=2,','  retry_delay=timedelta(seconds=5))'],'try a failed task again'],
    ['@task(pool="limited_pool", pool_slots=2)','use 2 slots of a pool made in Admin > Pools'],
    ['@dag(max_active_runs=2,max_active_tasks=8)','limit runs, and tasks in each run'],
    ['pytest exercises/stage3/dag_unit_test.py','run with uv run. no Airflow server needed'],
  ]},
  {title:'backfill past dates with the course CLI (unpause the DAG first)',wide:true,items:[
    [['export AIRFLOW_HOME=$PWD/.airflow AIRFLOW__CORE__DAGS_FOLDER=$PWD/exercises','uv run airflow backfill create --dag-id backfill \\','    --from-date 2026-04-14 --to-date 2026-04-16'],'the export points every uv run airflow command at the Airflow that ./start.sh runs'],
  ]},
]});
