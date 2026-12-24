// Quizzes & Real Production Troubleshooting Drills (with Roman Urdu Explanations)
window.DEVOPS_DATA = window.DEVOPS_DATA || {};

window.DEVOPS_DATA.quizzes = [
  {
    id: "q1", topic: "Linux", difficulty: "Beginner",
    question: "Ek production script ko executable banana hai lekin sirf owner write kar sake aur sab read/execute kar sakein. Best chmod command konsi hai?",
    options: ["chmod 777 deploy.sh", "chmod 755 deploy.sh", "chmod 644 deploy.sh", "chmod 000 deploy.sh"],
    answer: 1,
    explanation: "`chmod 755` ka matlab: Owner (7 = rwx), Group (5 = r-x), Others (5 = r-x). `777` kabhi production mein use mat karo — yeh security risk hai aur EU interviews mein red flag hai!"
  },
  {
    id: "q2", topic: "Networking / DNS", difficulty: "Beginner",
    question: "Cloudflare pe aapne `devops.qzz.io` add kar diya. DigitalPlat FreeDomain panel mein konsa record update karna parta hai taake Cloudflare DNS manage kare?",
    options: ["A Record", "TXT Record", "Nameservers (NS)", "MX Record"],
    answer: 2,
    explanation: "DNS control delegate karne ke liye **Nameservers (NS)** update kiye jaate hain (e.g., `ns1.cloudflare.com`, `ns2.cloudflare.com`). Propagation ke baad A/CNAME/TXT sab Cloudflare mein add hote hain."
  },
  {
    id: "q3", topic: "HTTP / Nginx", difficulty: "Intermediate",
    question: "Users ko browser pe `502 Bad Gateway` mil raha hai. Nginx chal raha hai. Sabse pehla best check kya hoga?",
    options: ["Server reboot kar do", "Backend upstream app status & Nginx error log check karo", "Domain delete karke dubara banao", "DNS TTL 1 day kar do"],
    answer: 1,
    explanation: "`502 Bad Gateway` ka matlab Nginx alive hai, lekin peeche wala **upstream app** (port 3000/8080) down, crashed, ya wrong port pe listening hai. `nginx -t`, `systemctl status`, aur `/var/log/nginx/error.log` check karo."
  },
  {
    id: "q4", topic: "Git", difficulty: "Beginner",
    question: "Aapne galat commit `main` branch pe push kar diya jo team already pull kar chuki hai. Safe fix kya hai?",
    options: ["git reset --hard aur git push --force", "git revert <commit-hash>", "rm -rf .git", "Naya repo bana lo"],
    answer: 1,
    explanation: "Shared branch (`main`) par kabhi force-push nahi karte. `git revert` ek naya inverse commit banata hai jo history preserve karke change safely undo kar deta hai."
  },
  {
    id: "q5", topic: "Docker", difficulty: "Intermediate",
    question: "Docker image ka size 1.2GB se 85MB karne ke liye sabse effective technique konsi hai?",
    options: ["Container ko zyada RAM do", "Multi-stage build + minimal base image (alpine/distroless)", "Har command alag RUN mein likho", "COPY . . line sabse upar rakho"],
    answer: 1,
    explanation: "**Multi-stage builds** build tools (gcc, npm devDeps, compilers) ko final runtime image se nikal dete hain. `alpine` ya `distroless` base image size aur attack surface dono kam karti hain."
  },
  {
    id: "q6", topic: "Docker", difficulty: "Intermediate",
    question: "Dockerfile mein `COPY package*.json ./` aur `RUN npm ci` ko `COPY . .` se PEHLE kyun rakhte hain?",
    options: ["Syntax error se bachne ke liye", "Docker Layer Caching fast karne ke liye", "Port open karne ke liye", "SSL enable karne ke liye"],
    answer: 1,
    explanation: "Docker har instruction ko layer cache karta hai. Jab sirf source code change ho (aur `package.json` same ho), to `npm ci` dobara run nahi hota — CI/CD build minutes bach jaate hain!"
  },
  {
    id: "q7", topic: "CI/CD", difficulty: "Intermediate",
    question: "GitHub Actions workflow mein secrets (API keys, Docker passwords) kaise store karne chahiye?",
    options: ["YAML file mein seedha paste karo", "GitHub Secrets (`${{ secrets.KEY }}`) + least-privilege tokens", "README.md mein likho", "Public Gist pe rakho"],
    answer: 1,
    explanation: "Hardcoded secrets Git history mein forever reh jaate hain! Hamesha encrypted **GitHub Secrets** ya OIDC (short-lived tokens) use karo. Code mein secret leak check ke liye `gitleaks` lagao."
  },
  {
    id: "q8", topic: "Cloud / Security", difficulty: "Intermediate",
    question: "AWS/GCP/Azure mein `Least Privilege` ka kya matlab hai?",
    options: ["Sab developers ko Admin de do", "Har user/service ko sirf utni hi permission do jitni uske kaam ke liye zaroori ho", "Root account se daily deploy karo", "Billing alerts band rakho"],
    answer: 1,
    explanation: "Agar ek CI token ya pod compromise bhi ho jaye, to **least privilege** blast radius ko minimal rakhta hai. Portugal/EU GDPR-focused companies mein yeh must-know concept hai."
  },
  {
    id: "q9", topic: "Terraform", difficulty: "Intermediate",
    question: "Team mein 3 DevOps engineers ek sath Terraform chala rahe hain. State corruption se bachne ke liye kya zaroori hai?",
    options: ["Local `terraform.tfstate` Git pe push karo", "Remote backend + State Locking (e.g. S3 + DynamoDB / native lockfile)", "Sab engineers alag AWS account use karein", "`terraform apply -auto-approve` har minute chalao"],
    answer: 1,
    explanation: "Kabhi bhi state file Git pe commit mat karo (usmein secrets ho sakte hain!). **Remote Backend + State Locking** ensure karta hai ke ek waqt mein sirf ek hi `apply` state modify kare."
  },
  {
    id: "q10", topic: "Terraform", difficulty: "Intermediate",
    question: "Agar `terraform plan` dikhaye `1 to destroy, 1 to add` jab aapne sirf chhota attribute badla ho, to kya karoge?",
    options: ["Blindly apply kar do", "Ruk jao! Check karo kaunsa resource recreate hoga — data loss ho sakta hai", "`terraform destroy` chala do", "State file delete kar do"],
    answer: 1,
    explanation: "Database/storage jaisa resource recreate hua to **production data wipe** ho sakta hai! Hamesha plan output review karo, aur critical resources pe `lifecycle { prevent_destroy = true }` lagao."
  },
  {
    id: "q11", topic: "Kubernetes", difficulty: "Advanced",
    question: "Pod `CrashLoopBackOff` mein hai. Sabse pehli 2 commands konsi chalaoge?",
    options: ["`kubectl delete namespace prod`", "`kubectl describe pod <name>` aur `kubectl logs <name> --previous`", "`helm uninstall all`", "Nodes reboot kar do"],
    answer: 1,
    explanation: "`describe pod` exit code (e.g. OOMKilled `137`) aur events batata hai, aur `logs --previous` pichle crash ke exact error stack trace dikhata hai!"
  },
  {
    id: "q12", topic: "Kubernetes", difficulty: "Advanced",
    question: "Container `Exit Code 137` (`OOMKilled`) ka matlab kya hota hai?",
    options: ["Port already in use", "Container ne memory limit cross kar li, Linux kernel ne kill kar diya", "Image pull nahi hui", "DNS resolve nahi hua"],
    answer: 1,
    explanation: "`137 = 128 + 9 (SIGKILL)`. Memory leak check karo ya realistic `resources.requests` / `limits` set karo. Ye senior DevOps interviews ka classic sawal hai!"
  },
  {
    id: "q13", topic: "Kubernetes", difficulty: "Advanced",
    question: "`readinessProbe` aur `livenessProbe` mein main farq kya hai?",
    options: ["Dono exact same hain", "Readiness traffic control karta hai; Liveness crashed container ko restart karta hai", "Liveness sirf networking test karta hai", "Readiness pod delete karta hai"],
    answer: 1,
    explanation: "Agar app abhi DB warm-up kar rahi ho, `readinessProbe` fail hota hai aur Service usay traffic nahi bhejti (lekin kill nahi karti). `livenessProbe` fail hone par kubelet container **restart** karta hai."
  },
  {
    id: "q14", topic: "GitOps / ArgoCD", difficulty: "Advanced",
    question: "GitOps (ArgoCD) mein **Single Source of Truth** kya hota hai?",
    options: ["Developer ka laptop", "Git repository", "Manual `kubectl edit`", "Slack messages"],
    answer: 1,
    explanation: "Cluster ki desired state Git mein hoti hai. Agar koi manually `kubectl edit` kar de, ArgoCD **drift detect** karta hai aur (auto-heal enabled ho to) wapas Git state pe revert kar deta hai."
  },
  {
    id: "q15", topic: "Observability", difficulty: "Advanced",
    question: "SRE mein `SLI`, `SLO`, aur `Error Budget` ka short relation kya hai?",
    options: ["Teeno billing terms hain", "SLI = actual metric, SLO = target (e.g. 99.9%), Error Budget = 100% - SLO allowed downtime", "SLO = server CPU count", "Error Budget = cloud discount"],
    answer: 1,
    explanation: "99.9% SLO ka matlab mahine mein ~43 minutes allowed downtime (Error Budget). Agar error budget khatam ho jaye, to features rook kar reliability pe focus karte hain."
  },
  {
    id: "q16", topic: "Portugal / EU Career", difficulty: "Career",
    question: "Portugal/EU recruiters ke liye DevOps CV ka sabse strong style konsa hai?",
    options: ["5 page ki theory definitions", "1–2 page clean English CV with quantified impact + live GitHub/domain links", "Sirf course certificates ki list", "Bina project links ke skills cloud"],
    answer: 1,
    explanation: "EU/Portugal hiring managers results dekhte hain: e.g., *'Reduced deployment time from 28m to 4m using GitHub Actions + ArgoCD'* aur live link `yourdomain.qzz.io`!"
  }
];

window.DEVOPS_DATA.incidents = [
  {
    id: "inc-1",
    severity: "SEV-1",
    title: "Production API returning 502 Bad Gateway after deploy",
    context: "Subah 10:15 Lisbon time pe nayi release deploy hui. Users ko Cloudflare aur Nginx se `502` aa raha hai.",
    steps: [
      { prompt: "Step 1 — Sabse pehle kya verify karoge?", choices: ["Recent deploy logs + pod/service status", "DNS registrar switch karo", "Database delete karo"], correct: 0, note: "Latest change hi 80% incidents ki root cause hoti hai. `kubectl get pods` / `systemctl status` / logs check karo." },
      { prompt: "Step 2 — Pod `Running` hai lekin port mismatch mila (`8000` vs Service `8080`). Immediate safe action?", choices: ["Service/container port match karke Git PR merge + ArgoCD sync ya rollback", "Users ko email karo kal aana", "CPU limit 10x kar do"], correct: 0, note: "Pehle fast rollback karke service restore karo (MTTR kam karo!), phir proper fix PR + smoke test lagao." },
      { prompt: "Step 3 — Incident solve hone ke baad kya karte hain (EU/SRE best practice)?", choices: ["Blame game", "Blameless Postmortem + CI smoke test add karo taake dubara na ho", "Logs delete kar do"], correct: 1, note: "Blameless postmortem + automated regression check hi junior aur senior SRE mein farq banata hai!" }
    ]
  },
  {
    id: "inc-2",
    severity: "SEV-2",
    title: "Terraform Apply Failed: State Lock Acquisition Error",
    context: "CI pipeline crash hui aur ab har developer ko `Error acquiring the state lock` mil raha hai.",
    steps: [
      { prompt: "Step 1 — Kya seedha `force-unlock` chala doge?", choices: ["Nahi! Pehle confirm karo koi dusra teammate ya CI job abhi apply to nahi kar raha", "Haan, bina dekhe unlock kar do"], correct: 0, note: "Agar koi live `apply` chal raha ho aur aap force-unlock kar dein, to state corrupt ho sakti hai!" },
      { prompt: "Step 2 — Confirm ho gaya koi active job nahi chal raha (stale lock). Next command?", choices: ["`terraform force-unlock <LOCK_ID>`", "`rm -rf terraform/`"], correct: 0, note: "Lock ID error message mein milti hai. Safely unlock karke `terraform plan` chala kar verify karo." }
    ]
  },
  {
    id: "inc-3",
    severity: "SEV-1",
    title: "SSL Certificate Expired on Custom Domain",
    context: "Browser warning aa rahi hai: `NET::ERR_CERT_DATE_INVALID` on `api.devops.qzz.io`.",
    steps: [
      { prompt: "Step 1 — Expiration date inspect karne ki command?", choices: ["`curl -vI https://api.devops.qzz.io` ya `openssl s_client -connect ...`", "`git status`"], correct: 0, note: "TLS handshake aur `expire date` turant inspect karo." },
      { prompt: "Step 2 — Long-term permanent fix kya hai?", choices: ["Calendar pe manual 90-day reminder", "Auto-renewal via Cloudflare Proxy SSL ya cert-manager (Let's Encrypt) + expiry alert (<14 days)", "HTTP pe switch kar do"], correct: 1, note: "Manual cert renewal hamesha fail hoti hai. Automation + Prometheus/Uptime alert zaroori hai!" }
    ]
  }
];

window.DEVOPS_DATA.mockInterviews = [
  {
    id: "mi-1", topic: "Troubleshooting", timeSec: 90,
    question: "Users report 502 Bad Gateway on our API after a release. Walk me through your first 5 minutes.",
    englishAnswer: "First I verify scope and blast radius via uptime/logs. Since it followed a release, I check recent deploy status, pod/service health (`systemctl status` or `kubectl get pods`), listening ports (`ss -tulpn`), and Nginx/Ingress error logs. If service is down, I prioritize restoring availability via rollback to lower MTTR, then investigate root cause and add a CI smoke test plus a blameless postmortem.",
    romanTip: "Formula: Check latest deploy -> Check service/port/logs -> Pehle rollback karke service restore (MTTR kam!) -> Baad mein permanent fix + postmortem."
  },
  {
    id: "mi-2", topic: "Kubernetes", timeSec: 90,
    question: "A production pod is stuck in CrashLoopBackOff. How do you diagnose it?",
    englishAnswer: "I run `kubectl describe pod <name>` to inspect events and exit codes—for instance exit code 137 points to OOMKilled. Next I check `kubectl logs <name> --previous` to read the crash stack trace, verify ConfigMaps/Secrets, DB connectivity, and readiness/liveness probe timing. Once fixed in Git, I roll out cleanly and monitor `kubectl rollout status`.",
    romanTip: "`describe pod` (events + exit code 137 OOM?) + `logs --previous` (exact crash error) -> fix in Git -> verify rollout!"
  },
  {
    id: "mi-3", topic: "Docker", timeSec: 90,
    question: "How do you make a Docker image smaller and more secure for production?",
    englishAnswer: "I use multi-stage builds so compilers and dev dependencies stay out of the final image, choose minimal pinned base images like Alpine or distroless instead of `:latest`, optimize layer caching by copying lockfiles before source code, add `.dockerignore`, run as a non-root `USER`, include a `HEALTHCHECK`, and scan images with Trivy in CI.",
    romanTip: "6 keywords: Multi-stage, pinned alpine/distroless, layer caching, `.dockerignore`, non-root `USER`, Trivy scan."
  },
  {
    id: "mi-4", topic: "Terraform / IaC", timeSec: 90,
    question: "How do you safely manage Terraform state in a team and handle a state lock error?",
    englishAnswer: "I never commit state to Git. I store it in an encrypted remote backend (Azure Storage or S3) with state locking and RBAC. On a lock error, I first verify that no teammate or CI pipeline is actively running `apply` to avoid corruption. Only once confirmed stale do I run `terraform force-unlock <ID>` and follow up with `terraform plan`.",
    romanTip: "Kabhi blind `force-unlock` nahi! Pehle confirm karo koi active CI job nahi chal raha."
  },
  {
    id: "mi-5", topic: "CI/CD & Security", timeSec: 90,
    question: "How do you design a secure GitHub Actions pipeline deploying to Azure or Kubernetes?",
    englishAnswer: "I enforce branch protection and least-privilege `permissions: contents: read`. On every PR, CI runs linting, unit tests, Gitleaks for secrets, and Trivy for container/IaC vulnerabilities. Images are tagged with immutable Git SHAs. Instead of long-lived cloud secrets, I use OIDC federated credentials to authenticate to Azure and push changes via GitOps (ArgoCD).",
    romanTip: "EU buzzwords: Least-privilege permissions, Gitleaks, Trivy, Git SHA tags, OIDC passwordless auth, ArgoCD GitOps."
  },
  {
    id: "mi-6", topic: "Observability / SRE", timeSec: 90,
    question: "Explain SLI, SLO, and Error Budget with a practical example.",
    englishAnswer: "An SLI is the actual measured metric, like the percentage of HTTP requests returning non-5xx responses. An SLO is the target reliability, such as 99.9% monthly availability. The Error Budget is the allowed unreliability—about 43.8 minutes per month for 99.9%. When the budget burns too fast, we pause risky features and focus on reliability work.",
    romanTip: "SLI = asli metric, SLO = target (99.9%), Error Budget = ~43.8 min/mo allowed downtime."
  },
  {
    id: "mi-7", topic: "Azure / Cloud", timeSec: 90,
    question: "What security and cost guardrails do you set up on day one in a new Azure/AWS account?",
    englishAnswer: "Day one I enable MFA on admin accounts, configure least-privilege RBAC/IAM roles instead of shared owner keys, set up billing budget alerts, enforce tagging (`Environment`, `Owner`, `ManagedBy`), isolate workloads in private subnets with restrictive NSGs/Security Groups, enable storage encryption with public access blocked, and choose an EU region like West Europe for GDPR and latency.",
    romanTip: "MFA, RBAC least privilege, Budget alert, Tags, Private subnet + NSG, West Europe (Portugal GDPR + low latency)."
  },
  {
    id: "mi-8", topic: "Behavioral (EU Style)", timeSec: 120,
    question: "Tell me about a time something broke or you didn't know an answer. How did you handle it?",
    englishAnswer: "I stay calm and transparent. Using STAR: when a deployment failed due to a missing env variable (Situation), my goal was restoring service fast (Task). I inspected logs, rolled back to the previous healthy tag, fixed the config via PR, and added a startup validation check (Action). We recovered in under 5 minutes and prevented repeats (Result). If I don't know a tool yet, I explain how I'd verify it from docs and logs.",
    romanTip: "STAR formula + honesty! EU interviewers honesty aur calm debugging ko ratta answers se 10x zyada value dete hain."
  },
  {
    id: "mi-9", topic: "System Design", timeSec: 120,
    question: "How would you design a highly available web app for 100k European users on a reasonable budget?",
    englishAnswer: "I'd place Cloudflare CDN/WAF at the edge for caching, TLS, and DDoS protection, routing into a Kubernetes Ingress or managed load balancer across multiple zones. The stateless API runs with at least 2–3 replicas and HPA autoscaling. Data lives in a managed PostgreSQL instance with automated backups and a read replica, plus Redis for hot reads. Prometheus, Grafana, and Loki provide full observability and SLO alerts.",
    romanTip: "Edge (Cloudflare) -> LB/Ingress -> Stateless HA App (HPA) -> Managed DB + Redis -> Monitoring (Prom/Grafana/Loki)."
  }
];
