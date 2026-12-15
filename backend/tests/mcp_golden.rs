use csl_backend::mcp::{dispatch, load_snapshot, Era};
use serde_json::{json, Value};
use std::path::PathBuf;

fn snap() -> csl_backend::mcp::Snapshot {
    let root = PathBuf::from(env!("CARGO_MANIFEST_DIR")).parent().unwrap().to_path_buf();
    load_snapshot(&root).expect("snapshot katalog repo")
}
fn call(s: &csl_backend::mcp::Snapshot, era: Era, method: &str, params: Value) -> (u16, Value) {
    let req = json!({"jsonrpc":"2.0","id":1,"method":method,"params":params});
    let (st, out) = dispatch(s, era, &req);
    (st.as_u16(), out.unwrap_or(Value::Null))
}

#[test]
fn golden_modern_discover_and_tools() {
    let s = snap();
    let (st, v) = call(&s, Era::Modern, "server/discover", json!({}));
    assert_eq!(st, 200);
    assert_eq!(v["result"]["resultType"], "complete");
    assert_eq!(v["result"]["supportedVersions"][0], "2026-07-28");
    assert_eq!(v["result"]["cacheScope"], "public");
    let (_, v) = call(&s, Era::Modern, "tools/list", json!({}));
    let names: Vec<&str> = v["result"]["tools"].as_array().unwrap()
        .iter().map(|t| t["name"].as_str().unwrap()).collect();
    assert_eq!(names, ["catalog_stats","get_skill","get_skill_md","list_categories","recommend_skills","search_skills"]);
    assert_eq!(v["result"]["ttlMs"], 300000);
}

#[test]
fn golden_legacy_initialize() {
    let s = snap();
    let (st, v) = call(&s, Era::Legacy, "initialize",
        json!({"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"t","version":"1"}}));
    assert_eq!(st, 200);
    assert_eq!(v["result"]["protocolVersion"], "2025-11-25");
    assert!(v["result"].get("resultType").is_none());
    let (st, _) = call(&s, Era::Legacy, "notifications/initialized", json!({}));
    assert_eq!(st, 202);
    let (st, v) = call(&s, Era::Legacy, "ping", json!({}));
    assert_eq!(st, 200);
    assert_eq!(v["result"], json!({}));
}

#[test]
fn golden_tools_both_eras() {
    let s = snap();
    for era in [Era::Modern, Era::Legacy] {
        let (_, v) = call(&s, era, "tools/call",
            json!({"name":"search_skills","arguments":{"query":"video react","category":"video","limit":3}}));
        assert_eq!(v["result"]["isError"], false);
        assert!(v["result"]["structuredContent"]["total"].as_u64().unwrap() >= 1);
        let (_, v) = call(&s, era, "tools/call",
            json!({"name":"get_skill","arguments":{"slug":"remotion"}}));
        assert_eq!(v["result"]["structuredContent"]["slug"], "remotion");
        let (_, v) = call(&s, era, "tools/call",
            json!({"name":"get_skill_md","arguments":{"slug":"remotion"}}));
        assert!(v["result"]["structuredContent"]["text"].as_str().unwrap().len() > 100);
        let (_, v) = call(&s, era, "tools/call",
            json!({"name":"catalog_stats","arguments":{}}));
        assert_eq!(v["result"]["structuredContent"]["total"], 127);
        let (_, v) = call(&s, era, "tools/call",
            json!({"name":"list_categories","arguments":{}}));
        assert_eq!(v["result"]["structuredContent"]["categories"].as_array().unwrap().len(), 5);
        let (_, v) = call(&s, era, "tools/call",
            json!({"name":"recommend_skills","arguments":{"need":"landing page animasi 3d","limit":3}}));
        assert!(!v["result"]["structuredContent"]["results"].as_array().unwrap().is_empty());
        // slug salah -> isError + saran
        let (_, v) = call(&s, era, "tools/call",
            json!({"name":"get_skill","arguments":{"slug":"remotoin"}}));
        assert_eq!(v["result"]["isError"], true);
        // resources + prompts
        let (_, v) = call(&s, era, "resources/list", json!({}));
        assert_eq!(v["result"]["resources"].as_array().unwrap().len(), 128);
        let (_, v) = call(&s, era, "resources/read", json!({"uri":"csl://catalog"}));
        assert!(v["result"]["contents"][0]["text"].as_str().unwrap().contains("remotion"));
        let (_, v) = call(&s, era, "resources/read", json!({"uri":"csl://skill/remotion/SKILL.md"}));
        assert_eq!(v["result"]["contents"][0]["mimeType"], "text/markdown");
        let (_, v) = call(&s, era, "prompts/list", json!({}));
        assert_eq!(v["result"]["prompts"].as_array().unwrap().len(), 2);
        let (_, v) = call(&s, era, "prompts/get",
            json!({"name":"use_skill","arguments":{"slug":"remotion","project":"video promo produk 1080x1920"}}));
        assert!(v["result"]["messages"][0]["content"].as_array().unwrap().len() >= 2);
        let (_, v) = call(&s, era, "prompts/get",
            json!({"name":"compare_skills","arguments":{"slug_a":"remotion","slug_b":"hyperframes"}}));
        assert!(v["result"]["messages"].is_array());
    }
}

#[test]
fn negative_protocol() {
    let s = snap();
    let (st, v) = call(&s, Era::Modern, "subscriptions/listen", json!({}));
    assert_eq!(st, 404);
    assert_eq!(v["error"]["code"], -32601);
    let (st, v) = call(&s, Era::Modern, "tools/call",
        json!({"name":"tidak_ada","arguments":{}}));
    assert_eq!(st, 200);
    assert_eq!(v["error"]["code"], -32602);
    let (_, v) = call(&s, Era::Modern, "tools/call",
        json!({"name":"search_skills","arguments":{"limit":99}}));
    assert_eq!(v["error"]["code"], -32602);
    let (_, v) = call(&s, Era::Modern, "resources/read", json!({"uri":"csl://skill/tidak-ada"}));
    assert_eq!(v["error"]["code"], -32602);
    let (_, v) = call(&s, Era::Legacy, "resources/read", json!({"uri":"csl://skill/tidak-ada"}));
    assert_eq!(v["error"]["code"], -32002);
    let (st, _) = call(&s, Era::Modern, "ping", json!({}));
    assert_eq!(st, 404);
}

#[test]
fn leak_property_all_slugs() {
    let s = snap();
    for e in &s.entries {
        for (method, params) in [
            ("tools/call", json!({"name":"get_skill","arguments":{"slug":e.slug}})),
            ("tools/call", json!({"name":"get_skill_md","arguments":{"slug":e.slug}})),
            ("resources/read", json!({"uri":format!("csl://skill/{}", e.slug)})),
            ("resources/read", json!({"uri":format!("csl://skill/{}/SKILL.md", e.slug)})),
        ] {
            let (_, v) = call(&s, Era::Modern, method, params);
            let text = v.to_string();
            for bad in ["~/", "/home/", "local_path", "existing_skill", "thumbnail_candidate"] {
                assert!(!text.contains(bad), "{} bocor {bad} via {method}", e.slug);
            }
        }
    }
    let (_, v) = call(&s, Era::Modern, "resources/read", json!({"uri":"csl://catalog"}));
    assert!(!v.to_string().contains("~/"));
}
