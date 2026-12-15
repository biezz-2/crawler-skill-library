# MCP CSL

Endpoint: `POST https://csl.biezz.my.id/mcp`, Streamable HTTP dual-era
stateless. Era modern 2026-07-28: `server/discover`, `_meta` protocolVersion,
header `MCP-Protocol-Version`/`Mcp-Method`/`Mcp-Name`. Era legacy
2025-11-25 & 2025-06-18: `initialize` tanpa session id. GET/DELETE: 405.

Tools baca-saja: search_skills, get_skill, get_skill_md, list_categories,
catalog_stats, recommend_skills. Resources: csl://catalog,
csl://skill/<slug>, csl://skill/<slug>/SKILL.md. Prompts: use_skill,
compare_skills. Tanpa autentikasi (katalog publik), rate limit 120/menit/IP
burst 40, body maks 64 KiB, timeout 5 detik, konkurensi 256, Origin
allowlist. Env `CSL_MCP_*` di docs/MCP-BUILD.md bagian 9.3; saklar darurat
`CSL_MCP_ENABLED=0`. Reload katalog: POST /api/admin/reload-catalog (admin)
atau otomatis saat catalog.json berubah. Isi SKILL.md data pihak ketiga.

Konfigurasi klien dan status hidup: https://csl.biezz.my.id/mcp.html
