// Offline Roman Urdu DevOps Mentor Knowledge Base + Smart Matcher
// Covers core DevOps, Cloud, K8s, IaC, CI/CD, DevSecOps, SRE, Troubleshooting, DigitalPlat FreeDomain & Portugal/EU Career
window.DEVOPS_DATA = window.DEVOPS_DATA || {};

window.DEVOPS_DATA.mentorKB = [
  {
    id: "devops-intro",
    keywords: ["devops", "kya hota", "what is", "kaise start", "beginner", "roadmap", "12 week", "expert"],
    title: "DevOps Kya Hota Hai? (Simple Roman Urdu)",
    answer: "DevOps = **Development + Operations**. Iska maqsad code ko laptop se production tak **fast, automated, secure, aur reliable** tareeke se pohanchana hai.\n\nIs 12-week roadmap ka exact flow:\n1. **Month 1:** Linux, Networking/DNS, Git, Docker, CI/CD (GitHub Actions)\n2. **Month 2:** Cloud (AWS/Azure/GCP), Terraform (IaC), Kubernetes, ArgoCD (GitOps), DevSecOps\n3. **Month 3:** Prometheus/Grafana/Loki, Capstone Project, Troubleshooting, Portugal & EU CV/Visa launch.",
    code: "Code -> Git Push -> CI (Test+Scan) -> Docker Build -> Terraform/K8s Deploy -> Grafana Monitor",
    tip: "Portugal/EU interviews mein sirf tools ke naam nahi, balkay 'automation, reliability, security' pe focus rakhein."
  },
  {
    id: "linux-basics",
    keywords: ["linux", "ubuntu", "chmod", "chown", "permission", "sudo", "terminal", "ls", "pwd", "bash", "shell", "systemd", "systemctl", "cron"],
    title: "Linux Basics, Permissions & Services",
    answer: "Har cloud server aur Docker container ke neeche **Linux** chalta hai. 4 cheezein master kar lo:\n- **Files & navigation:** `pwd`, `ls -la`, `cd`, `cat`, `less`, `find`\n- **Permissions:** `chmod 755 script.sh` (Owner rwx, baaki r-x). Kabhi `777` production mein na lagao!\n- **Processes & services:** `ps aux`, `top`/`htop`, `systemctl status nginx`, `journalctl -u nginx -f`\n- **Text hunting:** `grep`, `awk`, `sed`, `tail -f`.",
    code: "chmod 755 deploy.sh\nsystemctl status nginx\ngrep -i \"error\" /var/log/nginx/error.log | tail -n 20",
    tip: "Har roz 15 min isi website ke Interactive Terminal tab mein practice karo."
  },
  {
    id: "ssh-security",
    keywords: ["ssh", "key", "pem", "login", "remote server", "firewall", "ufw", "port"],
    title: "SSH & Server Hardening",
    answer: "Remote Linux server pe **SSH key** se login hota hai, password se nahi.\n- Public key server ke `~/.ssh/authorized_keys` mein rakhte hain.\n- Private key (`id_ed25519`) **kisi ke sath share mat karo**.\n- Key permission `chmod 600` honi chahiye warna SSH error deta hai.\n- Firewall (`ufw`) se sirf required ports (22, 80, 443) open rakho.",
    code: "ssh-keygen -t ed25519 -C \"devops@yourdomain.qzz.io\"\nchmod 600 ~/.ssh/id_ed25519\nssh -i ~/.ssh/id_ed25519 ubuntu@YOUR_SERVER_IP",
    tip: "Production servers pe root login disable karo (`PermitRootLogin no`)."
  },
  {
    id: "networking-dns",
    keywords: ["dns", "domain", "dig", "nslookup", "cname", "record", "nameserver", "ns", "tcp", "http", "https", "tls", "ssl", "port", "curl", "ip"],
    title: "DNS, HTTP/HTTPS & TLS (Cloudflare ke sath)",
    answer: "Jab user `yourdomain.qzz.io` kholta hai:\n1. Browser **DNS** se poochta hai ke is domain ka IP kya hai (`A` record ya `CNAME`).\n2. **Nameserver (NS)** batata hai ke DNS ka maalik kaun hai (hum Cloudflare use karte hain).\n3. Phir **TLS/HTTPS** encrypted connection banata hai port **443** par.\n4. Response status codes: `200` OK, `301` redirect, `401/403` auth error, `404` missing, `500` app crash, `502` upstream down.",
    code: "dig yourdomain.qzz.io\ndig ns yourdomain.qzz.io\ncurl -I https://yourdomain.qzz.io",
    tip: "DigitalPlat FreeDomain se sirf **NS records** Cloudflare pe point karne hain — baaki SSL, CDN aur subdomains free milte hain!"
  },
  {
    id: "nginx-502",
    keywords: ["nginx", "502", "bad gateway", "reverse proxy", "503", "504", "gateway timeout", "upstream"],
    title: "502 Bad Gateway / Nginx Reverse Proxy Fix",
    answer: "**Reverse proxy** (Nginx) user ka traffic receive karke peeche app server (e.g. `localhost:8080`) ko bhejta hai.\n- **502 Bad Gateway:** Backend app down hai, crashed hai, ya wrong port pe listen kar rahi hai.\n- **504 Gateway Timeout:** Backend bohot slow hai ya deadlock mein hai.\n\n**Fix order:**\n1. `nginx -t` (syntax check)\n2. `systemctl status nginx`\n3. App running check: `ss -tulpn | grep 8080`\n4. Logs check: `/var/log/nginx/error.log`.",
    code: "sudo nginx -t && sudo systemctl reload nginx\nss -tulpn | grep 8080\nsudo tail -n 30 /var/log/nginx/error.log",
    tip: "Portugal/EU interviews ka TOP troubleshooting sawal hai: '502 kaise debug karoge?'"
  },
  {
    id: "git-github",
    keywords: ["git", "github", "commit", "branch", "merge", "rebase", "revert", "reset", "pull request", "pr", "conflict", "push"],
    title: "Git & GitHub Team Workflow",
    answer: "Team mein kabhi seedha `main` pe push nahi karte:\n1. Feature branch banao: `git checkout -b feat/login`\n2. Clean commits karo (`feat:`, `fix:`, `chore:`)\n3. **Pull Request (PR)** open karo taake CI checks + review ho\n4. **Revert vs Reset:** Shared branch pe galti undo karne ke liye hamesha `git revert <hash>` use karo (history safe rehti hai!).",
    code: "git checkout -b feat/docker-setup\ngit add .\ngit commit -m \"feat: add multi-stage Dockerfile\"\ngit push -u origin feat/docker-setup",
    tip: "Har Din commit karo — green GitHub graph EU recruiters ke liye trust signal hai."
  },
  {
    id: "docker",
    keywords: ["docker", "container", "image", "dockerfile", "compose", "volume", "multi-stage", "layer", "caching", "alpine", "root", "healthcheck"],
    title: "Docker, Multi-Stage Builds & Best Practices",
    answer: "Docker app + uski dependencies ko ek portable **image** mein pack karta hai taake har machine pe exact same chale ('works on my machine' khatam!).\n\n**Production Golden Rules:**\n- `:latest` mat use karo — version pin karo (e.g. `node:20-alpine`)\n- **Multi-stage build** se image size 10x chhota karo\n- `COPY package*.json` pehle rakho (layer caching!)\n- Non-root `USER` aur `HEALTHCHECK` zaroor lagao.",
    code: "docker build -t myapp:1.0.0 .\ndocker run -d -p 8080:80 --name web myapp:1.0.0\ndocker ps\ndocker logs -f web",
    tip: "Practice Lab -> Config Fixer mein ja kar 'Fix Insecure Dockerfile' mission zaroor solve karo!"
  },
  {
    id: "cicd-gha",
    keywords: ["ci/cd", "cicd", "ci", "cd", "github actions", "pipeline", "workflow", "yaml", "deploy", "jenkins", "gitlab", "ghcr", "secrets"],
    title: "CI/CD & GitHub Actions Pipeline",
    answer: "**CI (Continuous Integration):** Har PR/push pe auto lint, test, aur security scan.\n**CD (Continuous Delivery/Deployment):** Tests pass hon to auto Docker image push + deploy!\n\n- **GitHub Actions** modern teams aur startups (Portugal/EU) mein super popular hai.\n- Secrets hamesha `${{ secrets.NAME }}` mein rakho — YAML mein kabhi hardcode mat karo!\n- `permissions: contents: read` (least privilege) add karo.",
    code: "on:\n  push:\n    branches: [main]\npermissions:\n  contents: read\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm test",
    tip: "Isi website ke repo mein already `.github/workflows/deploy.yml` maujood hai — live example dekh lo!"
  },
  {
    id: "cloud-aws",
    keywords: ["cloud", "aws", "azure", "gcp", "iam", "vpc", "ec2", "s3", "free tier", "billing", "cost", "finops", "eu-west"],
    title: "Cloud Fundamentals (AWS / Azure / GCP) & Cost Safety",
    answer: "Ek cloud deep seekh lo (Portugal/EU mein **AWS** aur **Azure** sabse high demand hain, GCP bhi strong hai):\n- **IAM:** Users, Roles, Policies (**Least Privilege!**)\n- **Networking (VPC):** Public vs Private subnets, Security Groups, NAT\n- **Compute:** EC2/VM, Containers (ECS/AKS/EKS)\n- **Storage:** S3/Blob (private by default, encrypted)\n- **Cost Safety:** Sabse PEHLA kaam **Billing Alert** lagao ($1 / $5 threshold)!",
    code: "# EU Regions (low latency for Portugal!)\nAWS: eu-west-1 (Ireland), eu-central-1 (Frankfurt), eu-south-2 (Spain)\nAzure: West Europe / North Europe",
    tip: "Root account se roz kaam mat karo — MFA enable karo aur IAM user/role use karo."
  },
  {
    id: "terraform",
    keywords: ["terraform", "iac", "infrastructure as code", "state", "lock", "tfstate", "plan", "apply", "destroy", "module", "backend", "provider", "hcl", "drift"],
    title: "Terraform (Infrastructure as Code) & State Safety",
    answer: "Manual cloud console clicking (`ClickOps`) se galti hoti hai aur duplicate nahi hota. **Terraform** se servers, VPC, S3 sab code mein likhte hain.\n\n**Safe Workflow:** `init` -> `validate` -> `plan` (diff padho!) -> `apply`.\n- **Remote State + Locking:** State file kabhi Git pe mat dalo! S3/GCS backend + encryption + lock use karo.\n- **State Lock Error:** Pehle confirm karo koi dusra CI job nahi chal raha, phir `terraform force-unlock <LOCK_ID>`.",
    code: "terraform init\nterraform validate\nterraform plan -out=tfplan\nterraform apply tfplan",
    tip: "Hamesha provider versions pin karo (`version = \"~> 5.0\"`) aur `tags` lagao FinOps tracking ke liye."
  },
  {
    id: "kubernetes",
    keywords: ["kubernetes", "k8s", "kubectl", "pod", "deployment", "service", "ingress", "configmap", "secret", "hpa", "node", "cluster", "k3s", "kind", "minikube", "probe", "readiness", "liveness"],
    title: "Kubernetes (K8s) Core Concepts",
    answer: "Kubernetes (K8s) containers ko automatically **schedule, scale, aur self-heal** karta hai.\n- **Pod:** Sabse chhoti unit (1 ya zyada containers)\n- **Deployment:** Replicas & zero-downtime rolling updates manage karta hai\n- **Service:** Pods ko stable IP/DNS deta hai\n- **Ingress:** HTTP/HTTPS domain routing (`api.yourdomain.qzz.io`)\n- **ConfigMap / Secret:** Config aur passwords image se bahar rakhta hai\n- **Readiness vs Liveness:** Readiness traffic rokta hai; Liveness crashed container restart karta hai!",
    code: "kubectl get pods -A\nkubectl describe pod <name>\nkubectl logs <name> --previous\nkubectl rollout status deploy/api",
    tip: "Local learning free mein **k3s** ya **kind** se karo — paid EKS cluster zaroori nahi!"
  },
  {
    id: "crashloop",
    keywords: ["crashloopbackoff", "oomkilled", "137", "imagepullbackoff", "pending", "evicted", "error", "debug pod", "troubleshoot k8s"],
    title: "Kubernetes Errors Cheat Sheet (CrashLoop / OOMKilled / Pending)",
    answer: "Har common pod status ka exact matlab:\n- **`CrashLoopBackOff`:** App start ho ke bar bar crash ho rahi hai -> `kubectl logs <pod> --previous` aur env/DB check karo.\n- **`OOMKilled` (Exit 137):** Memory limit exceed ho gayi -> memory leak check karo ya `resources.limits.memory` barhao.\n- **`ImagePullBackOff`:** Image name/tag galat ya registry secret missing -> `describe pod` Events dekho.\n- **`Pending`:** Cluster mein enough CPU/RAM nahi ya PVC bind nahi hua.",
    code: "kubectl get events --sort-by='.lastTimestamp' | tail -n 15\nkubectl describe pod api-7d9f8\nkubectl logs api-7d9f8 --previous",
    tip: "Interactive Terminal mein 'Kubernetes CrashLoopBackOff Rescue!' mission practice karo."
  },
  {
    id: "helm-argocd",
    keywords: ["helm", "chart", "argocd", "gitops", "sync", "drift", "rollback", "values.yaml"],
    title: "Helm & ArgoCD (GitOps)",
    answer: "- **Helm:** Kubernetes YAML ka package manager (`values.yaml` se dev/staging/prod alag config se deploy).\n- **GitOps (ArgoCD):** **Git = Single Source of Truth**. ArgoCD cluster ko continuously Git repo se compare karta hai. Agar koi manual `kubectl edit` kar de, ArgoCD **drift** detect karke auto-heal kar deta hai!",
    code: "helm list -A\nhelm upgrade --install myapp ./chart -f values-prod.yaml\nargocd app list",
    tip: "EU companies mein GitOps (ArgoCD / Flux) mid-level aur senior DevOps jobs ka major differentiator hai."
  },
  {
    id: "devsecops",
    keywords: ["security", "devsecops", "trivy", "gitleaks", "rbac", "owasp", "vulnerability", "scan", "cve", "secret leak", "gdpr"],
    title: "DevSecOps Essentials (Shift-Left Security)",
    answer: "Security deploy ke baad nahi, **har PR pe** check hoti hai:\n- **`gitleaks`:** Git commit mein accidentally pushed API keys pakarta hai\n- **`trivy`:** Docker image, filesystem, aur IaC vulnerabilities scan karta hai\n- **Non-root container + Least-privilege IAM/RBAC**\n- **Pin versions** (Actions `@v4`/SHA, Docker tags, Terraform providers).",
    code: "trivy image --severity HIGH,CRITICAL myapp:1.0.0\ngitleaks detect --source . -v",
    tip: "Europe/Portugal mein **GDPR** ki wajah se security awareness interviews mein bohot matter karta hai."
  },
  {
    id: "observability",
    keywords: ["monitoring", "observability", "prometheus", "grafana", "loki", "logs", "metrics", "traces", "alert", "sli", "slo", "sla", "error budget", "mttr", "uptime"],
    title: "Prometheus, Grafana, Loki & SRE (SLI/SLO)",
    answer: "Observability ke **3 pillars**: **Metrics** (Prometheus), **Logs** (Loki), **Traces** (OpenTelemetry/Tempo) — aur visualization **Grafana** pe!\n- **SLI:** Asli measurement (e.g. 99.95% requests successful)\n- **SLO:** Target (e.g. 99.9% uptime)\n- **Error Budget:** Allowed downtime (`100% - 99.9% ≈ 43 min/month`)\n- **Alerting rule:** Noisy alerts mat banao — sirf actionable alerts (`symptom-based`) rakho.",
    code: "# PromQL example: HTTP 5xx error rate (%)\nsum(rate(http_requests_total{status=~\"5..\"}[5m]))\n/ sum(rate(http_requests_total[5m])) * 100",
    tip: "Apne domain pe `status.yourdomain.qzz.io` (Uptime Kuma) aur Grafana dashboard screenshot portfolio mein lagao."
  },
  {
    id: "digitalplat-domain",
    keywords: ["free domain", "digitalplat", "qzz", "dpdns", "cloudflare", "hosting", "github pages", "cloudflare pages", "subdomain", "freeDomain"],
    title: "DigitalPlat FreeDomain + Free Hosting Setup",
    answer: "Best free setup:\n1. `domain.digitalplat.org` (`DigitalPlatDev/FreeDomain`) se **`.qzz.io`** ya **`.dpdns.org`** claim karo (`.xx.kg` / `.us.kg` EU CV ke liye avoid karo).\n2. Free **Cloudflare** account mein domain add karo aur 2 **Nameservers (NS)** DigitalPlat panel mein paste karo.\n3. Is website ko **Cloudflare Pages** ya **GitHub Pages** pe $0 mein deploy karo — SSL auto-on!\n4. Subdomains (`docs.`, `api.`, `grafana.`, `status.`, `cv.`) Cloudflare DNS se add karo.",
    code: "Recommended: <yourname>.qzz.io\nNote: GitHub KYC & annual renewal policies panel pe zaroor check karein.",
    tip: "Domain & Hosting tab mein step-by-step interactive wizard open hai!"
  },
  {
    id: "portugal-jobs",
    keywords: ["portugal", "lisbon", "porto", "visa", "d3", "tech visa", "eu", "europe", "international", "job", "salary", "cv", "resume", "linkedin", "interview", "relocation"],
    title: "Portugal & International DevOps Job/Visa Prep",
    answer: "Portugal (Lisbon, Porto, Braga) mein English-speaking Cloud/DevOps roles strong hain.\n\n**Winning Checklist:**\n- **CV:** 1–2 page clean English PDF (ATS-friendly, metrics + GitHub + live domain link!)\n- **Visa pathways:** Official Portuguese government / AIMA portals pe **Tech Visa** aur **D3 (Highly Qualified Activity)** ki latest requirements check karo (rules update hotay rehte hain).\n- **Stack demand:** Linux, Docker, Kubernetes, Terraform, AWS/Azure, GitHub Actions/GitLab CI, Prometheus/Grafana.\n- **Interview style:** Clear English, honest problem-solving, calm debugging, aur 'Why?' samajhna (sirf ratta nahi!).",
    code: "Strong CV bullet:\n\"Automated CI/CD with GitHub Actions & Docker, cutting deploy time from 25m to 4m (-84%).\"",
    tip: "Portugal Hub tab mein CV checker, bullet rewriter, aur Job Application Tracker built-in hain!"
  },
  {
    id: "python-yaml",
    keywords: ["python", "yaml", "json", "script", "automation", "api", "indentation"],
    title: "Python & YAML Basics for DevOps",
    answer: "DevOps mein full web app dev nahi, **automation scripting** chahiye:\n- **YAML:** Strict 2-space indentation! Tabs kabhi use mat karo (CI/K8s errors ki #1 wajah).\n- **Python:** File/JSON parsing, REST API calls (`requests`), health checks, log analysis, aur AWS `boto3` basics.\n- **Bash:** Quick Linux tasks, `set -euo pipefail` hamesha top pe rakho.",
    code: "#!/usr/bin/env bash\nset -euo pipefail\ncurl -fsS https://yourdomain.qzz.io/health || exit 1",
    tip: "K8s/Actions YAML error ho to sabse pehle indentation aur quotes check karo."
  },
  {
    id: "interview-tips",
    keywords: ["interview", "english", "star", "system design", "sawal", "prepare", "mock", "confidence", "postmortem", "incident"],
    title: "International Interview Winning Formula (STAR + Calm Debug)",
    answer: "Behavioral sawalon ke liye **STAR** method use karo:\n- **S (Situation):** Kya problem thi?\n- **T (Task):** Aapki responsibility kya thi?\n- **A (Action):** Aapne exact kaunse commands/tools/steps lagaye?\n- **R (Result):** Measurable impact kya hua (e.g., 99.9% uptime, 60% faster CI)?\n\nAgar answer na aata ho to jhoot mat bolo — honestly kaho: *\"I haven't used that in production yet, here is how I would verify it from logs/docs.\"* EU interviewers honesty ko bohot respect karte hain!",
    code: "Practice daily in Quiz & Incident Arena -> 15 min/day = Expert fluency in 12 weeks!",
    tip: "Hamesha follow-up question poocho: 'How does your team handle incident postmortems and on-call?'"
  }
];

window.DEVOPS_DATA.askOfflineMentor = function (query) {
  const q = (query || "").toLowerCase().trim();
  if (!q) {
    return {
      title: "Koi bhi DevOps sawal poocho! 👋",
      answer: "Mujhe Roman Urdu ya English mein kuch bhi poocho — jaise:\n- *Docker kya hota hai?*\n- *Kubernetes CrashLoopBackOff kaise fix karein?*\n- *502 Bad Gateway error kyun aata hai?*\n- *Portugal visa aur EU CV kaisa hona chahiye?*\n- *Terraform state lock error ka fix?*",
      code: "",
      tip: "Custom open-ended AI answers ke liye upar optional Gemini API Key (BYOK) bhi add kar sakte ho!"
    };
  }

  const tokens = q.split(/[\s,?.!:/()]+/).filter((t) => t.length > 1);
  let best = null;
  let bestScore = 0;

  for (const entry of window.DEVOPS_DATA.mentorKB) {
    let score = 0;
    for (const kw of entry.keywords) {
      const k = kw.toLowerCase();
      if (q.includes(k)) {
        score += k.includes(" ") ? 6 : 4;
      } else {
        for (const t of tokens) {
          if (k === t) score += 3;
          else if (t.length >= 3 && (k.includes(t) || t.includes(k))) score += 1.5;
        }
      }
    }
    if (entry.title.toLowerCase().includes(q)) score += 5;
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (best && bestScore >= 2) {
    return best;
  }

  return {
    title: "Quick Roman Urdu Guidance",
    answer: `Is sawal (*"${query}"*) ka exact match offline database mein nahi mila — lekin yeh topics main instantly explain kar sakta hoon:\n- **Linux / SSH / Permissions / Nginx 502**\n- **DNS / Cloudflare / DigitalPlat FreeDomain**\n- **Git / GitHub Actions CI/CD**\n- **Docker / Multi-stage builds / Compose**\n- **AWS / Cloud / FinOps / IAM**\n- **Terraform / Remote State / Locking**\n- **Kubernetes / CrashLoopBackOff / OOMKilled / Helm / ArgoCD**\n- **DevSecOps (Trivy, Gitleaks) / Prometheus / Grafana / SLI-SLO**\n- **Portugal CV, D3/Tech Visa & Interviews**\n\nAgar aapko **har custom sawal** ka live AI jawab chahiye, to Mentor panel mein apni free **Gemini API Key** (sirf aapke browser mein save hoti hai) enable kar dein!`,
    code: "Try asking: \"CrashLoopBackOff kaise fix karein?\" OR \"Terraform state lock error\"",
    tip: "Better keyword likhne se offline mentor 100% instant jawab dega — internet bhi zaroori nahi!"
  };
};
