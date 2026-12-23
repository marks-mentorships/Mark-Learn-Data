// size: 2480x3508
// out: cheatsheets/ai-agents/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the agent patterns of the course on one page, in course order.
csSheet({title:'AI agents',slug:'ai-agents',sub:'Anthropic Python SDK, MCP Python SDK 2, Snowflake. Python 3.11 or later.',boxes:[
  {title:'work with a coding agent',items:[
    ['dbt build --select <model>+','an AGENTS.md rule: run before "done"'],
    [['select count(*), count(distinct order_id)',"from {{ ref('fct_orders') }};"],'fan-out check: the two counts should match'],
  ]},
  {title:'call Claude',items:[
    ['client = anthropic.Anthropic()','reads ANTHROPIC_API_KEY'],
    ['messages = [{"role": "user", "content": q}]','the conversation starts with your question'],
    [['reply = client.messages.create(','  model="claude-haiku-5-5", max_tokens=512,','  system=SYSTEM, messages=messages)'],'one call. system sets the rules'],
    [['next(b.text for b in reply.content','     if b.type == "text")'],'read the text of the reply'],
    ['tool_choice={"type": "tool", "name": "..."}','force one tool by name: structured output'],
  ]},
  {title:'give it tools',items:[
    [['{"name": "run_sql", "description": "...",',' "input_schema": {"type": "object",','   "properties": {"sql":{"type":"string"}},','   "required": ["sql"]}}'],'one tool in the tools=TOOLS list'],
    [['for block in reply.content:','    if block.type == "tool_use":'],'every tool call: read .name, .input, .id'],
    [['{"type": "tool_result",',' "tool_use_id": block.id,',' "content": json.dumps(result)}'],'your answer to one tool call'],
  ]},
  {title:'run the agent loop',items:[
    ['for turn in range(1, max_turns + 1):','always cap the number of turns'],
    [['messages.append({"role": "assistant",','  "content": reply.content})'],'first keep what Claude said'],
    ['if reply.stop_reason != "tool_use": break','no more tool calls: stop'],
    [['messages.append({"role": "user",','  "content": results})'],'all tool results go in one user turn'],
    ['"is_error": True','add to a tool_result when the tool failed'],
  ]},
  {title:'guard it',items:[
    [['USE ROLE LEARN_READER;','USE SECONDARY ROLES NONE;'],'a session that can only read'],
    [['ALTER SESSION SET','  STATEMENT_TIMEOUT_IN_SECONDS = 30;',"ALTER SESSION SET QUERY_TAG='learn-agent';"],'stop slow queries, tag every query'],
    ['SELECT WITH SHOW DESCRIBE DESC EXPLAIN','your SQL guard: first words, one statement'],
    [['tokens += (reply.usage.input_tokens','  + reply.usage.output_tokens)'],'count tokens, stop over the budget'],
    [['input(f"Run {sql}? [y/N] ")','  .strip().lower() == "y"'],'ask a person before the query runs'],
  ]},
  {title:'share tools with MCP',items:[
    [['from mcp.server import MCPServer','mcp = MCPServer("learn-snowflake")'],'make a server'],
    [['@mcp.tool()','def describe_table(table: str) -> dict:','    """Get the column names and types."""'],'a tool. the docstring describes it'],
    ['mcp.run()','serve over stdio'],
    [['async with stdio_client(params) as (r, w):',' async with ClientSession(r, w) as session:','  await session.initialize()','  await session.list_tools()','  await session.call_tool(name, args)'],'client: start, list, call'],
    [['claude mcp add \\','  --env SNOWFLAKE_CONNECTION=learn_svc \\','  --transport stdio --scope project \\','  learn-snowflake -- uv run --directory \\','  /path/to/learn_ai_agents python \\','  exercises/stage5/mcp_server.py'],'add it to Claude Code. /mcp lists it'],
  ]},
  {title:'measure it with evals',items:[
    [['{"id": "order_count",',' "question": "How many orders ...?",',' "sql": "SELECT COUNT(*) FROM ..."}'],'a case: SQL gives the true answer'],
    [['abs(number - expected) <=','  max(0.01, 0.01 * abs(expected))'],'pass: a number within 1%'],
    ['pass_rate = passed / total','run every case after each change'],
  ]},
]});
