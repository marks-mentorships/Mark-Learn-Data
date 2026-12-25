// size: 2480x3508
// out: cheatsheets/docker/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the Docker and Compose commands of the course on one page, in course order.
csSheet({title:'Docker',slug:'docker',sub:'Docker Engine 24+ and Compose 2.20+. Mac, or Windows with WSL (Ubuntu).',boxes:[
  {title:'run containers',items:[
    ['docker pull alpine:3.25.1','download an image. starts nothing'],
    ['docker run --rm alpine:3.25.1 echo hello','run one command, then remove'],
    [['docker run -d --name web \\','  nginx:1.30.9-alpine'],'run in the background, with a name'],
    ['docker ps -a','all containers, stopped ones too'],
    [['docker stop web','docker start web'],'stop it, then start the same one','apart'],
    ['docker rm -f web','remove for good, even if running'],
  ]},
  {title:'look inside',items:[
    [['docker logs --tail 20 web','docker logs -f web'],'last 20 lines, or follow (Ctrl + C)','apart'],
    ['docker exec -it web sh','open a shell in a running container'],
    ["docker exec web sh -c 'echo ok > /ok.txt'",'the > runs inside the container'],
    [["docker inspect \\","  --format '{{.State.ExitCode}}' web"],'ask for one fact: the exit code'],
    ['docker cp web:/etc/nginx/nginx.conf .','copy a file out, even when stopped'],
  ]},
  {title:'ports, variables, data',items:[
    ['-p 127.0.0.1:18088:80','run flag: your port to container port'],
    [['-e CITY=Hanoi','--env-file app.env'],'run flags: set environment variables','apart'],
    ['-v "$PWD/site:/usr/share/nginx/html:ro"','run flag: your folder inside, read-only'],
    ['-v pgdata:/var/lib/postgresql/data','named volume: keeps Postgres 17 data'],
    ['--user "$(id -u):$(id -g)"','run flag: new files belong to you'],
    [['docker network create lab','docker run -d --name db --network lab \\','  -e POSTGRES_PASSWORD=learn-docker \\','  postgres:17.12-alpine'],'on lab, others reach it by the name db'],
  ]},
  {title:'write a Dockerfile',items:[
    [['FROM python:3.13.18-slim-bookworm','WORKDIR /app','COPY requirements.txt ./','RUN pip install -r requirements.txt','COPY report.py bookings.csv ./','CMD ["python", "report.py"]'],'install first, code last: fast rebuilds'],
    ['docker build -t report .','make an image from this folder'],
    [['ENTRYPOINT ["python", "report.py"]','CMD ["--city", "Hanoi"]'],'words after the image replace only CMD'],
    ['COPY --from=build /work/size.txt .','take a file from the FROM ... AS build'],
    ['**/exports','in .dockerignore: leave out, any depth'],
  ]},
  {title:'compose.yaml',items:[
    [['services:','  db:','    image: postgres:17.12-alpine','    environment:','      POSTGRES_PASSWORD: ${PW:?set PW}','    volumes:','      - pgdata:/var/lib/postgresql/data','volumes:','  pgdata:'],'${PW:?...} stops if PW is not set'],
    [['    healthcheck:','      test: ["CMD", "pg_isready",','       "-h", "127.0.0.1", "-U", "postgres"]','      interval: 2s','      retries: 15',
    '    depends_on:  # in another service','      db:','        condition: service_healthy'],'healthcheck: under db. depends_on: in your app','apart'],
  ]},
  {title:'run a stack and clean up',items:[
    ['docker compose up -d --build','start. --build picks up new code'],
    [['docker compose ps -a','docker compose logs -f db'],'state of each service, then its output','apart'],
    [['docker compose down','docker compose down -v'],'remove containers. -v also DELETES volumes','apart'],
    [['docker ps -a --filter label=team=finance','docker rm $(docker ps -aq \\','  --filter label=team=finance)'],'look first, then remove only those','apart'],
  ]},
]});
