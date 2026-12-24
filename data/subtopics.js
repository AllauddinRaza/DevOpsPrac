// Zero-to-Pro Step-by-Step Sub-Topics Breakdown (Kya hai + Kyun zaroori hai!)
// Automatically attached to EVERY day (1..84) inside the Day Detail Modal.
window.DEVOPS_DATA = window.DEVOPS_DATA || {};

(function () {
  const byDay = {
    1: [
      ["1. Linux & Ubuntu kya hai — Windows se alag kyun?", "Duniya ke ~90% cloud servers Linux pe chalte hain kyunke ye free, stable, lightweight, secure aur remote terminal se easily control hota hai. Ubuntu iska sabse beginner-friendly version hai."],
      ["2. Ubuntu Install karne ke 3 Free Tareeqe", "① **Windows pe WSL2:** `wsl --install -d Ubuntu` (best local setup!). ② **Online zero-install:** GitHub Codespaces (`.devcontainer`) ya Killercoda. ③ **VirtualBox ISO:** alag virtual PC bana kar full GUI desktop install."],
      ["3. First Setup: `sudo apt update && sudo apt upgrade` kyun?", "`update` latest package list download karta hai; `upgrade` purane software ko security patches se update karta hai. Naya server boot karte hi pehla step yehi hota hai!"],
      ["4. Linux Folders Ka Matlab (Kya Kahan Hota Hai?)", "`/home` = user files, `/etc` = config files (nginx, ssh), `/var/log` = saare logs, `/tmp` = temporary files, `/usr/bin` = commands/apps, `/` = poori drive ka root."],
      ["5. Terminal, Shell (Bash) & Prompt Samjho", "`devops@ubuntu:~/portfolio$` — `devops` (username), `ubuntu` (machine), `~` (`/home/devops` shortcut), `$` (normal user; `#` matlab dangerous root!)."],
      ["6. Permissions (`r=4, w=2, x=1`) — `755` vs `600` vs `777`", "Owner / Group / Others! `755` = scripts (safe); `600` = private SSH key (sirf owner read/write); `777` = sab ko full access (**production mein kabhi nahi!**)."],
      ["7. `sudo` aur root user alag kyun rakhte hain?", "Galti se `rm -rf` ya hack se poora server tabah na ho — isliye daily normal user se kaam karte hain aur sirf zaroorat pe `sudo` (temporary admin) lagate hain."]
    ],
    2: [
      ["1. Users & Groups kyun banate hain?", "Har developer ya app (`nginx`, `deployer`, `postgres`) ko apna alag user dene se blast radius chhota rehta hai aur audit log mein pata chalta hai kisne kya kiya."],
      ["2. `useradd` vs `adduser`", "`adduser` interactive aur easy hai (home dir + shell auto banata hai); `useradd -m -s /bin/bash` scripts mein use hota hai."],
      ["3. `chown` (Ownership) vs `chmod` (Permissions)", "`chown` batata hai file ka *maalik* kaun hai; `chmod` batata hai maalik/baaki kya *kar* sakte hain."],
      ["4. `/etc/passwd`, `/etc/group`, `/etc/sudoers`", "Linux ke user/group databases! `sudoers` edit karne ke liye hamesha `visudo` use karte hain taake syntax error se lock-out na ho."],
      ["5. Least Privilege Rule (EU/GDPR Must-Know)", "Kisi ko sirf utna hi access do jitna uske kaam ke liye zaroori ho — admin access default mein kisi ko nahi!"]
    ],
    3: [
      ["1. Process kya hota hai? (`ps aux`, `top`, `htop`)", "Har running program ek process hota hai apni `PID` (Process ID), CPU aur RAM usage ke sath. Freeze app ko `kill <PID>` (ya last resort `kill -9`) se band karte hain."],
      ["2. `systemd` & `systemctl` kyun hota hai?", "Linux ka main service manager! Apps (Nginx, Docker, SSH) background mein chalata hai, crash pe auto-restart karta hai, aur reboot pe auto-start (`enable`)."],
      ["3. `journalctl` vs `/var/log/`", "`journalctl -u nginx -f` live systemd logs dikhata hai; `/var/log/nginx/error.log` app-specific logs rakhta hai."],
      ["4. `grep` — Real DevOps Life-Saver", "Hazaaron log lines mein se sirf `ERROR` ya `502` 0.1 second mein nikal deta hai (`grep -i -n 'error' file`)."],
      ["5. `status` → `logs` → `fix` → `reload`", "Production debug ka golden loop — blind server reboot kabhi nahi karte!"]
    ],
    6: [
      ["1. Domain Name kya hai aur DNS kyun chahiye?", "Computers IP addresses (`104.21.45.120`) samajhte hain, insaan names (`allauddinraza.qzz.io`). **DNS** internet ki phonebook hai jo name ko IP mein badalti hai."],
      ["2. A, CNAME, TXT, MX & NS Records", "`A` = IPv4 address; `CNAME` = alias/redirect; `NS` = DNS maalik (Cloudflare); `TXT` = domain verification; `MX` = email servers."],
      ["3. DigitalPlat FreeDomain kyun + Cloudflare kyun?", "DigitalPlat free domain deta hai; **Cloudflare** free DNS, CDN speed, DDoS shield, aur auto-SSL/HTTPS deta hai."],
      ["4. Nameserver (NS) Propagation kya hai?", "NS badalne ke baad world ke DNS caches ko update hone mein 5–30 minutes (kabhi 24h) lagte hain. `dig ns domain` se check karo."],
      ["5. SSL/TLS (HTTPS) kyun zaroori hai?", "User aur server ka data encrypt karta hai (browser padlock 🔒). Bina HTTPS passwords leak ho sakte hain aur Google/recruiters warn karte hain!"]
    ]
  };

  const byTopic = {
    "Linux": [
      ["1. Linux Basics & Purpose", "Server operating system jo open-source, secure, lightweight aur automation-friendly hai — cloud ki buniyad!"],
      ["2. Essential File & Dir Commands", "`pwd`, `ls -la`, `cd`, `mkdir -p`, `cp`, `mv`, `rm`, `cat`, `less`, `find`, `tree` — bina mouse ke server control!"],
      ["3. Permissions & Ownership", "`chmod` (`755` scripts, `600` keys) aur `chown` se unauthorized access roka jata hai."],
      ["4. Pipes (`|`) & Redirects (`>`/`>>`)", "Chhotay commands ko jod kar powerful pipelines banao (e.g., `cat access.log | grep 502 | wc -l`)."],
      ["5. Monitoring Disk, RAM & CPU", "`df -h` (disk full), `du -sh` (bara folder), `free -h` (RAM), `ps aux` (processes) — har outage ka pehla check!"]
    ],
    "Bash": [
      ["1. Bash Script kyun banate hain?", "Jo commands roz manually chalani parein, unhein ek script mein likh kar **1 command + zero human error** mein automate karte hain."],
      ["2. Shebang (`#!/usr/bin/env bash`)", "Linux ko batata hai ke yeh file Bash interpreter se chalani hai."],
      ["3. `set -euo pipefail` kyun lazmi hai?", "`-e` error pe roko, `-u` undefined variable pe roko, `-o pipefail` pipe failure pakro — safe production scripting!"],
      ["4. Variables, Loops & `if` Conditions", "Dynamic config, multiple servers pe loop, aur health-check pass/fail logic likhne ke liye."],
      ["5. Exit Codes (`0` = OK, non-zero = Error)", "CI/CD pipelines exit code dekh kar decide karti hain ke deploy green ✅ hoga ya fail ❌."]
    ],
    "Security": [
      ["1. Security 'Shift-Left' kyun?", "Hack hone ke baad fix karna mehnga hota hai — PR/build stage pe hi secrets aur vulnerabilities pakarna sasta & safe hai."],
      ["2. SSH Keys & Firewall (`ufw`)", "Passwords brute-force ho jaate hain; Ed25519 SSH keys + firewall (sirf 22/80/443 open) server ko lock karti hain."],
      ["3. Least Privilege & Secrets Safety", "Kabhi API keys/passwords Git pe ya chat pe mat bhejo! Key Vault / GitHub Secrets / OIDC use karo."],
      ["4. Automated Scanners (`gitleaks` & `trivy`)", "`gitleaks` leaked secrets pakarta hai; `trivy` Docker images & Terraform mein CVEs pakarta hai."],
      ["5. EU / GDPR Awareness", "Europe/Portugal mein user data leak pe heavy fines hoti hain — encryption, minimal logs & RBAC zaroori hain!"]
    ],
    "DNS/TLS": [
      ["1. DNS Resolution Flow", "Browser → OS Cache → Recursive Resolver (1.1.1.1) → Root → TLD → Authoritative NS (Cloudflare) → IP!"],
      ["2. Key Records (`A`, `CNAME`, `NS`, `TXT`)", "Domain routing, verification, aur hosting binding ki asli bhasha."],
      ["3. HTTPS / TLS Handshake", "Certificate verify + symmetric session key exchange — data raste mein koi read nahi kar sakta."],
      ["4. Certificate Expiry Risk", "Expired cert = poori website blocked! Hamesha auto-renewal (Cloudflare / cert-manager) + `<14d` alert lagao."],
      ["5. Debug Tools (`dig`, `curl -I`, `openssl`)", "DNS propagation, HTTP status codes, aur exact cert expiry date 2 second mein verify karo."]
    ],
    "Git": [
      ["1. Version Control kyun zaroori hai?", "Time machine + team collaboration! Har change ka record (kaun, kab, kyun) aur instant rollback."],
      ["2. Working Dir → Staging → Local Commit → Remote", "`git status`, `git add`, `git commit -m`, `git push` ka exact 4-step flow."],
      ["3. Feature Branches & Pull Requests (PR)", "`main` hamesha production-safe rehti hai; saara kaam branch → PR → CI checks → review → merge!"],
      ["4. `revert` vs `reset` (Critical!)", "Shared branch pe `revert` safe inverse commit banata hai; `reset --hard` + force-push team ki history tod sakta hai."],
      ["5. `.gitignore` & Secret Hygiene", "`.env`, `node_modules`, `terraform.tfstate`, aur private keys kabhi Git pe push nahi karte!"]
    ],
    "Networking": [
      ["1. IP Addresses, CIDR & Subnets", "Private (`10.0.0.0/16`) vs Public IP — databases hamesha private subnet mein safe rakhte hain!"],
      ["2. Ports & Protocols (`22`, `80`, `443`, `5432`)", "Ek hi server pe multiple services alag ports se distinguish hoti hain (`ss -tulpn` se dekho)."],
      ["3. HTTP Status Codes", "`2xx` OK, `3xx` Redirect, `4xx` Client/Auth error (`401/403/404`), `5xx` Server crash (`500/502/504`)."],
      ["4. TCP Handshake & Latency", "Slow network vs slow app alag karna — EU regions (West Europe) Portugal ke liye best low latency dete hain!"],
      ["5. Reverse Proxy & Load Balancing", "User seedha app se nahi, Nginx/LB se milta hai — SSL, caching, rate-limit aur failover ke liye."]
    ],
    "Nginx": [
      ["1. Nginx kyun use karte hain?", "Lightning-fast web server + reverse proxy jo thousands concurrent requests minimal RAM mein handle karta hai."],
      ["2. Server Block & `proxy_pass`", "Domain name (`api.qzz.io`) ko peeche running port (`127.0.0.1:8080`) pe forward karta hai."],
      ["3. `nginx -t` & Graceful `reload`", "Config test kiye bina kabhi reload mat karo — `reload` active users ka connection tode bina config lagata hai."],
      ["4. Debugging `502` vs `504`", "`502` = backend app down/wrong port; `504` = backend bohot slow/stuck!"],
      ["5. Security Headers & Gzip", "`X-Frame-Options`, `nosniff`, `Referrer-Policy`, aur gzip compression speed + safety barhate hain."]
    ],
    "YAML": [
      ["1. YAML kyun har DevOps tool mein hai?", "Docker Compose, GitHub Actions, Kubernetes, Helm, Ansible sab human-readable config ke liye YAML use karte hain."],
      ["2. Strict 2-Space Indentation (No Tabs!)", "YAML ki #1 error wajah indentation ya tab character hoti hai."],
      ["3. Key-Value, Lists (`-`), & Nested Maps", "Strings, numbers, booleans (`true`/`false`), aur multiline blocks (`|`)."],
      ["4. Quotes Kab Lagayein?", "`yes`/`no`/`on`/`off` ya special chars (`:`, `{`, `#`) wale strings hamesha quotes mein rakho."],
      ["5. Validation Before Apply", "CI ya `--dry-run` se syntax errors deploy se pehle pakro!"]
    ],
    "Python": [
      ["1. DevOps mein Python kyun (Bash ke ilawa)?", "Complex JSON/API parsing, cloud SDKs (`boto3` / Azure SDK), error handling, aur readable reusable tools ke liye."],
      ["2. Data Types: Dicts, Lists & Strings", "Cloud API responses mostly JSON (`dict`/`list`) mein aate hain."],
      ["3. HTTP Requests & Health Checks", "`urllib`/`requests` se status codes & SSL checks automate karo."],
      ["4. Virtual Environments (`venv`)", "System Python kharab na ho — project dependencies isolate rakho."],
      ["5. Error Handling (`try/except`) & Exit Codes", "Failures cleanly log karo aur CI ke liye non-zero exit return karo."]
    ],
    "Docker": [
      ["1. Docker kya hai aur kyun aya?", "'Works on my machine!' khatam karne ke liye — app + runtime + deps ek portable **Image** mein pack hoti hain."],
      ["2. Image vs Container vs Registry", "Image = blueprint (class); Container = running instance (object); Registry (GHCR/ACR) = Docker images ka store."],
      ["3. Dockerfile Best Practices", "Pinned version (`node:20-alpine`), `COPY package*.json` pehle (layer cache!), `.dockerignore`, non-root `USER`, `HEALTHCHECK`!"],
      ["4. Multi-Stage Builds (Size 10x kam!)", "Build tools stage-1 mein chhor do, final image sirf runnable output rakhe — fast deploy & secure!"],
      ["5. Volumes & Networks", "Containers ephemeral hotay hain — DB data named **Volumes** mein persist karo; services private **Bridge Network** pe jodo."],
      ["6. Docker Compose", "Multi-container stack (Frontend + API + DB + Redis) 1 `docker-compose.yml` se chalao!"]
    ],
    "CI/CD": [
      ["1. CI vs CD (Simple Difference)", "**CI** = har commit pe auto lint/test/build/scan; **CD** = tests pass hon to auto release/deploy!"],
      ["2. GitHub Actions Anatomy", "`on:` (trigger) → `jobs:` → `runs-on: ubuntu-latest` → `steps:` (`uses:` actions / `run:` commands)."],
      ["3. Secrets & OIDC (Passwordless!)", "Static keys avoid karo! `${{ secrets.KEY }}` ya short-lived **OIDC** cloud auth use karo."],
      ["4. Security Gates (Gitleaks + Trivy)", "Vulnerable image ya leaked secret ko production tak pohanchne se pehle block karo!"],
      ["5. Immutable Tags (Git SHA) & Rollback", "`:latest` se rollback mushkil hota hai — `:sha-abc123` se exact version trace aur instant rollback!"]
    ],
    "Cloud": [
      ["1. Cloud Computing (IaaS vs PaaS vs SaaS)", "Apna physical server khareedne ke bajaye rent-on-demand (Azure/AWS/GCP) — scalable & fast!"],
      ["2. Regions & Availability Zones (EU!)", "Portugal/EU ke liye **West Europe / eu-west-1** — low latency + GDPR compliance."],
      ["3. Day-1 Security: MFA + RBAC + Budget Alert", "Root lock + MFA ON + Least Privilege RBAC + $5 billing alert **sabse pehla kaam**!"],
      ["4. Networking (VNet/VPC, Subnets, NSG/SG)", "Web LB public subnet mein; App & DB private subnet mein (internet se seedha unreachable!)."],
      ["5. Compute & Storage Choices", "Static → Pages/Blob; Simple API → Container Apps; Scale platform → AKS/EKS; Files → Encrypted Storage."]
    ],
    "Terraform": [
      ["1. IaC (Infrastructure as Code) kyun?", "Manual clicking (`ClickOps`) slow, error-prone aur duplicate nahi hota. Terraform se infra code ki tarah review & reproduce hota hai!"],
      ["2. Core Workflow: `init → fmt → validate → plan → apply`", "**Hamesha `plan` padho!** Kabhi blindly `apply` mat karo — `1 to destroy` data wipe kar sakta hai!"],
      ["3. Providers, Variables, Locals & Outputs", "Hardcoded regions/names khatam karo; provider versions pin karo (`~> 5.0`)."],
      ["4. Remote State & Locking (Team Safety!)", "State file kabhi Git pe mat dalo (secrets ho sakte hain!). Encrypted remote backend + lock lagao."],
      ["5. Reusable Modules & Drift Detection", "DRY modules (`dev`/`prod`) aur scheduled `plan` se console ke manual edits (drift) pakro."]
    ],
    "K8s": [
      ["1. Kubernetes kyun (Docker ke upar)?", "1 server pe Docker theek hai; 50 containers, auto-heal, zero-downtime rolling updates aur autoscaling ke liye **K8s**!"],
      ["2. Architecture (Control Plane vs Nodes)", "`apiserver`, `etcd` (cluster DB), `scheduler`, `controller` + worker nodes (`kubelet`, `kube-proxy`)."],
      ["3. Core Objects", "`Pod` (smallest unit) → `Deployment` (replicas/rollouts) → `Service` (stable DNS) → `Ingress` (HTTP/domain routing)."],
      ["4. ConfigMaps, Secrets & Probes", "Config image se bahar rakho. `readinessProbe` traffic control karta hai; `livenessProbe` stuck container restart!"],
      ["5. Resources (`requests` vs `limits`) & HPA", "Requests scheduling ke liye; Limits memory cap (`137 OOMKilled`!). HPA traffic pe auto-scale karta hai."],
      ["6. Golden Debug Loop", "`get pods` → `describe pod` (Events/Exit Code) → `logs --previous` → fix in Git → `rollout status`!"]
    ],
    "Helm": [
      ["1. Helm kyun use karte hain?", "20 alag YAML files copy-paste karne se bacho — Helm ek reusable template package (`Chart`) hai!"],
      ["2. `values-dev.yaml` vs `values-prod.yaml`", "Same chart, alag replicas/domains/resources har environment ke liye."],
      ["3. `helm upgrade --install` & `helm list`", "Idempotent release install/update aur cluster status check."],
      ["4. Instant `helm rollback <release> <rev>`", "Production release toot jaye to seconds mein previous working version wapas!"]
    ],
    "GitOps": [
      ["1. GitOps kya hai?", "**Git = Single Source of Truth!** Jo Git mein hai, wahi cluster pe chalna chahiye — manual `kubectl edit` banned!"],
      ["2. Pull vs Push Deployment", "ArgoCD cluster ke andar se Git pull karta hai — CI ko cluster admin credentials dene ki zaroorat nahi!"],
      ["3. Drift Detection & Auto-Heal", "Koi manually cluster chher de to ArgoCD instantly detect karke Git state pe revert kar deta hai."],
      ["4. Audit Trail & Fast Rollback", "Har prod change ek Git commit hai — `git revert` = cluster rollback!"]
    ],
    "SRE": [
      ["1. Monitoring vs Observability", "Monitoring batata hai *kya toota*; Observability batata hai *KYUN toota* (Metrics + Logs + Traces)!"],
      ["2. Prometheus + Grafana + Loki", "Metrics (Prometheus), Dashboards (Grafana), Structured JSON Logs (Loki — zero PII!)."],
      ["3. 4 Golden Signals", "**Latency**, **Traffic**, **Errors**, **Saturation** — kisi bhi service ki health 5 second mein!"],
      ["4. SLI, SLO & Error Budget", "99.9% SLO = ~43.8 min/month allowed downtime. Budget jaldi khatam ho to reliability fixes first!"],
      ["5. Alert Fatigue & Blameless Postmortems", "Sirf user-impacting alerts + runbook links! Incidents ke baad blame nahi, system improvement!"]
    ],
    "Capstone": [
      ["1. Problem & Architecture First", "Code likhne se pehle diagram banao: Users → Cloudflare → Ingress → API → DB + Monitoring."],
      ["2. Production Quality Bar", "Pinned non-root Docker + Terraform remote state + CI security gates + K8s probes + alerts."],
      ["3. Runbook & Rollback Ready", "Koi aur engineer aapka project 5 min mein samajh, run, aur rollback kar sake!"],
      ["4. Recruiter-Ready README", "Live URL, diagram, metrics (`-78% image size`, `4m CI`), aur clear setup instructions top pe!"]
    ],
    "Interview": [
      ["1. Calm Structure (Observe → Mitigate → Fix → Prevent)", "Outage sawalon mein pehle service restore (MTTR kam!), phir root cause, phir CI prevention!"],
      ["2. Say 'I' + Exact Tool + Real Command", "Vague theory nahi — exact commands (`kubectl describe`, `ss -tulpn`, `terraform plan`) bolo."],
      ["3. Honesty Beats Bluffing", "EU interviewers honesty respect karte hain: 'I haven't used X in prod yet, here is how I'd verify it.'"],
      ["4. Practice Aloud in English (90s Timer)", "Dimaag mein samajhna aur English mein bolna alag skills hain — Mock Interview Timer daily use karo!"]
    ],
    "Design": [
      ["1. Requirements & Scale Estimate", "Users, RPS, latency target, EU region (GDPR), aur approximate monthly FinOps budget clarify karo."],
      ["2. Eliminate Single Points of Failure", "Multi-AZ, 2+ stateless replicas, managed DB + automated backups + read replica."],
      ["3. Edge Security & Caching", "Cloudflare CDN/WAF + Redis cache = fast response & kam DB load."],
      ["4. Trade-offs Explain Karo", "Har choice ki keemat hoti hai (cost vs HA vs complexity) — seniors trade-offs clearly batate hain!"]
    ],
    "English": [
      ["1. Clarity Over Fancy Accent", "Simple, short, confident English sentences Lisbon/Porto/remote EU teams ko sabse zyada pasand aate hain."],
      ["2. STAR Behavioral Framework", "**S**ituation → **T**ask → **A**ction → **R**esult (with numbers!)."],
      ["3. Clarifying Questions", "Sawal samajh na aaye to politely bolo: *'Just to confirm, you mean...?'*"],
      ["4. Daily Shadowing Practice", "Mock Interview ka `🔊 Listen (English)` aur Languages tab ka `▶ Shadow 10` daily 10 min!"]
    ],
    "Career": [
      ["1. ATS-Friendly 1–2 Page EU CV", "No clutter/progress bars — Action + Tool + Measurable Result + GitHub + Live Portfolio link!"],
      ["2. LinkedIn Keyword Alignment", "Headline: `DevOps Engineer | Ubuntu • Docker • Azure • Terraform • K8s • CI/CD | Open to Portugal/EU`."],
      ["3. Official Visa Research Only", "Portugal Tech Visa / D3 rules hamesha official `aima.gov.pt` / embassy portals se verify karo."],
      ["4. Quality > Spam Applications", "5–10 tailored JD-matched applications + short 4-line recruiter message roz!"]
    ],
    "Launch": [
      ["1. Keep the Daily Momentum Loop", "1h labs/system design + 5 tailored PT/EU apps + 10 PT sentences + weekly LinkedIn post!"],
      ["2. Track Everything in One Place", "Job tracker + Freelance lead tracker + JSON backup weekly export karo!"],
      ["3. Real Production Proof", "Har naya concept apni public GitHub repo aur live domain pe push karo."]
    ],
    "Review": [
      ["1. Active Recall (No Looking!)", "Notes band karke 5 core concepts apni zuban mein explain karne ki koshish karo."],
      ["2. Weak-Area Queue Clear Karo", "Dashboard ke `5-Minute Weak-Area Revision Queue` se saare red items clear karo."],
      ["3. Build-in-Public Post", "Is week ki 3 takeaways LinkedIn pe English mein share karo (international visibility!)."]
    ]
  };

  window.DEVOPS_DATA.getSubTopics = function (dayObj) {
    if (byDay[dayObj.day]) return byDay[dayObj.day];
    return byTopic[dayObj.topic] || byTopic["Linux"];
  };
})();
