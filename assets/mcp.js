// Status hidup MCP + daftar tools dari tools/list runtime.
(function () {
  var pill = document.getElementById("mcpStatus");
  var tbody = document.getElementById("mcpToolsBody");
  if (!pill) return;
  var META = {
    "io.modelcontextprotocol/protocolVersion": "2026-07-28",
    "io.modelcontextprotocol/clientInfo": { name: "csl-mcp-page", version: "1" },
    "io.modelcontextprotocol/clientCapabilities": {}
  };
  function rpc(method, name, params) {
    var headers = {
      "Content-Type": "application/json",
      "Accept": "application/json, text/event-stream",
      "MCP-Protocol-Version": "2026-07-28",
      "Mcp-Method": method
    };
    if (name) headers["Mcp-Name"] = name;
    params = params || {};
    params._meta = META;
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 5000);
    return fetch("/mcp", {
      method: "POST", headers: headers, signal: ctrl.signal,
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: method, params: params })
    }).then(function (r) {
      clearTimeout(timer);
      if (r.status === 429) throw new Error("rate");
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    });
  }
  function setStatus(kind, text) {
    pill.dataset.state = kind;
    pill.innerHTML = "<i aria-hidden=\"true\"></i> " + text;
  }
  function check() {
    var t0 = performance.now();
    rpc("server/discover").then(function (d) {
      if (!d.result || !d.result.supportedVersions) throw new Error("bad");
      return rpc("tools/call", "catalog_stats", { name: "catalog_stats", arguments: {} })
        .then(function (s) {
          var total = s.result && s.result.structuredContent && s.result.structuredContent.total;
          var ms = Math.round(performance.now() - t0);
          setStatus("live", "Server hidup · " + (total || "?") + " skill · " + ms + " ms dari browser kamu");
        });
    }).catch(function (e) {
      if (e.message === "rate") setStatus("limited", "Terlalu banyak permintaan, coba lagi sebentar");
      else setStatus("down", "Server tidak merespons. Katalog statis tetap bisa dibuka.");
    });
    rpc("tools/list").then(function (d) {
      if (!tbody || !d.result || !d.result.tools) return;
      tbody.innerHTML = d.result.tools.map(function (t) {
        var td = document.createElement("td");
        td.textContent = t.description || "";
        return "<tr><td><code>" + t.name + "</code></td><td>" + td.innerHTML + "</td></tr>";
      }).join("");
    }).catch(function () { /* tabel statis tetap tampil */ });
  }
  check();
  setInterval(function () { if (!document.hidden) check(); }, 60000);
})();
