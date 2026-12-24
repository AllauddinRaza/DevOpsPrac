// Stateful In-Browser Linux + DevOps CLI Sandbox Engine
// Supports real hierarchical FS, redirection (> / >>), real Unix pipes (|),
// chmod (octal & symbolic), chown, grep, awk, sed, cut, sort, uniq, head, tail, wc,
// find, tree, tar, systemctl, journalctl, ss, df, du, free, git, docker, terraform, kubectl, helm, argocd, trivy, gitleaks.
window.DevOpsTerminal = (function () {
  const FS_KEY = "devops_hub_linux_fs_v2";

  function makeFile(content, mode = "0644", owner = "devops") {
    return { type: "file", content, mode, owner, mtime: "Dec 24 10:15" };
  }
  function makeDir(children = {}, mode = "0755", owner = "devops") {
    return { type: "dir", children, mode, owner, mtime: "Dec 24 10:00" };
  }

  function createInitialFS() {
    return makeDir({
      home: makeDir({
        devops: makeDir({
          ".ssh": makeDir({
            id_ed25519: makeFile("-----BEGIN OPENSSH PRIVATE KEY-----\nMOCK-KEY-DO-NOT-SHARE\n-----END OPENSSH PRIVATE KEY-----\n", "0644", "devops"),
            "id_ed25519.pub": makeFile("ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI devops@hub.qzz.io\n", "0644", "devops")
          }, "0700", "devops"),
          portfolio: makeDir({
            ".env.example": makeFile("PORT=8080\nENV=production\nLOG_LEVEL=info\nDB_HOST=db.internal\n"),
            Dockerfile: makeFile("FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --only=production\nCOPY . .\nUSER node\nHEALTHCHECK CMD wget -qO- http://localhost:3000/health || exit 1\nCMD [\"npm\", \"start\"]\n"),
            deploy: makeDir({
              "app.sh": makeFile("#!/usr/bin/env bash\nset -euo pipefail\necho \"Health check OK: https://devops.qzz.io\"\n", "0644", "devops")
            }),
            k8s: makeDir({
              "api.yaml": makeFile("apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: api\nspec:\n  replicas: 2\n  template:\n    spec:\n      containers:\n        - name: api\n          image: ghcr.io/me/api:1.2.0\n          ports:\n            - containerPort: 8080\n")
            }),
            logs: makeDir({
              "nginx-error.log": makeFile(
                "2026/12/24 10:14:02 [error] connect() failed (111: Connection refused) -> upstream: http://127.0.0.1:8080 (502 Bad Gateway)\n" +
                "2026/12/24 10:14:09 [error] connect() failed (111: Connection refused) -> upstream: http://127.0.0.1:8080 (502 Bad Gateway)\n" +
                "2026/12/24 10:15:11 [warn] upstream timed out while reading response header\n"
              ),
              "app.log": makeFile(
                "2026-12-24T10:13:55Z INFO starting api on port 8000\n" +
                "2026-12-24T10:14:01Z ERROR database password env var missing (DB_PASS)\n" +
                "2026-12-24T10:14:02Z ERROR shutting down gracefully\n" +
                "2026-12-24T10:14:30Z INFO retry attempt 1\n" +
                "2026-12-24T10:14:31Z ERROR database connection refused\n"
              ),
              "access.log": makeFile(
                "192.168.10.5 GET /health 200 2ms\n" +
                "203.0.113.42 POST /api/login 502 45ms\n" +
                "203.0.113.42 POST /api/login 502 48ms\n" +
                "198.51.100.7 GET /api/jobs 200 18ms\n" +
                "203.0.113.42 GET /api/profile 502 41ms\n" +
                "198.51.100.7 GET /api/jobs 200 15ms\n" +
                "10.0.0.12 GET /metrics 200 4ms\n" +
                "203.0.113.42 POST /api/login 502 52ms\n"
              ),
              "old-debug.log": makeFile("x".repeat(4800) + "\n[DEBUG] huge rotated log filling disk!\n")
            }),
            backups: makeDir({}),
            scripts: makeDir({})
          })
        })
      }),
      etc: makeDir({
        nginx: makeDir({
          "nginx.conf": makeFile("server {\n  listen 80;\n  server_name devops.qzz.io;\n  location / { proxy_pass http://127.0.0.1:8080; }\n}\n")
        })
      }),
      var: makeDir({
        log: makeDir({
          "syslog": makeFile("Dec 24 10:14:00 eu-prod systemd[1]: api.service entered failed state.\nDec 24 10:14:02 eu-prod nginx[412]: 502 Bad Gateway upstream 127.0.0.1:8080\n")
        })
      })
    });
  }

  function defaultMeta() {
    return {
      cwd: "/home/devops/portfolio",
      user: "devops",
      env: { HOME: "/home/devops", USER: "devops", SHELL: "/bin/bash", ENV: "production", REGION: "eu-west-1" },
      users: ["root", "devops", "www-data"],
      services: { nginx: "active", api: "failed", docker: "active", ssh: "active" },
      diskPct: 92,
      gitBranch: "main",
      staged: false,
      dockerBuilt: false,
      dockerRunning: false,
      tfInit: false,
      k8sFixed: false,
      replicas: 1
    };
  }

  let fsRoot = createInitialFS();
  let meta = defaultMeta();

  function loadSandbox() {
    try {
      const saved = JSON.parse(localStorage.getItem(FS_KEY) || "null");
      if (saved && saved.fsRoot && saved.meta) {
        fsRoot = saved.fsRoot;
        meta = { ...defaultMeta(), ...saved.meta };
      }
    } catch { /* ignore */ }
  }
  function saveSandbox() {
    try { localStorage.setItem(FS_KEY, JSON.stringify({ fsRoot, meta })); } catch { /* ignore */ }
  }
  loadSandbox();

  function modeToRwx(mode) {
    const map = { "0": "---", "1": "--x", "2": "-w-", "3": "-wx", "4": "r--", "5": "r-x", "6": "rw-", "7": "rwx" };
    const m = String(mode).padStart(4, "0").slice(-3);
    return m.split("").map((d) => map[d] || "---").join("");
  }

  function resolvePath(inputPath) {
    let p = (inputPath || ".").trim();
    if (p === "~") p = meta.env.HOME;
    else if (p.startsWith("~/")) p = meta.env.HOME + p.slice(1);
    const base = p.startsWith("/") ? [] : meta.cwd.split("/").filter(Boolean);
    for (const part of p.split("/")) {
      if (!part || part === ".") continue;
      if (part === "..") base.pop();
      else base.push(part);
    }
    return "/" + base.join("/");
  }

  function getNode(absPath) {
    const parts = absPath.split("/").filter(Boolean);
    let cur = fsRoot;
    for (const part of parts) {
      if (!cur || cur.type !== "dir" || !cur.children[part]) return null;
      cur = cur.children[part];
    }
    return cur;
  }

  function getParent(absPath) {
    const parts = absPath.split("/").filter(Boolean);
    if (!parts.length) return { parent: null, name: "" };
    const name = parts.pop();
    const parent = getNode("/" + parts.join("/"));
    return { parent, name };
  }

  function tokenize(cmd) {
    const tokens = [];
    let cur = "", quote = null;
    for (let i = 0; i < cmd.length; i++) {
      const ch = cmd[i];
      if (quote) {
        if (ch === quote) quote = null;
        else cur += ch;
      } else if (ch === "'" || ch === '"') {
        quote = ch;
      } else if (/\s/.test(ch)) {
        if (cur) { tokens.push(cur); cur = ""; }
      } else {
        cur += ch;
      }
    }
    if (cur) tokens.push(cur);
    return tokens;
  }

  function expandEnv(str) {
    return str.replace(/\$(\w+)/g, (_, k) => (meta.env[k] !== undefined ? meta.env[k] : ""));
  }

  function splitPipes(str) {
    const segs = [];
    let cur = "", quote = null;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (quote) { if (ch === quote) quote = null; cur += ch; }
      else if (ch === "'" || ch === '"') { quote = ch; cur += ch; }
      else if (ch === "|") { segs.push(cur.trim()); cur = ""; }
      else cur += ch;
    }
    if (cur.trim()) segs.push(cur.trim());
    return segs;
  }

  function runSingle(rawSeg, stdin) {
    let redirect = null, append = false;
    let seg = rawSeg;
    const redMatch = seg.match(/^(.*?)\s*(>>|>)\s*(\S+)\s*$/);
    if (redMatch && !seg.trim().startsWith("curl")) {
      seg = redMatch[1].trim();
      append = redMatch[2] === ">>";
      redirect = redMatch[3];
    }

    const args = tokenize(seg).map((t) => (t.startsWith("$") ? expandEnv(t) : t));
    if (!args.length) return { out: "", cls: "" };
    const cmd = args[0];
    const rest = args.slice(1);
    let out = "", cls = "";

    const setErr = (m) => { out = m; cls = "t-err"; };
    const setOk = (m) => { out = m; cls = "t-ok"; };

    if (cmd === "pwd") {
      out = meta.cwd;
    } else if (cmd === "whoami") {
      out = meta.user;
    } else if (cmd === "hostname") {
      out = "lisbon-prod-01.devops.qzz.io";
    } else if (cmd === "id") {
      out = `uid=1000(${meta.user}) gid=1000(${meta.user}) groups=1000(${meta.user}),27(sudo),999(docker)`;
    } else if (cmd === "uname") {
      out = rest.includes("-a")
        ? "Linux lisbon-prod-01 6.8.0-49-generic #49-Ubuntu SMP x86_64 GNU/Linux"
        : "Linux";
    } else if (cmd === "date") {
      out = new Date().toUTCString();
    } else if (cmd === "uptime") {
      out = "10:42:18 up 42 days, 7:15, 1 user, load average: 0.24, 0.31, 0.28";
    } else if (cmd === "echo") {
      out = rest.map(expandEnv).join(" ");
    } else if (cmd === "which") {
      out = rest[0] ? `/usr/bin/${rest[0]}` : "Usage: which <command>";
    } else if (cmd === "env" || cmd === "printenv") {
      out = Object.entries(meta.env).map(([k, v]) => `${k}=${v}`).join("\n");
    } else if (cmd === "export") {
      const kv = rest.join(" ");
      const m = kv.match(/^([A-Za-z_]\w*)=(.*)$/);
      if (m) { meta.env[m[1]] = m[2]; setOk(`Exported ${m[1]}=${m[2]}`); }
      else setErr("Usage: export KEY=VALUE");
    } else if (cmd === "cd") {
      const target = resolvePath(rest[0] || "~");
      const node = getNode(target);
      if (!node || node.type !== "dir") setErr(`cd: ${rest[0] || "~"}: No such directory`);
      else { meta.cwd = target; out = ""; }
    } else if (cmd === "ls") {
      const flags = rest.filter((a) => a.startsWith("-")).join("");
      const targetArg = rest.find((a) => !a.startsWith("-")) || ".";
      const abs = resolvePath(targetArg);
      const node = getNode(abs);
      if (!node) setErr(`ls: cannot access '${targetArg}': No such file or directory`);
      else if (node.type === "file") out = flags.includes("l") ? `-${modeToRwx(node.mode)} 1 ${node.owner} ${node.owner} ${String(node.content.length).padStart(5)} ${node.mtime} ${targetArg}` : targetArg;
      else {
        const showAll = flags.includes("a");
        const longFmt = flags.includes("l");
        let names = Object.keys(node.children).sort();
        if (!showAll) names = names.filter((n) => !n.startsWith("."));
        if (longFmt) {
          const rows = [];
          if (showAll) rows.push(`drwxr-xr-x  2 ${node.owner} ${node.owner}  4096 ${node.mtime} .`);
          for (const n of names) {
            const c = node.children[n];
            const dchar = c.type === "dir" ? "d" : "-";
            const sz = c.type === "dir" ? 4096 : c.content.length;
            rows.push(`${dchar}${modeToRwx(c.mode)}  1 ${c.owner} ${c.owner} ${String(sz).padStart(5)} ${c.mtime} ${n}${c.type === "dir" ? "/" : ""}`);
          }
          out = `total ${rows.length * 4}\n` + rows.join("\n");
        } else {
          out = names.map((n) => (node.children[n].type === "dir" ? n + "/" : n)).join("  ");
        }
      }
    } else if (cmd === "tree") {
      const abs = resolvePath(rest[0] || ".");
      const node = getNode(abs);
      if (!node || node.type !== "dir") setErr(`tree: ${rest[0] || "."}: Not a directory`);
      else {
        const lines = [abs];
        const walk = (dir, prefix) => {
          const keys = Object.keys(dir.children).sort();
          keys.forEach((k, i) => {
            const last = i === keys.length - 1;
            const c = dir.children[k];
            lines.push(`${prefix}${last ? "└── " : "├── "}${k}${c.type === "dir" ? "/" : ""}`);
            if (c.type === "dir") walk(c, prefix + (last ? "    " : "│   "));
          });
        };
        walk(node, "");
        out = lines.join("\n");
      }
    } else if (cmd === "mkdir") {
      const pFlag = rest.includes("-p");
      const targets = rest.filter((a) => !a.startsWith("-"));
      if (!targets.length) setErr("Usage: mkdir [-p] <dir>");
      else {
        for (const t of targets) {
          const abs = resolvePath(t);
          if (pFlag) {
            let cur = fsRoot;
            for (const part of abs.split("/").filter(Boolean)) {
              if (!cur.children[part]) cur.children[part] = makeDir({}, "0755", meta.user);
              cur = cur.children[part];
            }
          } else {
            const { parent, name } = getParent(abs);
            if (!parent || parent.type !== "dir") { setErr(`mkdir: cannot create '${t}': No parent dir (use -p)`); break; }
            if (parent.children[name]) { setErr(`mkdir: cannot create '${t}': File exists`); break; }
            parent.children[name] = makeDir({}, "0755", meta.user);
          }
        }
        if (!cls) setOk(`Created directory: ${targets.join(", ")}`);
      }
    } else if (cmd === "touch") {
      const targets = rest.filter((a) => !a.startsWith("-"));
      if (!targets.length) setErr("Usage: touch <file>");
      else {
        for (const t of targets) {
          const abs = resolvePath(t);
          const { parent, name } = getParent(abs);
          if (!parent || parent.type !== "dir") { setErr(`touch: cannot touch '${t}': No such directory`); break; }
          if (!parent.children[name]) parent.children[name] = makeFile("", "0644", meta.user);
          else parent.children[name].mtime = "Dec 24 10:42";
        }
        if (!cls) setOk(`Touched: ${targets.join(", ")}`);
      }
    } else if (cmd === "cp") {
      const srcs = rest.filter((a) => !a.startsWith("-"));
      if (srcs.length < 2) setErr("Usage: cp [-r] <src> <dst>");
      else {
        const sNode = getNode(resolvePath(srcs[0]));
        const dstAbs = resolvePath(srcs[1]);
        if (!sNode) setErr(`cp: cannot stat '${srcs[0]}': No such file or directory`);
        else {
          const dNode = getNode(dstAbs);
          if (dNode && dNode.type === "dir") {
            const { name } = getParent(resolvePath(srcs[0]));
            dNode.children[name] = JSON.parse(JSON.stringify(sNode));
          } else {
            const { parent, name } = getParent(dstAbs);
            if (!parent) { setErr(`cp: invalid destination '${srcs[1]}'`); }
            else parent.children[name] = JSON.parse(JSON.stringify(sNode));
          }
          if (!cls) setOk(`Copied ${srcs[0]} -> ${srcs[1]}`);
        }
      }
    } else if (cmd === "mv") {
      const srcs = rest.filter((a) => !a.startsWith("-"));
      if (srcs.length < 2) setErr("Usage: mv <src> <dst>");
      else {
        const srcAbs = resolvePath(srcs[0]);
        const dstAbs = resolvePath(srcs[1]);
        const { parent: sp, name: sn } = getParent(srcAbs);
        if (!sp || !sp.children[sn]) setErr(`mv: cannot stat '${srcs[0]}': No such file or directory`);
        else {
          const node = sp.children[sn];
          const dNode = getNode(dstAbs);
          if (dNode && dNode.type === "dir") dNode.children[sn] = node;
          else {
            const { parent: dp, name: dn } = getParent(dstAbs);
            if (!dp) setErr(`mv: invalid destination`);
            else dp.children[dn] = node;
          }
          if (!cls) { delete sp.children[sn]; setOk(`Moved ${srcs[0]} -> ${srcs[1]}`); }
        }
      }
    } else if (cmd === "rm") {
      const recursive = rest.some((a) => a.startsWith("-") && a.includes("r"));
      const targets = rest.filter((a) => !a.startsWith("-"));
      if (!targets.length) setErr("Usage: rm [-rf] <path>");
      else {
        for (const t of targets) {
          const abs = resolvePath(t);
          if (abs === "/" || abs === "/home") { setErr("rm: refusing to remove root/home!"); break; }
          const { parent, name } = getParent(abs);
          if (!parent || !parent.children[name]) { setErr(`rm: cannot remove '${t}': No such file or directory`); break; }
          if (parent.children[name].type === "dir" && !recursive) { setErr(`rm: cannot remove '${t}': Is a directory (use -r)`); break; }
          delete parent.children[name];
          if (t.includes("old-debug.log")) meta.diskPct = 38;
        }
        if (!cls) setOk(`Removed: ${targets.join(", ")}`);
      }
    } else if (cmd === "cat") {
      if (!rest.length) out = stdin || "";
      else {
        const parts = [];
        for (const f of rest) {
          const node = getNode(resolvePath(f));
          if (!node || node.type !== "file") { setErr(`cat: ${f}: No such file`); break; }
          parts.push(node.content.replace(/\n$/, ""));
        }
        if (!cls) out = parts.join("\n");
      }
    } else if (cmd === "head" || cmd === "tail") {
      let n = 10;
      let file = null;
      for (let i = 0; i < rest.length; i++) {
        if (rest[i] === "-n" && rest[i + 1]) n = Number(rest[++i]);
        else if (/^-\d+$/.test(rest[i])) n = Number(rest[i].slice(1));
        else file = rest[i];
      }
      let txt = stdin;
      if (file) {
        const node = getNode(resolvePath(file));
        if (!node || node.type !== "file") return { out: `${cmd}: ${file}: No such file`, cls: "t-err" };
        txt = node.content;
      }
      const lines = (txt || "").replace(/\n$/, "").split("\n");
      out = (cmd === "head" ? lines.slice(0, n) : lines.slice(-n)).join("\n");
    } else if (cmd === "wc") {
      const lOnly = rest.includes("-l");
      const file = rest.find((a) => !a.startsWith("-"));
      let txt = stdin;
      if (file) {
        const node = getNode(resolvePath(file));
        if (!node || node.type !== "file") return { out: `wc: ${file}: No such file`, cls: "t-err" };
        txt = node.content;
      }
      const lines = (txt || "").trim() ? (txt || "").replace(/\n$/, "").split("\n").length : 0;
      const words = (txt || "").trim() ? (txt || "").trim().split(/\s+/).length : 0;
      const chars = (txt || "").length;
      out = lOnly ? `${lines}` : `  ${lines}   ${words}  ${chars}${file ? " " + file : ""}`;
    } else if (cmd === "grep") {
      const flags = rest.filter((a) => a.startsWith("-")).join("");
      const pos = rest.filter((a) => !a.startsWith("-"));
      if (!pos.length) setErr("Usage: grep [-i -v -n -c] <pattern> [file]");
      else {
        const pat = pos[0];
        const file = pos[1];
        let txt = stdin;
        if (file) {
          const node = getNode(resolvePath(file));
          if (!node || node.type !== "file") return { out: `grep: ${file}: No such file`, cls: "t-err" };
          txt = node.content;
        }
        const re = new RegExp(pat.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), flags.includes("i") ? "i" : "");
        const lines = (txt || "").replace(/\n$/, "").split("\n");
        const hits = [];
        lines.forEach((l, i) => {
          const match = re.test(l);
          if (flags.includes("v") ? !match : match) hits.push(flags.includes("n") ? `${i + 1}:${l}` : l);
        });
        out = flags.includes("c") ? String(hits.length) : hits.join("\n");
        if (hits.length && !flags.includes("c")) cls = "t-warn";
      }
    } else if (cmd === "awk") {
      const prog = rest[0] || "";
      const file = rest[1];
      let txt = stdin;
      if (file) {
        const node = getNode(resolvePath(file));
        if (!node || node.type !== "file") return { out: `awk: ${file}: No such file`, cls: "t-err" };
        txt = node.content;
      }
      const m = prog.match(/\$(\d+)/);
      if (!m) setErr("Simulated awk supports: awk '{print $1}' (1-based column index)");
      else {
        const idx = Number(m[1]) - 1;
        out = (txt || "").replace(/\n$/, "").split("\n")
          .map((l) => l.trim().split(/\s+/)[idx] || "")
          .filter(Boolean).join("\n");
      }
    } else if (cmd === "cut") {
      let delim = "\t", field = 1;
      for (let i = 0; i < rest.length; i++) {
        if (rest[i] === "-d" && rest[i + 1]) delim = rest[++i];
        else if (rest[i].startsWith("-d")) delim = rest[i].slice(2);
        else if (rest[i] === "-f" && rest[i + 1]) field = Number(rest[++i]);
        else if (rest[i].startsWith("-f")) field = Number(rest[i].slice(2));
      }
      const file = rest.find((a) => !a.startsWith("-") && a !== delim && a !== String(field));
      let txt = stdin;
      if (file) {
        const node = getNode(resolvePath(file));
        if (node && node.type === "file") txt = node.content;
      }
      out = (txt || "").replace(/\n$/, "").split("\n").map((l) => l.split(delim)[field - 1] || "").join("\n");
    } else if (cmd === "sort") {
      const rev = rest.includes("-r") || rest.includes("-rn");
      const num = rest.includes("-n") || rest.includes("-rn");
      const uniq = rest.includes("-u");
      const file = rest.find((a) => !a.startsWith("-"));
      let txt = stdin;
      if (file) {
        const node = getNode(resolvePath(file));
        if (!node || node.type !== "file") return { out: `sort: ${file}: No such file`, cls: "t-err" };
        txt = node.content;
      }
      let lines = (txt || "").replace(/\n$/, "").split("\n").filter((l) => l !== "");
      if (uniq) lines = [...new Set(lines)];
      lines.sort((a, b) => num ? (parseFloat(a) || 0) - (parseFloat(b) || 0) : a.localeCompare(b));
      if (rev) lines.reverse();
      out = lines.join("\n");
    } else if (cmd === "uniq") {
      const cnt = rest.includes("-c");
      const lines = (stdin || "").replace(/\n$/, "").split("\n").filter((l) => l !== "");
      const res = [];
      let prev = null, count = 0;
      for (const l of lines) {
        if (l === prev) count++;
        else {
          if (prev !== null) res.push(cnt ? `${String(count).padStart(4)} ${prev}` : prev);
          prev = l; count = 1;
        }
      }
      if (prev !== null) res.push(cnt ? `${String(count).padStart(4)} ${prev}` : prev);
      out = res.join("\n");
    } else if (cmd === "sed") {
      const expr = rest[0] || "";
      const file = rest[1];
      let txt = stdin;
      if (file) {
        const node = getNode(resolvePath(file));
        if (!node || node.type !== "file") return { out: `sed: ${file}: No such file`, cls: "t-err" };
        txt = node.content;
      }
      const m = expr.match(/^s\/([^/]+)\/([^/]*)\/(g?)$/);
      if (!m) setErr("Simulated sed supports: sed 's/old/new/g' [file]");
      else out = (txt || "").replace(new RegExp(m[1], m[3]), m[2]);
    } else if (cmd === "find") {
      const startAbs = resolvePath(rest[0] && !rest[0].startsWith("-") ? rest[0] : ".");
      const nameIdx = rest.indexOf("-name");
      const pat = nameIdx !== -1 ? (rest[nameIdx + 1] || "*") : "*";
      const re = new RegExp("^" + pat.replace(/\./g, "\\.").replace(/\*/g, ".*") + "$");
      const start = getNode(startAbs);
      if (!start || start.type !== "dir") setErr(`find: '${rest[0]}': No such directory`);
      else {
        const hits = [];
        const walk = (d, p) => {
          for (const [k, v] of Object.entries(d.children)) {
            const full = (p === "/" ? "" : p) + "/" + k;
            if (re.test(k)) hits.push(full);
            if (v.type === "dir") walk(v, full);
          }
        };
        walk(start, startAbs);
        out = hits.join("\n") || "(no matches)";
      }
    } else if (cmd === "chmod") {
      if (rest.length < 2) setErr("Usage: chmod <755|600|+x> <file>");
      else {
        const modeArg = rest[0];
        const target = rest[1];
        const node = getNode(resolvePath(target));
        if (!node) setErr(`chmod: cannot access '${target}': No such file or directory`);
        else {
          if (/^[0-7]{3,4}$/.test(modeArg)) node.mode = modeArg.padStart(4, "0");
          else if (modeArg === "+x") node.mode = "0755";
          else if (modeArg === "-x") node.mode = "0644";
          else if (modeArg === "+w") node.mode = "0664";
          else if (modeArg === "-w") node.mode = "0444";
          else node.mode = "0644";
          setOk(`chmod ${node.mode} ${target} (${modeToRwx(node.mode)})`);
        }
      }
    } else if (cmd === "chown") {
      if (rest.length < 2) setErr("Usage: chown <user[:group]> <path>");
      else {
        const owner = rest[0].split(":")[0];
        const node = getNode(resolvePath(rest[rest.length - 1]));
        if (!node) setErr(`chown: cannot access '${rest[rest.length - 1]}': No such file`);
        else { node.owner = owner; setOk(`Ownership changed to ${owner} on ${rest[rest.length - 1]}`); }
      }
    } else if (cmd === "useradd" || cmd === "adduser" || (cmd === "sudo" && (rest[0] === "useradd" || rest[0] === "adduser"))) {
      const u = args[args.length - 1];
      if (!meta.users.includes(u)) meta.users.push(u);
      setOk(`User '${u}' added (uid=100${meta.users.length}).`);
    } else if (cmd === "sudo") {
      return runSingle(rest.join(" "), stdin);
    } else if (cmd === "bash" || cmd.startsWith("./")) {
      const target = cmd === "bash" ? rest[0] : cmd;
      const node = getNode(resolvePath(target));
      if (!node || node.type !== "file") setErr(`${target}: No such file`);
      else if (cmd.startsWith("./") && !(parseInt(node.mode.slice(-3, -2), 10) & 1)) {
        setErr(`bash: ${target}: Permission denied (hint: chmod +x ${target})`);
      } else {
        const outLines = [];
        for (const ln of node.content.split("\n")) {
          const t = ln.trim();
          if (!t || t.startsWith("#") || t.startsWith("set ")) continue;
          const r = runSingle(t, "");
          if (r.out) outLines.push(r.out);
        }
        setOk(outLines.join("\n") || "Script finished (exit 0).");
      }
    } else if (cmd === "tar") {
      if (rest[0] && rest[0].includes("c")) {
        const archive = rest[1] || "backup.tar.gz";
        const abs = resolvePath(archive);
        const { parent, name } = getParent(abs);
        if (parent) parent.children[name] = makeFile(`[GZIP TAR ARCHIVE] sources=${rest.slice(2).join(",")}`, "0644", meta.user);
        setOk(`Created archive ${archive} (compressed 4.2 KB -> 1.1 KB)`);
      } else if (rest[0] && rest[0].includes("x")) {
        setOk(`Extracted archive ${rest[1] || ""}`);
      } else {
        out = "Usage: tar -czf backup.tar.gz <dir>   OR   tar -xzf backup.tar.gz";
      }
    } else if (cmd === "crontab") {
      out = "*/5 * * * * /home/devops/portfolio/deploy/app.sh >> /var/log/health.log 2>&1\n0 2 * * * tar -czf /home/devops/portfolio/backups/logs.tar.gz /home/devops/portfolio/logs";
    } else if (cmd === "df") {
      out = `Filesystem      Size  Used Avail Use% Mounted on\n/dev/nvme0n1p1   40G   ${meta.diskPct > 80 ? "37G   3.0G" : "15G   25G "}  ${meta.diskPct}% /`;
      if (meta.diskPct > 80) cls = "t-warn";
    } else if (cmd === "du") {
      out = meta.diskPct > 80
        ? "4.8G  logs/old-debug.log\n120M  backups/\n18M   deploy/\n8.0K  k8s/"
        : "120M  backups/\n18M   deploy/\n12K   logs/\n8.0K  k8s/";
    } else if (cmd === "free") {
      out = "              total        used        free      available\nMem:           7.8Gi       2.1Gi       3.9Gi       5.4Gi\nSwap:          2.0Gi       0.0Gi       2.0Gi";
    } else if (cmd === "ps") {
      out = `USER   PID  %CPU %MEM  COMMAND\nroot     1   0.0  0.1  /sbin/init\nwww    412   0.4  0.8  nginx: worker process\n${meta.services.api === "active" ? "devops 912   1.1  2.2  node dist/server.js --port=8080" : "devops 889   0.0  0.0  [api crashed - exit 1]"}`;
    } else if (cmd === "ss") {
      out = meta.services.api === "active"
        ? "State   Recv-Q  Send-Q  Local Address:Port\nLISTEN  0       511     0.0.0.0:80    (nginx)\nLISTEN  0       511     0.0.0.0:443   (nginx)\nLISTEN  0       511     127.0.0.1:8080 (node api)"
        : "State   Recv-Q  Send-Q  Local Address:Port\nLISTEN  0       511     0.0.0.0:80    (nginx)\nLISTEN  0       511     0.0.0.0:443   (nginx)\n(NOTHING listening on port 8080!)";
      if (meta.services.api !== "active") cls = "t-warn";
    } else if (cmd === "systemctl") {
      const action = rest[0], svc = rest[1] || "nginx";
      if (action === "status") {
        const st = meta.services[svc] || "active";
        if (st === "active") setOk(`● ${svc}.service - Active: active (running) since Wed 2026-12-24 08:00:00 WET`);
        else { out = `● ${svc}.service - Active: failed (Result: exit-code)\n  Error: DB_PASS env var missing or upstream 8080 down!`; cls = "t-err"; }
      } else if (action === "restart" || action === "start" || action === "reload") {
        meta.services[svc] = "active";
        setOk(`Service ${svc}.service is now active (running).`);
      } else if (action === "stop") {
        meta.services[svc] = "inactive";
        out = `Stopped ${svc}.service.`; cls = "t-warn";
      } else {
        out = "Usage: systemctl status|start|stop|restart|reload <nginx|api|docker>";
      }
    } else if (cmd === "journalctl") {
      out = "Dec 24 10:14:00 lisbon-prod-01 api[889]: ERROR missing DB_PASS env var\nDec 24 10:14:02 lisbon-prod-01 nginx[412]: upstream 127.0.0.1:8080 refused (502)";
    } else if (cmd === "ufw") {
      setOk(`ufw updated: ${rest.join(" ")} (allowed: 22/tcp, 80/tcp, 443/tcp)`);
    } else if (cmd === "dig" || cmd === "nslookup") {
      if (/\bns\b/i.test(seg)) {
        setOk(";; ANSWER SECTION:\ndevops.qzz.io.   3600  IN  NS  ns1.cloudflare.com.\ndevops.qzz.io.   3600  IN  NS  ns2.cloudflare.com.");
      } else {
        setOk(";; ANSWER SECTION:\ndevops.qzz.io.   300   IN  A   104.21.45.120  (Cloudflare Proxy)\n;; Query time: 18 msec  |  SERVER: 1.1.1.1#53");
      }
    } else if (cmd === "curl") {
      if (meta.services.api !== "active" && seg.includes("localhost:8080")) {
        out = "HTTP/1.1 502 Bad Gateway\nserver: nginx"; cls = "t-err";
      } else {
        setOk("HTTP/2 200 OK\nserver: cloudflare\ncf-cache-status: HIT\nstrict-transport-security: max-age=31536000\ncontent-type: text/html; charset=utf-8");
      }
    } else if (cmd === "openssl") {
      setOk("notBefore=Dec  1 00:00:00 2026 GMT\nnotAfter=Mar  1 23:59:59 2027 GMT\nsubject=CN=devops.qzz.io (Cloudflare Universal SSL)");
    } else if (cmd === "git") {
      const sub = rest[0];
      if (sub === "status") {
        out = `On branch ${meta.gitBranch}\n` + (meta.staged ? "Changes to be committed:\n  new file: .github/workflows/deploy.yml" : "Untracked files:\n  .github/workflows/deploy.yml");
      } else if (sub === "checkout" && rest[1] === "-b" || sub === "switch" && rest[1] === "-c") {
        meta.gitBranch = rest[2] || "feat/new"; setOk(`Switched to a new branch '${meta.gitBranch}'`);
      } else if (sub === "add") {
        meta.staged = true; setOk("Staged changes for commit.");
      } else if (sub === "commit") {
        meta.staged = false; setOk(`[${meta.gitBranch} a4f91c2] commit created\n 1 file changed, 34 insertions(+)`);
      } else if (sub === "log") {
        setOk("a4f91c2 (HEAD) feat: add ci workflow\n7b3c90e chore: connect DigitalPlat domain\n1d2e88a init: DevOps portfolio site");
      } else if (sub === "diff") {
        out = "diff --git a/Dockerfile b/Dockerfile\n-FROM node:latest\n+FROM node:20-alpine\n+USER node";
      } else if (sub === "revert") {
        setOk(`Created safe inverse commit reverting ${rest[1] || "HEAD"} (history preserved!)`);
      } else out = "Supported git: status, checkout -b, add, commit -m, log, diff, revert";
    } else if (cmd === "docker") {
      const sub = rest[0];
      if (sub === "build") { meta.dockerBuilt = true; setOk("[1/4] FROM node:20-alpine\n[2/4] COPY package*.json ./ [CACHED]\n[3/4] RUN npm ci --only=production\nSuccessfully tagged devops-web:v1 (82.4 MB)"); }
      else if (sub === "run") { meta.dockerRunning = true; setOk("e4d9a7b1c20f88a34f56b9d10e (0.0.0.0:8080->80/tcp)"); }
      else if (sub === "ps") {
        out = "CONTAINER ID   IMAGE          PORTS                  STATUS       NAMES\n" +
          (meta.dockerRunning ? "e4d9a7b1c20f   devops-web:v1  0.0.0.0:8080->80/tcp   Up 12s (ok)  web" : "(no running containers)");
      } else if (sub === "logs") setOk("Server listening on http://0.0.0.0:80 (non-root: node)\nGET /health 200 1.2ms");
      else if (sub === "exec") setOk("uid=1000(node) gid=1000(node)  [container shell check OK]");
      else if (sub === "images") out = "REPOSITORY    TAG      SIZE\ndevops-web    v1       82.4MB\nnode          20-alpine 135MB";
      else out = "Supported docker: build, run, ps, logs, exec, images";
    } else if (cmd === "terraform") {
      const sub = rest[0];
      if (sub === "init") { meta.tfInit = true; setOk("Backend initialized (S3 encrypted + lock). hashicorp/aws v5.78.0 installed!"); }
      else if (sub === "fmt") setOk("Formatting check passed (0 files changed).");
      else if (sub === "validate") setOk("Success! The configuration is valid.");
      else if (sub === "plan") { out = "Plan: 3 to add, 0 to change, 0 to destroy.\n  + aws_vpc.main (eu-west-1)\n  + aws_s3_bucket.assets (encrypted)\n  + aws_iam_role.ci_oidc (least privilege)"; cls = "t-warn"; }
      else if (sub === "apply") setOk("Apply complete! Resources: 3 added, 0 changed, 0 destroyed.");
      else if (sub === "output") setOk("bucket_arn = \"arn:aws:s3:::devops-portfolio-eu\"\nregion = \"eu-west-1\"");
      else out = "Supported terraform: init, fmt, validate, plan, apply, output";
    } else if (cmd === "kubectl") {
      const sub = rest[0];
      if (sub === "get" && /^po/.test(rest[1] || "")) {
        out = meta.k8sFixed
          ? "NAME        READY   STATUS    RESTARTS   AGE\napi-7d9f8   1/1     Running   0          15s\napi-9a2b4   1/1     Running   0          14s"
          : "NAME        READY   STATUS             RESTARTS   AGE\napi-7d9f8   0/1     CrashLoopBackOff   5          4m";
        cls = meta.k8sFixed ? "t-ok" : "t-err";
      } else if (sub === "get" && /^svc/.test(rest[1] || "")) {
        setOk("NAME      TYPE        CLUSTER-IP     PORT(S)   AGE\napi-svc   ClusterIP   10.96.42.18    80/TCP    12d");
      } else if (sub === "get" && /^ev/.test(rest[1] || "")) {
        out = "LAST SEEN  TYPE     REASON     OBJECT         MESSAGE\n1m         Warning  BackOff    pod/api-7d9f8  Back-off restarting failed container api"; cls = "t-warn";
      } else if (sub === "describe") {
        out = "Name: api-7d9f8 | Namespace: prod | Exit Code: 1 (Error)\nEvents: Warning BackOff Back-off restarting failed container api"; cls = "t-warn";
      } else if (sub === "logs") {
        out = "ERROR: Missing required env var DB_PASS. Mount Secret `api-secret` via k8s/api.yaml!"; cls = "t-err";
      } else if (sub === "apply") {
        meta.k8sFixed = true; setOk("deployment.apps/api configured (Secret mounted + readinessProbe OK)");
      } else if (sub === "rollout") {
        setOk("deployment \"api\" successfully rolled out (2/2 ready, zero downtime!)");
      } else if (sub === "scale") {
        const m = seg.match(/--replicas=(\d+)/); meta.replicas = m ? Number(m[1]) : 3;
        setOk(`deployment.apps/api scaled to ${meta.replicas} replicas`);
      } else out = "Supported kubectl: get pods|svc|events, describe pod, logs, apply -f, rollout status, scale";
    } else if (cmd === "helm") {
      setOk("NAME        NAMESPACE  REVISION  STATUS    CHART\napi         prod       4         deployed  api-chart-1.4.0\nmonitoring  obs        2         deployed  kube-prometheus-stack");
    } else if (cmd === "argocd") {
      setOk("NAME          CLUSTER     NAMESPACE  SYNC     HEALTH\nportfolio     in-cluster  prod       Synced   Healthy\napi-platform  in-cluster  prod       Synced   Healthy");
    } else if (cmd === "apt" || cmd === "apt-get") {
      const sub = rest[0] || "";
      if (sub === "update") setOk("Hit:1 http://archive.ubuntu.com/ubuntu noble InRelease\nReading package lists... Done (Ubuntu 24.04 LTS)");
      else if (sub === "upgrade") setOk("0 upgraded, 0 newly installed, 0 to remove. System up to date.");
      else if (sub === "install") {
        const pkgs = rest.slice(1).filter((a) => !a.startsWith("-")).join(", ") || "package";
        setOk(`Installing ${pkgs}...\nSetting up ${pkgs} (Ubuntu 24.04 LTS)... Done! ✓`);
      } else out = "Supported apt: apt update, apt upgrade, apt install -y <pkg>";
    } else if (cmd === "az") {
      const g = rest[0], s = rest[1];
      if (g === "login") setOk("Logged in to Microsoft Azure (Tenant: EU-DevOps-Lab | Default region: westeurope).");
      else if (g === "account") setOk("{\n  \"name\": \"Azure DevOps Free Tier\",\n  \"state\": \"Enabled\",\n  \"defaultLocation\": \"westeurope\",\n  \"tenant\": \"eu-devops-learning\"\n}");
      else if (g === "group" && s === "create") setOk(`{ "name": "${rest[rest.indexOf("-n") + 1] || rest[rest.indexOf("--name") + 1] || "rg-devops-eu"}", "location": "westeurope", "provisioningState": "Succeeded" }`);
      else if (g === "group" && s === "list") setOk("[ { \"name\": \"rg-devops-eu\", \"location\": \"westeurope\", \"state\": \"Succeeded\" } ]");
      else if (g === "vm" && s === "create") setOk("{ \"name\": \"vm-web-01\", \"powerState\": \"VM running\", \"os\": \"Ubuntu 24.04 LTS\", \"publicIp\": \"20.105.42.18\", \"location\": \"westeurope\" }");
      else if (g === "vm" && s === "list") setOk("NAME        RG            LOCATION    OS                 STATUS\nvm-web-01   rg-devops-eu  westeurope  Ubuntu 24.04 LTS   VM running");
      else if (g === "network") setOk("{ \"name\": \"vnet-prod\", \"addressSpace\": \"10.0.0.0/16\", \"location\": \"westeurope\", \"provisioningState\": \"Succeeded\" }");
      else if (g === "storage") setOk("{ \"name\": \"stdevopseu01\", \"sku\": \"Standard_LRS\", \"encryption\": \"AES256\", \"provisioningState\": \"Succeeded\" }");
      else if (g === "keyvault") setOk("{ \"name\": \"kv-devops-eu\", \"location\": \"westeurope\", \"rbacAuthorization\": true, \"provisioningState\": \"Succeeded\" }");
      else if (g === "acr") setOk("{ \"name\": \"acrdevopseu01\", \"loginServer\": \"acrdevopseu01.azurecr.io\", \"sku\": \"Basic\", \"provisioningState\": \"Succeeded\" }");
      else if (g === "aks") setOk("Merged \"aks-prod\" as current context in ~/.kube/config (westeurope, 2 nodes Ready).");
      else out = "Supported Azure CLI: az login, az account show, az group create/list, az vm create/list, az network vnet create, az storage account create, az keyvault create, az acr create/list, az aks get-credentials";
    } else if (cmd === "trivy") {
      setOk("Report Summary: devops-web:v1 (alpine 3.20)  |  CRITICAL: 0  |  HIGH: 0  |  PASS ✓");
    } else if (cmd === "gitleaks") {
      setOk("○ Scanning git commits...\nINF no leaks found! (0 secrets exposed)");
    } else if (cmd === "man") {
      const topic = rest[0] || "";
      const docs = {
        chmod: "chmod 755 file -> owner rwx, group/others r-x | chmod 600 ~/.ssh/id_ed25519 -> private key safe!",
        grep: "grep -i -n 'ERROR' file.log -> case-insensitive search with line numbers",
        awk: "awk '{print $1}' access.log -> extract 1st space-separated column",
        find: "find . -name '*.log' -> recursively locate files matching pattern",
        tar: "tar -czf backup.tar.gz logs/ -> compress directory into .tar.gz",
        ss: "ss -tulpn -> show all listening TCP/UDP ports & processes"
      };
      out = docs[topic] || `Quick manual available for: ${Object.keys(docs).join(", ")}`;
    } else if (cmd === "help") {
      setOk("LIVE LINUX + DEVOPS SANDBOX COMMANDS:");
      out += "\n  Files:    pwd, ls [-la], cd, tree, mkdir [-p], touch, cp, mv, rm [-rf], cat, echo > / >>, find, tar";
      out += "\n  Pipes:    grep [-i -v -n -c], awk '{print $N}', sed 's/a/b/g', cut -d -f, sort [-r -n -u], uniq [-c], head, tail, wc [-l]";
      out += "\n  System:   chmod [755|600|+x], chown, useradd, sudo, bash/./script.sh, df -h, du -sh, free -h, ps aux, ss -tulpn, systemctl, journalctl, crontab -l, env, export, man <cmd>";
      out += "\n  Net/Sec:  dig [ns], curl -I, openssl, ufw, trivy, gitleaks";
      out += "\n  DevOps:   git, docker, terraform, kubectl, helm, argocd, apt, az (Azure CLI)";
      out += "\n  Tips:     Use `|` pipes, `>` / `>>` redirects, `Tab` autocomplete, and ↑/↓ history!";
    } else {
      out = `command not found: ${cmd} (type 'help' to see 50+ supported Linux & DevOps commands)`;
      cls = "t-warn";
    }

    if (redirect && cls !== "t-err") {
      const abs = resolvePath(redirect);
      const { parent, name } = getParent(abs);
      if (!parent || parent.type !== "dir") return { out: `bash: ${redirect}: No such directory`, cls: "t-err" };
      const prev = append && parent.children[name] ? parent.children[name].content : "";
      parent.children[name] = makeFile(prev + out + "\n", "0644", meta.user);
      saveSandbox();
      return { out: "", cls: "t-ok" };
    }

    saveSandbox();
    return { out, cls };
  }

  function runCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return [];
    if (cmd === "clear") return [{ clear: true }];

    const segs = splitPipes(cmd);
    let stdin = "";
    let last = { out: "", cls: "" };
    for (const s of segs) {
      last = runSingle(s, stdin);
      if (last.cls === "t-err") break;
      stdin = last.out;
    }
    if (!last.out) return [];
    return last.out.split("\n").map((text) => ({ text, cls: last.cls }));
  }

  const ALL_CMDS = [
    "pwd","ls","cd","tree","mkdir","touch","cp","mv","rm","cat","echo","head","tail","wc","grep","awk","sed","cut","sort","uniq","find",
    "chmod","chown","useradd","sudo","bash","tar","crontab","df","du","free","ps","ss","systemctl","journalctl","ufw","env","export","man",
    "whoami","id","hostname","uname","date","uptime","which","dig","curl","openssl","git","docker","terraform","kubectl","helm","argocd","apt","apt-get","az","trivy","gitleaks","help","clear"
  ];

  function autocomplete(inputVal) {
    const parts = inputVal.split(/\s+/);
    const last = parts[parts.length - 1] || "";
    if (parts.length <= 1) {
      const hit = ALL_CMDS.find((c) => c.startsWith(last));
      return hit || inputVal;
    }
    const dirPart = last.includes("/") ? last.slice(0, last.lastIndexOf("/") + 1) : "";
    const prefix = last.includes("/") ? last.slice(last.lastIndexOf("/") + 1) : last;
    const node = getNode(resolvePath(dirPart || "."));
    if (node && node.type === "dir") {
      const match = Object.keys(node.children).find((k) => k.startsWith(prefix));
      if (match) {
        const suffix = node.children[match].type === "dir" ? "/" : "";
        parts[parts.length - 1] = dirPart + match + suffix;
        return parts.join(" ");
      }
    }
    return inputVal;
  }

  function getCwdShort() {
    return meta.cwd.replace(meta.env.HOME, "~");
  }

  function reset() {
    fsRoot = createInitialFS();
    meta = defaultMeta();
    saveSandbox();
  }

  return { runCommand, autocomplete, reset, getCwdShort, getMeta: () => meta };
})();
