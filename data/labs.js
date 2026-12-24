// 16 Tiered Stateful CLI Missions (Basic -> Advanced -> Pro -> Experienced) + Config Fixer + CLI Cheat Sheet
window.DEVOPS_DATA = window.DEVOPS_DATA || {};

window.DEVOPS_DATA.terminalMissions = [
  // ---------- TIER 1: BASIC ----------
  {
    id: "linux-basics", tier: "Basic", week: 1, day: 1,
    title: "Linux Navigation & Script Execution",
    difficulty: "Basic", xp: 60,
    goal: "Path check karo, hidden files dekho, `deploy/app.sh` read karo, executable banao aur run karo.",
    hint: "pwd  |  ls -la  |  cat deploy/app.sh  |  chmod +x deploy/app.sh  |  ./deploy/app.sh",
    steps: [
      { id: "s1", label: "Current directory check karo (`pwd`)", check: (c) => /^pwd\b/.test(c) },
      { id: "s2", label: "Hidden files samet list dekho (`ls -la`)", check: (c) => /^ls\s+.*-.*l/.test(c) },
      { id: "s3", label: "Script read karo (`cat deploy/app.sh`)", check: (c) => /^cat\s+.*app\.sh/.test(c) },
      { id: "s4", label: "Executable permission do (`chmod +x deploy/app.sh`)", check: (c) => /^chmod\s+(\+x|755)\s+.*app\.sh/.test(c) },
      { id: "s5", label: "Script execute karo (`./deploy/app.sh`)", check: (c) => /app\.sh$/.test(c) && (c.startsWith("./") || c.startsWith("bash ")) }
    ]
  },
  {
    id: "fs-builder", tier: "Basic", week: 1, day: 2,
    title: "Live Filesystem: Create, Write, Copy & Organize",
    difficulty: "Basic", xp: 75,
    goal: "Apna live Linux workspace banao! Folder create karo, `echo >` se config likho, copy aur `tree` check karo.",
    hint: "mkdir -p infra/prod  |  echo \"ENV=prod\" > infra/prod/app.env  |  cat infra/prod/app.env  |  cp infra/prod/app.env backups/  |  tree",
    steps: [
      { id: "s1", label: "Nested folder banao (`mkdir -p infra/prod`)", check: (c) => /^mkdir\s+-p\s+infra\/prod/.test(c) },
      { id: "s2", label: "Redirect se file likho (`echo \"ENV=prod\" > infra/prod/app.env`)", check: (c) => /^echo\s+.*>\s*infra\/prod\/app\.env/.test(c) },
      { id: "s3", label: "File contents verify karo (`cat infra/prod/app.env`)", check: (c) => /^cat\s+infra\/prod\/app\.env/.test(c) },
      { id: "s4", label: "Backup copy karo (`cp infra/prod/app.env backups/`)", check: (c) => /^cp\s+.*app\.env\s+backups/.test(c) },
      { id: "s5", label: "Directory tree inspect karo (`tree`)", check: (c) => /^tree\b/.test(c) }
    ]
  },
  {
    id: "linux-logs", tier: "Basic", week: 1, day: 3,
    title: "Production Log Hunting (grep + systemctl)",
    difficulty: "Basic", xp: 75,
    goal: "Nginx status check karo, running processes dekho, aur error logs mein `502` aur `ERROR` filter karo.",
    hint: "systemctl status nginx  |  ps aux  |  grep 502 logs/nginx-error.log  |  grep ERROR logs/app.log",
    steps: [
      { id: "s1", label: "Nginx status check karo (`systemctl status nginx`)", check: (c) => /^systemctl\s+status\s+nginx/.test(c) },
      { id: "s2", label: "Processes dekho (`ps aux`)", check: (c) => /^ps\s+(aux|-ef)/.test(c) },
      { id: "s3", label: "502 error filter karo (`grep 502 logs/nginx-error.log`)", check: (c) => /^grep\s+.*502.*nginx/.test(c) },
      { id: "s4", label: "App log mein ERROR dhundo (`grep ERROR logs/app.log`)", check: (c) => /^grep\s+.*ERROR.*app\.log/.test(c) }
    ]
  },
  {
    id: "dns-tls", tier: "Basic", week: 1, day: 6,
    title: "FreeDomain DNS, NS & SSL Certificate Check",
    difficulty: "Basic", xp: 80,
    goal: "Apne DigitalPlat FreeDomain (`devops.qzz.io`) ka A record, Cloudflare NS, HTTPS headers aur cert expiry verify karo.",
    hint: "dig devops.qzz.io  |  dig ns devops.qzz.io  |  curl -I https://devops.qzz.io  |  openssl s_client -connect devops.qzz.io:443",
    steps: [
      { id: "s1", label: "A record check karo (`dig devops.qzz.io`)", check: (c) => /^dig\s+(a\s+)?devops\.qzz\.io/i.test(c) },
      { id: "s2", label: "Cloudflare NS check karo (`dig ns devops.qzz.io`)", check: (c) => /^dig\s+ns\s+devops\.qzz\.io/i.test(c) },
      { id: "s3", label: "HTTPS headers verify karo (`curl -I https://devops.qzz.io`)", check: (c) => /^curl\s+.*-I.*devops\.qzz\.io/i.test(c) },
      { id: "s4", label: "TLS expiry date inspect karo (`openssl s_client -connect devops.qzz.io:443`)", check: (c) => /^openssl\s+/.test(c) }
    ]
  },

  // ---------- TIER 2: ADVANCED ----------
  {
    id: "log-pipeline", tier: "Advanced", week: 2, day: 10,
    title: "Unix Pipes Power: Find Top 502 Attacker IP!",
    difficulty: "Advanced", xp: 110,
    goal: "Real production task! `logs/access.log` se pipes (`|`) use karke `502` count karo aur top failing IP nikalo.",
    hint: "cat logs/access.log | grep 502 | wc -l  |  cat logs/access.log | grep 502 | awk '{print $1}' | sort | uniq -c | sort -rn",
    steps: [
      { id: "s1", label: "502 errors ki total lines count karo (`cat logs/access.log | grep 502 | wc -l`)", check: (c) => c.includes("access.log") && c.includes("grep") && c.includes("502") && c.includes("wc") },
      { id: "s2", label: "IP column extract karo (`awk '{print $1}'`)", check: (c) => c.includes("awk") && c.includes("$1") },
      { id: "s3", label: "Top failing IP rank karo (`sort | uniq -c | sort -rn`)", check: (c) => c.includes("sort") && c.includes("uniq -c") }
    ]
  },
  {
    id: "user-perm-hardening", tier: "Advanced", week: 1, day: 5,
    title: "SSH Hardening, Users, chown & Firewall",
    difficulty: "Advanced", xp: 100,
    goal: "Private SSH key ko safe permission `600` do, `deployer` user banao, ownership set karo aur `ufw` allow karo.",
    hint: "chmod 600 ~/.ssh/id_ed25519  |  sudo useradd deployer  |  chown deployer deploy/app.sh  |  ufw allow 443/tcp",
    steps: [
      { id: "s1", label: "SSH key secure karo (`chmod 600 ~/.ssh/id_ed25519`)", check: (c) => /^chmod\s+600\s+.*id_ed25519/.test(c) },
      { id: "s2", label: "Deploy user add karo (`sudo useradd deployer`)", check: (c) => /useradd|adduser/.test(c) },
      { id: "s3", label: "File ownership badlo (`chown deployer deploy/app.sh`)", check: (c) => /^chown\s+/.test(c) },
      { id: "s4", label: "Firewall port 443 allow karo (`ufw allow 443/tcp`)", check: (c) => /^ufw\s+allow\s+/.test(c) }
    ]
  },
  {
    id: "git-flow", tier: "Advanced", week: 2, day: 8,
    title: "Git Branch, Commit, Diff & Safe Revert",
    difficulty: "Advanced", xp: 90,
    goal: "Feature branch banao, stage & commit karo, diff aur history inspect karo.",
    hint: "git status  |  git checkout -b feat/ci-pipeline  |  git add .  |  git commit -m \"feat: add ci\"  |  git log --oneline",
    steps: [
      { id: "s1", label: "Repo status dekho (`git status`)", check: (c) => /^git\s+status/.test(c) },
      { id: "s2", label: "Feature branch banao (`git checkout -b feat/ci-pipeline`)", check: (c) => /^git\s+(checkout\s+-b|switch\s+-c)\s+feat\//.test(c) },
      { id: "s3", label: "Stage karo (`git add .`)", check: (c) => /^git\s+add\s+/.test(c) },
      { id: "s4", label: "Commit banao (`git commit -m \"feat: ...\"`)", check: (c) => /^git\s+commit\s+-m\s+/.test(c) },
      { id: "s5", label: "History check karo (`git log --oneline`)", check: (c) => /^git\s+log/.test(c) }
    ]
  },
  {
    id: "docker-ops", tier: "Advanced", week: 3, day: 16,
    title: "Docker Build, Run, Logs & Exec",
    difficulty: "Advanced", xp: 100,
    goal: "Image build karo, container port 8080 pe chalao, status, logs aur `docker exec` inspect karo.",
    hint: "docker build -t devops-web:v1 .  |  docker run -d -p 8080:80 --name web devops-web:v1  |  docker ps  |  docker logs web  |  docker exec web id",
    steps: [
      { id: "s1", label: "Image build karo (`docker build -t devops-web:v1 .`)", check: (c) => /^docker\s+build\s+/.test(c) },
      { id: "s2", label: "Container run karo (`docker run -d -p 8080:80 ...`)", check: (c) => /^docker\s+run\s+.*-d/.test(c) },
      { id: "s3", label: "Running containers (`docker ps`)", check: (c) => /^docker\s+ps/.test(c) },
      { id: "s4", label: "Logs dekho (`docker logs web`)", check: (c) => /^docker\s+logs\s+/.test(c) },
      { id: "s5", label: "Non-root user verify karo (`docker exec web id`)", check: (c) => /^docker\s+exec\s+/.test(c) }
    ]
  },

  // ---------- TIER 3: PRO ----------
  {
    id: "terraform-workflow", tier: "Pro", week: 6, day: 36,
    title: "Terraform Init -> Fmt -> Validate -> Plan -> Apply",
    difficulty: "Pro", xp: 120,
    goal: "Real team IaC flow execute karo aur apply ke baad outputs inspect karo.",
    hint: "terraform init  |  terraform fmt  |  terraform validate  |  terraform plan  |  terraform apply  |  terraform output",
    steps: [
      { id: "s1", label: "Providers init karo (`terraform init`)", check: (c) => /^terraform\s+init/.test(c) },
      { id: "s2", label: "Format check (`terraform fmt`)", check: (c) => /^terraform\s+fmt/.test(c) },
      { id: "s3", label: "Syntax validate (`terraform validate`)", check: (c) => /^terraform\s+validate/.test(c) },
      { id: "s4", label: "Plan review (`terraform plan`)", check: (c) => /^terraform\s+plan/.test(c) },
      { id: "s5", label: "Apply infra (`terraform apply`)", check: (c) => /^terraform\s+apply/.test(c) },
      { id: "s6", label: "Outputs check (`terraform output`)", check: (c) => /^terraform\s+output/.test(c) }
    ]
  },
  {
    id: "k8s-debug", tier: "Pro", week: 7, day: 45,
    title: "Kubernetes CrashLoopBackOff Rescue!",
    difficulty: "Pro", xp: 150,
    goal: "Production pod crash ho raha hai! Root cause dhundo, fix apply karo aur zero-downtime rollout verify karo.",
    hint: "kubectl get pods  |  kubectl describe pod api-7d9f8  |  kubectl logs api-7d9f8  |  kubectl apply -f k8s/api.yaml  |  kubectl rollout status deploy/api",
    steps: [
      { id: "s1", label: "Pods inspect karo (`kubectl get pods`)", check: (c) => /^kubectl\s+get\s+po/.test(c) },
      { id: "s2", label: "Events check karo (`kubectl describe pod api-7d9f8`)", check: (c) => /^kubectl\s+describe\s+pod/.test(c) },
      { id: "s3", label: "Crash logs padho (`kubectl logs api-7d9f8`)", check: (c) => /^kubectl\s+logs/.test(c) },
      { id: "s4", label: "Fix apply karo (`kubectl apply -f k8s/api.yaml`)", check: (c) => /^kubectl\s+apply\s+-f/.test(c) },
      { id: "s5", label: "Rollout healthy check (`kubectl rollout status deploy/api`)", check: (c) => /^kubectl\s+rollout\s+status/.test(c) }
    ]
  },
  {
    id: "k8s-scale-helm", tier: "Pro", week: 8, day: 51,
    title: "Helm Release, Scaling & ArgoCD GitOps",
    difficulty: "Pro", xp: 140,
    goal: "App ko 3 replicas pe scale karo aur Helm + ArgoCD sync status verify karo.",
    hint: "helm list  |  kubectl scale deploy/api --replicas=3  |  kubectl get svc  |  argocd app list",
    steps: [
      { id: "s1", label: "Helm releases check (`helm list`)", check: (c) => /^helm\s+(ls|list)/.test(c) },
      { id: "s2", label: "3 replicas scale karo (`kubectl scale deploy/api --replicas=3`)", check: (c) => /^kubectl\s+scale\s+.*--replicas=3/.test(c) },
      { id: "s3", label: "Services check (`kubectl get svc`)", check: (c) => /^kubectl\s+get\s+svc/.test(c) },
      { id: "s4", label: "ArgoCD apps sync check (`argocd app list`)", check: (c) => /^argocd\s+app\s+list/.test(c) }
    ]
  },
  {
    id: "archive-cron-bash", tier: "Pro", week: 4, day: 26,
    title: "Backup Automation: tar Archive + crontab",
    difficulty: "Pro", xp: 120,
    goal: "Logs folder ko compressed `.tar.gz` archive mein pack karo, archive verify karo aur cron jobs inspect karo.",
    hint: "tar -czf backups/logs.tar.gz logs  |  ls -lh backups/  |  crontab -l  |  find . -name '*.log'",
    steps: [
      { id: "s1", label: "Logs search karo (`find . -name '*.log'`)", check: (c) => /^find\s+.*\*\.log/.test(c) },
      { id: "s2", label: "Logs compress karo (`tar -czf backups/logs.tar.gz logs`)", check: (c) => /^tar\s+-czf\s+.*backups\/.*tar\.gz/.test(c) },
      { id: "s3", label: "Backup verify karo (`ls -lh backups/`)", check: (c) => /^ls\s+.*backups/.test(c) },
      { id: "s4", label: "Scheduled cron jobs dekho (`crontab -l`)", check: (c) => /^crontab\s+-l/.test(c) }
    ]
  },

  // ---------- TIER 4: EXPERIENCED / PORTUGAL INTERVIEW ----------
  {
    id: "incident-502", tier: "Experienced", week: 9, day: 63,
    title: "SEV-1 Live Fix: Production 502 Outage!",
    difficulty: "Experienced", xp: 180,
    goal: "Lisbon peak traffic pe `api` service fail ho gayi (`502 Bad Gateway`). Exact SRE flow se diagnose aur restore karo!",
    hint: "systemctl status api  |  ss -tulpn  |  journalctl -u api  |  systemctl restart api  |  curl -I http://localhost:8080",
    steps: [
      { id: "s1", label: "Failed service check (`systemctl status api`)", check: (c) => /^systemctl\s+status\s+api/.test(c) },
      { id: "s2", label: "Listening ports verify (`ss -tulpn`)", check: (c) => /^ss\s+-tulpn/.test(c) },
      { id: "s3", label: "Systemd journal check (`journalctl -u api`)", check: (c) => /^journalctl/.test(c) },
      { id: "s4", label: "Service recover karo (`systemctl restart api`)", check: (c) => /^systemctl\s+(restart|start)\s+api/.test(c) },
      { id: "s5", label: "200 OK verify karo (`curl -I http://localhost:8080`)", check: (c) => /^curl\s+.*localhost:8080/.test(c) }
    ]
  },
  {
    id: "disk-oom-triage", tier: "Experienced", week: 11, day: 71,
    title: "Disk 92% Full & Memory Triage Drill",
    difficulty: "Experienced", xp: 160,
    goal: "Alert aaya: Disk `92%` full! Check disk/RAM, biggest file dhundo, delete karo, aur disk healthy confirm karo.",
    hint: "df -h  |  free -h  |  du -sh  |  rm logs/old-debug.log  |  df -h",
    steps: [
      { id: "s1", label: "Disk usage dekho (`df -h`)", check: (c) => /^df\s+-h/.test(c) },
      { id: "s2", label: "Memory check karo (`free -h`)", check: (c) => /^free\s+-h/.test(c) },
      { id: "s3", label: "Bara folder/file pakro (`du -sh`)", check: (c) => /^du\s+/.test(c) },
      { id: "s4", label: "Huge debug log delete karo (`rm logs/old-debug.log`)", check: (c) => /^rm\s+.*old-debug\.log/.test(c) }
    ]
  },
  {
    id: "devsecops-audit", tier: "Experienced", week: 8, day: 53,
    title: "DevSecOps Security Audit (gitleaks + trivy)",
    difficulty: "Experienced", xp: 160,
    goal: "EU/GDPR release se pehle secrets, container CVEs, aur Kubernetes events audit karo.",
    hint: "gitleaks detect  |  trivy image devops-web:v1  |  kubectl get events  |  chmod 600 ~/.ssh/id_ed25519",
    steps: [
      { id: "s1", label: "Secret leak scan (`gitleaks detect`)", check: (c) => /^gitleaks\b/.test(c) },
      { id: "s2", label: "Container CVE scan (`trivy image devops-web:v1`)", check: (c) => /^trivy\b/.test(c) },
      { id: "s3", label: "Cluster events check (`kubectl get events`)", check: (c) => /^kubectl\s+get\s+ev/.test(c) },
      { id: "s4", label: "SSH key permissions audit (`chmod 600 ~/.ssh/id_ed25519`)", check: (c) => /^chmod\s+600\s+.*id_ed25519/.test(c) }
    ]
  },
  {
    id: "eu-interview-boss", tier: "Experienced", week: 12, day: 83,
    title: "Portugal Live Technical Interview Boss Drill!",
    difficulty: "Experienced", xp: 250,
    goal: "Portugal hiring manager dekh raha hai! 1) Failing IP log pipe karo, 2) API recover karo, 3) K8s fix rollout, 4) Terraform plan, 5) HTTPS & Trivy verify!",
    hint: "cat logs/access.log | grep 502 | awk '{print $1}' | sort | uniq -c  |  systemctl restart api  |  kubectl apply -f k8s/api.yaml  |  terraform plan  |  trivy image devops-web:v1  |  curl -I https://devops.qzz.io",
    steps: [
      { id: "s1", label: "Log pipe se failing IP nikalo (`grep 502 ... | awk '{print $1}'`)", check: (c) => c.includes("502") && c.includes("awk") },
      { id: "s2", label: "API service restore (`systemctl restart api`)", check: (c) => /^systemctl\s+(restart|start)\s+api/.test(c) },
      { id: "s3", label: "K8s deployment fix (`kubectl apply -f k8s/api.yaml`)", check: (c) => /^kubectl\s+apply\s+-f/.test(c) },
      { id: "s4", label: "IaC dry-run (`terraform plan`)", check: (c) => /^terraform\s+plan/.test(c) },
      { id: "s5", label: "Security scan (`trivy image devops-web:v1`)", check: (c) => /^trivy\b/.test(c) },
      { id: "s6", label: "Live HTTPS verify (`curl -I https://devops.qzz.io`)", check: (c) => /^curl\s+.*-I/.test(c) }
    ]
  }
];

window.DEVOPS_DATA.cliCheatSheet = [
  { tier: "Basic", cmd: "ls -la", use: "Hidden files, permissions, owner aur size dekho." },
  { tier: "Basic", cmd: "mkdir -p infra/prod", use: "Parent folders samet nested directory banao." },
  { tier: "Basic", cmd: "echo \"ENV=prod\" > .env", use: "File create/overwrite karo (`>>` se append hota hai)." },
  { tier: "Basic", cmd: "chmod +x deploy/app.sh", use: "Script executable banao (`chmod 755` = safe prod)." },
  { tier: "Basic", cmd: "tree", use: "Poore project ka folder structure visual dekho." },
  { tier: "Basic", cmd: "dig ns devops.qzz.io", use: "Cloudflare Nameservers propagation verify karo." },
  { tier: "Advanced", cmd: "cat logs/access.log | grep 502 | wc -l", use: "Real pipe: total 502 errors count karo." },
  { tier: "Advanced", cmd: "cat logs/access.log | grep 502 | awk '{print $1}' | sort | uniq -c | sort -rn", use: "Top failing/attacking IP address dhoondho!" },
  { tier: "Advanced", cmd: "chmod 600 ~/.ssh/id_ed25519", use: "SSH private key harden karo (owner only)." },
  { tier: "Advanced", cmd: "find . -name '*.log'", use: "Saari `.log` files recursively find karo." },
  { tier: "Advanced", cmd: "docker build -t devops-web:v1 .", use: "Pinned version Docker image build karo." },
  { tier: "Advanced", cmd: "git checkout -b feat/ci-pipeline", use: "Safe feature branch workflow start karo." },
  { tier: "Pro", cmd: "tar -czf backups/logs.tar.gz logs", use: "Logs directory ka compressed backup archive banao." },
  { tier: "Pro", cmd: "terraform plan", use: "Apply se pehle hamesha infra diff review karo!" },
  { tier: "Pro", cmd: "kubectl describe pod api-7d9f8", use: "Exit code (e.g. 137 OOMKilled) & events dekho." },
  { tier: "Pro", cmd: "kubectl rollout status deploy/api", use: "Zero-downtime rollout healthy hone ka proof lo." },
  { tier: "Pro", cmd: "argocd app list", use: "GitOps sync & health drift check karo." },
  { tier: "Experienced", cmd: "ss -tulpn", use: "Listening ports & exact upstream app process pakro." },
  { tier: "Experienced", cmd: "df -h", use: "Disk full outage (`92%+`) instantly detect karo." },
  { tier: "Experienced", cmd: "du -sh", use: "Konsa folder/file sabse zyada disk kha raha hai." },
  { tier: "Experienced", cmd: "free -h", use: "RAM & swap availability inspect karo." },
  { tier: "Experienced", cmd: "gitleaks detect", use: "Secret leak audit (PR/release blocker)." },
  { tier: "Experienced", cmd: "trivy image devops-web:v1", use: "Container HIGH/CRITICAL CVE scan." },
  { tier: "Experienced", cmd: "openssl s_client -connect devops.qzz.io:443", use: "Live TLS certificate expiry date check karo." }
];

window.DEVOPS_DATA.configChallenges = [
  {
    id: "fix-dockerfile",
    title: "Fix Insecure Production Dockerfile",
    badge: "Docker / DevSecOps",
    xp: 100,
    scenario: "Is Dockerfile mein 4 critical production mistakes hain: `:latest` tag, root user, missing `HEALTHCHECK`, aur bad layer caching (`COPY . .` pehle aa gaya). Isay fix karo!",
    starter: `FROM node:latest
WORKDIR /app
COPY . .
RUN npm install
EXPOSE 3000
CMD ["npm", "start"]`,
    solutionHint: "Use pinned alpine image (e.g. `node:20-alpine`), copy `package*.json` BEFORE `npm ci`, add non-root `USER`, and add `HEALTHCHECK`.",
    checks: [
      { label: "Pinned tag use karo (`:latest` hatao, e.g. `node:20-alpine`)", test: (v) => /^FROM\s+node:\d+/m.test(v) && !/^FROM\s+node:latest/m.test(v) },
      { label: "Layer caching: `COPY package` pehle, `COPY . .` baad mein", test: (v) => { const p = v.search(/COPY\s+package/i); const a = v.search(/COPY\s+\.\s+\./); return p !== -1 && a !== -1 && p < a; } },
      { label: "Non-root user set karo (`USER node` ya `USER appuser`)", test: (v) => /^USER\s+(?!root)\S+/m.test(v) },
      { label: "Container `HEALTHCHECK` add karo", test: (v) => /^HEALTHCHECK\s+/m.test(v) }
    ],
    sampleSolution: `FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:3000/health || exit 1
CMD ["npm", "start"]`
  },
  {
    id: "fix-k8s-deploy",
    title: "Fix Kubernetes CrashLoopBackOff YAML",
    badge: "Kubernetes",
    xp: 120,
    scenario: "Is Deployment mein production bugs hain: `latest` image tag, missing resource `requests`/`limits`, missing `readinessProbe`, aur single replica (`replicas: 1`). Fix karo!",
    starter: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: portfolio-api
spec:
  replicas: 1
  selector:
    matchLabels:
      app: portfolio-api
  template:
    metadata:
      labels:
        app: portfolio-api
    spec:
      containers:
        - name: api
          image: ghcr.io/me/api:latest
          ports:
            - containerPort: 8080`,
    solutionHint: "Set `replicas: 2` (ya 3), pin image tag (`:1.0.0`), add `resources:` with `requests` + `limits`, add `readinessProbe:` and `livenessProbe:`.",
    checks: [
      { label: "HA ke liye `replicas: 2` ya zyada rakho", test: (v) => /replicas:\s*[2-9]/.test(v) },
      { label: "Image tag pin karo (`:latest` hatao)", test: (v) => /image:\s*\S+:(?!latest)\S+/.test(v) },
      { label: "`resources:` mein `requests` aur `limits` add karo", test: (v) => /resources:/.test(v) && /requests:/.test(v) && /limits:/.test(v) },
      { label: "`readinessProbe:` add karo (zero-downtime rollout ke liye)", test: (v) => /readinessProbe:/.test(v) }
    ],
    sampleSolution: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: portfolio-api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: portfolio-api
  template:
    metadata:
      labels:
        app: portfolio-api
    spec:
      containers:
        - name: api
          image: ghcr.io/me/api:1.2.0
          ports:
            - containerPort: 8080
          resources:
            requests:
              cpu: "100m"
              memory: "128Mi"
            limits:
              cpu: "300m"
              memory: "256Mi"
          readinessProbe:
            httpGet:
              path: /health
              port: 8080
            initialDelaySeconds: 5
          livenessProbe:
            httpGet:
              path: /health
              port: 8080
            initialDelaySeconds: 15`
  },
  {
    id: "fix-gha-cicd",
    title: "Secure & Complete GitHub Actions CI/CD",
    badge: "CI/CD",
    xp: 110,
    scenario: "Ye workflow har push pe bina tests ke deploy karta hai aur explicit `permissions` nahi deta. Least-privilege permissions, test step, aur security scan (`trivy`) add karo!",
    starter: `name: Deploy
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t myapp .`,
    solutionHint: "Add `permissions: contents: read`, a `test` step (e.g. `npm test` or `pytest`), and a `trivy` scan step before deploy.",
    checks: [
      { label: "Least-privilege `permissions:` block add karo", test: (v) => /permissions:/.test(v) && /contents:\s*read/.test(v) },
      { label: "Automated test step add karo (`test` / `pytest` / `lint`)", test: (v) => /(npm test|pytest|go test|lint)/i.test(v) },
      { label: "Security scan add karo (`trivy`)", test: (v) => /trivy/i.test(v) },
      { label: "Branch filter lagao (`branches: [main]`)", test: (v) => /branches:/.test(v) }
    ],
    sampleSolution: `name: CI/CD Pipeline
on:
  push:
    branches: [main]
permissions:
  contents: read
jobs:
  build-and-scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run unit tests
        run: npm test
      - name: Build image
        run: docker build -t myapp:1.0.0 .
      - name: Scan image with Trivy
        uses: aquasecurity/trivy-action@v0.36.0
        with:
          image-ref: myapp:1.0.0
          severity: HIGH,CRITICAL`
  },
  {
    id: "fix-terraform",
    title: "Production-Grade Terraform Block",
    badge: "Terraform / IaC",
    xp: 120,
    scenario: "Is Terraform config mein remote backend, provider version pinning, aur hardcoded values ka issue hai. Isko team-ready banao!",
    starter: `provider "aws" {
  region = "eu-west-1"
}

resource "aws_s3_bucket" "assets" {
  bucket = "my-bucket-12345"
}`,
    solutionHint: "Add `terraform { required_version ... backend \"s3\" { ... } required_providers { ... } }`, replace hardcoded region with `var.region`, and add `tags`.",
    checks: [
      { label: "`required_providers` version pin karo", test: (v) => /required_providers/.test(v) && /version\s*=/.test(v) },
      { label: "Remote state `backend` configure karo (`s3` ya `gcs`)", test: (v) => /backend\s+"(s3|gcs|azurerm)"/.test(v) },
      { label: "Hardcoded value ki jagah `var.` variable use karo", test: (v) => /var\.\w+/.test(v) },
      { label: "Cost/ownership ke liye `tags =` add karo", test: (v) => /tags\s*=/.test(v) }
    ],
    sampleSolution: `terraform {
  required_version = ">= 1.7.0"
  backend "s3" {
    bucket         = "my-tf-state-eu"
    key            = "prod/terraform.tfstate"
    region         = "eu-west-1"
    encrypt        = true
    dynamodb_table = "tf-state-lock"
  }
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

variable "region" {
  type    = string
  default = "eu-west-1"
}

provider "aws" {
  region = var.region
}

resource "aws_s3_bucket" "assets" {
  bucket = "my-portfolio-assets-eu"
  tags = {
    Environment = "prod"
    ManagedBy   = "terraform"
  }
}`
  }
];
