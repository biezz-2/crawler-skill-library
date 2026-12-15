-- wrk2 -t4 -c64 -d60s -R1000 --latency -s scripts/loadtest/mcp_mix.lua http://127.0.0.1:8317/mcp
local slugs, words = {}, {'video','react','3d','landing','render','typography','shader','audio'}
for l in io.lines('scripts/loadtest/slugs.txt') do slugs[#slugs + 1] = l end
local META = '"_meta":{"io.modelcontextprotocol/protocolVersion":"2026-07-28","io.modelcontextprotocol/clientInfo":{"name":"loadtest","version":"1"},"io.modelcontextprotocol/clientCapabilities":{}}'
local function post(method, name, extra)
  local h = {['Content-Type'] = 'application/json', ['Accept'] = 'application/json, text/event-stream',
             ['MCP-Protocol-Version'] = '2026-07-28', ['Mcp-Method'] = method}
  if name then h['Mcp-Name'] = name end
  local body = '{"jsonrpc":"2.0","id":1,"method":"' .. method .. '","params":{' .. (extra or '') .. META .. '}}'
  return wrk.format('POST', '/mcp', h, body)
end
request = function()
  local r = math.random(100)
  if r <= 70 then
    return post('tools/call', 'search_skills', '"name":"search_skills","arguments":{"query":"' .. words[math.random(#words)] .. '","limit":10},')
  elseif r <= 90 then
    return post('tools/list')
  else
    return post('tools/call', 'get_skill_md', '"name":"get_skill_md","arguments":{"slug":"' .. slugs[math.random(#slugs)] .. '"},')
  end
end
