// size: 2480x3508
// out: cheatsheets/cicd/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the checks, workflow lines and release commands of the course on one page, in course order.
csSheet({title:'CI/CD',slug:'cicd',sub:'ruff 0.17, sqlfluff 4.6, pytest 9.2, dbt 1.12 on DuckDB, GitHub Actions, act 0.2.99',boxes:[
  {title:'lint Python and SQL',items:[
    ['ruff check .','find mistakes. exit 0 = passed, 1 = failed'],
    ['ruff check --fix stays/extra.py','rewrites the file with the safe fixes'],
    ['ruff format --check .','fail if unformatted. no --check: rewrites'],
    ['sqlfluff lint warehouse/models','check SQL and Jinja (set up in .sqlfluff)'],
    ['sqlfluff fix warehouse/models','rewrites the SQL files'],
  ]},
  {title:'pre-commit hooks',items:[
    ['pre-commit install','run the hooks on every git commit'],
    ['pre-commit run --all-files','check every file, not only staged ones'],
    ['git commit --no-verify -m "Add export"','skips the hooks, so CI must check again'],
  ]},
  {title:'tests',items:[
    ['pytest -v tests/test_total.py','run one file, list every test'],
    ['pytest -q -m slow','run only the tests marked slow'],
    [['with pytest.raises(ValueError):','    parse_price("-3")'],'pass only if the call raises'],
    [['@pytest.mark.parametrize(','    ("raw", "expected"), [("12,5", 12.5)])'],'above a test: run it for each pair'],
  ]},
  {title:'a workflow',items:[
    [['on:','  pull_request:','    branches: [main]'],'run on pull requests into main'],
    [['- uses: actions/checkout@v7','- uses: astral-sh/setup-uv@v10.4.2','- run: uv sync --locked'],'get the code, uv and the locked packages'],
    ['needs: [lint, test]','start a job only after these pass'],
    [['shell: bash','run: uv run pytest | tee test-report.txt'],'without shell: bash a failure is hidden'],
    ['actionlint','check the workflow files. no output = ok'],
  ]},
  {title:'jobs, secrets and act',items:[
    ['python-version: ["3.12", "3.13"]','matrix: one job each. keep the quotes'],
    [['env:','  WEATHER_KEY: ${{ secrets.WEATHER_KEY }}'],'give one step a secret'],
    [['run: echo "tag=v1.2.0" >> "$GITHUB_OUTPUT"'],'set a step output. the step needs an id'],
    ['act -l --trust-project-actrc','list jobs. the flag trusts the .actrc file'],
    [['act push --trust-project-actrc \\','  -W .github/workflows/demo.yml'],'run one workflow in Docker'],
  ]},
  {title:'dbt in CI',items:[
    ['dbt build --target ci','in warehouse/: models and tests, ci schema'],
    ['DBT_SCHEMA=pr_12 dbt build --target ci','own schema (profile uses env_var)'],
    [['dbt build --target prod','mkdir -p ../prod-state','cp target/manifest.json ../prod-state/'],'after a prod build, save its state'],
    [['dbt build --target ci \\','  --select state:modified+ \\','  --defer --state ../prod-state'],'build changes, read the rest from prod'],
  ]},
  {title:'release and deploy',items:[
    ['uv version --short','print the version in pyproject.toml'],
    ['git tag -a v1.3.0 -m "Release 1.3.0"','make an annotated tag'],
    ['git push origin v1.3.0','push the tag: a plain push leaves it behind'],
    [['gh release create "$GITHUB_REF_NAME" \\','  --verify-tag --generate-notes'],'publish the release from the tag'],
    ['environment: production','the job deploys to this environment'],
    [['concurrency:','  group: deploy-production','  cancel-in-progress: false'],'one deploy at a time'],
    ['set -euo pipefail','stop the deploy script on the first error'],
    ['ln -sfn "$release" "$DEPLOY_DIR/current"','switch or roll back: replaces the link'],
  ]},
]});
