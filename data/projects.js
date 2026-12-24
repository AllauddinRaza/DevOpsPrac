// 56 Daily DevOps Projects (Week 5 Day 29 -> Week 12 Day 84) + Portugal/EU Certification Roadmaps
window.DEVOPS_DATA = window.DEVOPS_DATA || {};

// Format: [week, day, title, difficulty, stack, goal, cmd, cvBullet]
const rawProjects = [
  // WEEK 5: Azure & Cloud Foundations (7 Daily Projects)
  [5,29,"Azure Resource Group & Budget Guardrail","Basic","Azure • FinOps","West Europe region mein RG aur $5 monthly budget alert setup karo.","az group create -n rg-devops-eu -l westeurope\naz account show","Configured EU-region Azure governance with strict budget alerts and cost tagging."],
  [5,30,"Ubuntu 24.04 VM with SSH Key (No Password)","Basic","Ubuntu • Azure","Secure SSH key-only Ubuntu VM deploy karo aur `apt update` + `ufw` harden karo.","az vm create -g rg-devops-eu -n vm-web-01 --image Ubuntu2404 --admin-username devops --generate-ssh-keys","Provisioned hardened Ubuntu 24.04 VM using Ed25519 SSH keys and UFW firewall rules."],
  [5,31,"Azure VNet, Public/Private Subnets & NSG","Basic","Azure • Networking","Web/App/DB isolation subnets aur least-privilege NSG rules (443 only) design karo.","az network vnet create -g rg-devops-eu -n vnet-prod --address-prefix 10.0.0.0/16","Architected segmented Azure VNet with private subnets and least-privilege NSG policies."],
  [5,32,"Azure Blob Storage Static Site + Private Backup","Basic","Azure • Storage","Public assets container vs encrypted private backup container setup karo.","az storage account create -g rg-devops-eu -n stdevopseu01 -l westeurope --sku Standard_LRS","Deployed encrypted Azure Storage accounts with public access controls and lifecycle rules."],
  [5,33,"Azure Key Vault Secrets Integration","Intermediate","Azure • Security","DB passwords aur API tokens Key Vault mein store karke app config se hardcoding hatao.","az keyvault create -g rg-devops-eu -n kv-devops-eu -l westeurope","Centralized production secrets in Azure Key Vault with RBAC access control."],
  [5,34,"Azure Container Registry (ACR) Private Push","Intermediate","Azure • Docker","Apni hardened Docker image private ACR mein build, tag aur push karo.","az acr create -g rg-devops-eu -n acrdevopseu01 --sku Basic\naz acr list","Hosted pinned, vulnerability-scanned container images in private Azure Container Registry."],
  [5,35,"Week 5 Capstone: Live Azure Nginx Reverse Proxy","Intermediate","Ubuntu • Nginx • Azure","Ubuntu VM pe Nginx reverse proxy + DigitalPlat domain + HTTPS live verify karo.","sudo apt update && sudo apt install -y nginx && sudo systemctl status nginx","Delivered live HTTPS reverse-proxy platform on Ubuntu/Azure with custom Cloudflare DNS."],

  // WEEK 6: Terraform & IaC Daily Projects
  [6,36,"Terraform Azure Provider & Remote Backend","Intermediate","Terraform • Azure","Azure Storage Account backend ke sath encrypted Terraform remote state setup karo.","terraform init && terraform fmt -check && terraform validate","Migrated Terraform state to encrypted Azure remote backend with locking."],
  [6,37,"Terraform Reusable VNet + Subnet Module","Intermediate","Terraform • Modules","`modules/vnet` bana kar dev aur prod envs ko DRY pattern mein provision karo.","terraform plan -var-file=dev.tfvars","Authored reusable Terraform modules reducing infra boilerplate across environments."],
  [6,38,"Terraform Ubuntu VM + Cloud-Init Auto-Setup","Intermediate","Terraform • Ubuntu","VM boot hote hi cloud-init se Nginx + Docker automatically install ho jaye!","terraform plan && terraform apply","Automated Ubuntu VM bootstrapping via Terraform and cloud-init."],
  [6,39,"Terraform ACR + Role Assignment (Least Privilege)","Intermediate","Terraform • IAM","CI runner ko sirf `AcrPush` role do — Owner/Contributor bilkul nahi!","terraform plan -target=azurerm_role_assignment.ci_acr","Enforced least-privilege Azure RBAC assignments using Terraform."],
  [6,40,"Terraform Key Vault + Random Secret Pattern","Intermediate","Terraform • Security","Secrets Git se bahar rakh kar Terraform se Key Vault mein manage karo.","terraform validate && terraform output","Automated secret provisioning into Azure Key Vault without plaintext Git commits."],
  [6,41,"Terraform Drift Detection Workflow","Pro","Terraform • CI/CD","Scheduled GitHub Action `terraform plan -detailed-exitcode` se manual drift pakro.","terraform plan -refresh=true","Implemented automated Terraform drift detection in CI/CD pipelines."],
  [6,42,"Week 6 Capstone: Full Azure Infra-as-Code Stack","Pro","Terraform • Azure","Ek hi `terraform apply` se RG + VNet + NSG + ACR + Storage + Key Vault live!","terraform fmt && terraform validate && terraform plan","Provisioned complete EU Azure landing zone end-to-end with modular Terraform."],

  // WEEK 7: Kubernetes & AKS Daily Projects
  [7,43,"Local k3s / kind Cluster + Namespace Layout","Intermediate","K8s • Ubuntu","`dev`, `staging`, `prod`, `monitoring` namespaces aur ResourceQuotas banao.","kubectl get pods && kubectl get svc","Bootstrapped multi-namespace Kubernetes environments with resource isolation."],
  [7,44,"Zero-Downtime Deployment with Probes","Intermediate","K8s • SRE","2+ replicas, RollingUpdate, `readinessProbe`, `livenessProbe`, requests/limits!","kubectl rollout status deploy/api","Configured zero-downtime Kubernetes rollouts with health probes and resource caps."],
  [7,45,"CrashLoopBackOff & OOMKilled Auto-Heal Lab","Pro","K8s • Debug","Broken manifest deploy karke `describe` + `logs` se root cause fix karo.","kubectl describe pod api-7d9f8 && kubectl logs api-7d9f8","Resolved CrashLoopBackOff and OOMKilled failures using structured K8s diagnostics."],
  [7,46,"Kubernetes ConfigMap & Secret Injection","Intermediate","K8s • Security","App config image se alag karke Secret/ConfigMap env vars mount karo.","kubectl apply -f k8s/api.yaml","Decoupled runtime configuration from images via Kubernetes ConfigMaps and Secrets."],
  [7,47,"Ingress Controller + Custom Domain Routing","Pro","K8s • DNS/TLS","`api.<domain>` aur `web.<domain>` ko ek Ingress controller se route karo.","kubectl get svc","Configured host-based Kubernetes Ingress routing with automated TLS."],
  [7,48,"Horizontal Pod Autoscaler (HPA) Load Test","Pro","K8s • Scaling","CPU 70% threshold pe replicas 2 -> 6 auto-scale test karo.","kubectl scale deploy/api --replicas=3","Enabled Horizontal Pod Autoscaling to handle variable EU traffic spikes."],
  [7,49,"Week 7 Capstone: Reusable Helm Chart Package","Pro","Helm • AKS/K8s","Ek Helm chart banao jo `values-dev.yaml` aur `values-prod.yaml` dono support kare!","helm list && az aks get-credentials -g rg-devops-eu -n aks-prod","Packaged microservices into parameterized Helm charts with one-command rollback."],

  // WEEK 8: GitHub Actions CI/CD & DevSecOps Daily Projects
  [8,50,"CI Quality Gate (Lint + Unit Test + Badge)","Intermediate","GitHub Actions","Har PR pe automated lint/test chalao aur README mein green CI badge lagao.","git checkout -b feat/ci-gate && git status","Built PR quality gates in GitHub Actions with automated test reporting."],
  [8,51,"Multi-Stage Docker Build + GHCR/ACR Auto-Push","Intermediate","GitHub Actions • Docker","Git SHA tag (`:sha-abc1234`) ke sath automatic image build & registry push!","docker build -t devops-web:v1 . && docker images","Automated multi-stage Docker builds tagged by Git SHA pushed to GHCR/ACR."],
  [8,52,"Trivy CVE Blocking Gate in CI/CD","Pro","DevSecOps • Trivy","CRITICAL vulnerability mile to pipeline automatically fail karke prod bachaye!","trivy image devops-web:v1","Integrated Trivy container vulnerability gates blocking critical CVEs before deploy."],
  [8,53,"Gitleaks Secret Scanning Pre-Merge Gate","Pro","DevSecOps • Git","Har PR pe leaked API keys aur passwords auto-detect karo.","gitleaks detect","Enforced automated secret-scanning gates with Gitleaks across CI pipelines."],
  [8,54,"Azure OIDC Passwordless Deploy (Zero Secrets!)","Pro","GitHub Actions • Azure","Long-lived client secrets ki jagah short-lived OIDC federated credentials lagao!","az account show","Eliminated static cloud credentials using GitHub Actions OIDC federation with Azure."],
  [8,55,"ArgoCD GitOps Continuous Sync & Drift Heal","Pro","ArgoCD • K8s","Git repo update -> ArgoCD automatically cluster sync kare aur manual edits revert kare!","argocd app list","Implemented pull-based GitOps delivery with ArgoCD automated drift reconciliation."],
  [8,56,"Week 8 Capstone: Full End-to-End Secure CI/CD","Enterprise","GHA • Azure • ArgoCD","PR -> Test -> Gitleaks -> Trivy -> Build -> Push -> ArgoCD Sync -> Live Domain!","argocd app list && kubectl rollout status deploy/api","Delivered end-to-end GitOps DevSecOps pipeline from commit to EU production."],

  // WEEK 9: Observability & SRE Daily Projects
  [9,57,"Prometheus Metrics Endpoint + Scrape Config","Intermediate","Prometheus • SRE","Apni app se `/metrics` expose karo aur Prometheus targets UP verify karo.","curl -I http://localhost:8080","Instrumented HTTP services with Prometheus RED metrics and scrape configs."],
  [9,58,"Grafana Golden Signals Dashboard","Pro","Grafana • PromQL","RPS, P95 latency, 5xx error rate, CPU/RAM ek clean executive dashboard pe!","curl -I https://devops.qzz.io","Built Grafana dashboards visualizing latency, traffic, errors, and saturation."],
  [9,59,"Centralized Logging with Loki & JSON Format","Pro","Loki • Logging","Plain text ki jagah structured JSON logs filter karo (zero PII/GDPR safe!).","cat logs/app.log | grep ERROR | wc -l","Standardized GDPR-safe structured JSON logging with centralized Loki queries."],
  [9,60,"Actionable Prometheus Alert Rules + Runbook","Pro","SRE • Alerting","High 5xx rate (>5% for 5m) alert rule likho aur har alert mein runbook link do.","cat logs/nginx-error.log | grep 502","Reduced alert fatigue with symptom-based SLO alerts linked to runbooks."],
  [9,61,"Uptime Kuma Status Page on FreeDomain","Intermediate","Monitoring • DNS","`status.<domain>` pe public uptime monitor + SSL expiry (<14d) alert lagao.","openssl s_client -connect devops.qzz.io:443","Launched public uptime and TLS expiry monitoring on custom Cloudflare domain."],
  [9,62,"SLI/SLO & Error Budget Policy Document","Pro","SRE • Governance","99.9% availability SLO (43.8 min/mo budget) aur freeze policy define karo.","cat logs/access.log | grep 502 | awk '{print $1}' | sort | uniq -c","Defined 99.9% SLOs and error-budget escalation policies for production APIs."],
  [9,63,"Week 9 Capstone: Simulated SEV-1 Chaos & Postmortem","Enterprise","SRE • Incident","Live `502` outage debug -> recover -> MTTR measure -> Blameless Postmortem likho!","systemctl status api && ss -tulpn && systemctl restart api","Led SEV-1 outage triage restoring service and authoring blameless postmortem."],

  // WEEK 10: Portfolio Flagship Projects (7 Daily Builds)
  [10,64,"Flagship Repo Architecture & Diagram","Pro","Architecture • Docs","Clean mono-repo layout (`apps/`, `k8s/`, `terraform/`, `.github/`, `docs/`) + Mermaid diagram.","tree","Designed production-grade DevOps monorepo with clear architecture documentation."],
  [10,65,"Flagship App + Non-Root Multi-Stage Container","Pro","Docker • Security","Tiny Alpine image (<90MB), non-root `USER`, `/health`, `/metrics`, `.dockerignore`.","docker build -t devops-web:v1 . && docker exec web id","Hardened containerized runtime achieving <90MB footprint and zero root privileges."],
  [10,66,"Flagship Azure IaC (Terraform + West Europe)","Enterprise","Terraform • Azure","Modular EU-region Azure landing zone with remote state & cost tags.","terraform init && terraform plan","Provisioned compliant West Europe Azure infrastructure using modular Terraform."],
  [10,67,"Flagship CI/CD Pipeline (GitHub Actions + OIDC)","Enterprise","GitHub Actions • Trivy","Automated tests, Trivy, Gitleaks, GHCR/ACR push, aur staging smoke test!","gitleaks detect && trivy image devops-web:v1","Automated zero-secret CI/CD release gates with full security & test coverage."],
  [10,68,"Flagship K8s/Helm + ArgoCD Deployment","Enterprise","K8s • Helm • ArgoCD","Multi-replica HA deployment with HPA, probes, NetworkPolicy & GitOps sync.","helm list && argocd app list","Operated HA Kubernetes workloads via Helm and ArgoCD GitOps automation."],
  [10,69,"Flagship Backup, DR & Runbook Automation","Pro","Bash • Cron • Linux","Automated `.tar.gz` backup script + restore verification + incident runbooks.","tar -czf backups/logs.tar.gz logs && crontab -l","Automated backup compression and documented disaster-recovery procedures."],
  [10,70,"Week 10 Capstone: Live Recruiter Showcase Site","Enterprise","Portfolio • DNS","Live domain, architecture diagram, metrics badges, aur 2-min demo walkthrough ready!","dig ns devops.qzz.io && curl -I https://devops.qzz.io","Published live DevOps engineering portfolio featuring reproducible cloud demos."],

  // WEEK 11: Real Interview & Certification Prep Projects
  [11,71,"Disk Full & Log Rotation Emergency Project","Pro","Ubuntu • SRE","92% full disk triage, `du -sh`, safe cleanup, aur `logrotate` policy!","df -h && du -sh && rm logs/old-debug.log && df -h","Resolved critical disk-exhaustion incident and implemented automated log retention."],
  [11,72,"Nginx Rate-Limit & DDoS Protection Config","Pro","Nginx • Security","Access log se abusive IP pakro aur Nginx rate limiting rule design karo.","cat logs/access.log | grep 502 | awk '{print $1}' | sort | uniq -c | sort -rn","Mitigated abusive traffic spikes using log analytics and Nginx rate limiting."],
  [11,73,"AZ-900 Full Mock Exam & Weak-Topic Review","Intermediate","Azure • Cert","Azure Fundamentals (Cloud concepts, Compute, Pricing, Security) mock review!","az account show","Completed Azure Fundamentals (AZ-900) syllabus readiness assessment."],
  [11,74,"Terraform Associate Mock Practical Build","Pro","Terraform • Cert","State commands, modules, dynamic blocks, workspaces, aur import practice!","terraform validate && terraform plan && terraform output","Validated Terraform Associate exam readiness through hands-on IaC drills."],
  [11,75,"AZ-104 Azure Admin Troubleshooting Lab","Pro","Azure • Cert","RBAC, NSG blocking traffic, VM boot diagnostics, VNet peering lab review!","az group list && az vm list","Practiced enterprise Azure Administrator (AZ-104) networking and RBAC scenarios."],
  [11,76,"CKA-Style Timed Speed Run (Kubernetes CLI)","Enterprise","K8s • Cert","10 Kubernetes commands bina docs dekhe fast execute karne ki speed drill!","kubectl get pods && kubectl describe pod api-7d9f8 && kubectl rollout status deploy/api","Executed timed CKA-style Kubernetes troubleshooting and rollout operations."],
  [11,77,"System Design Case Study: 100k EU Users","Enterprise","System Design","Multi-AZ, CDN/WAF, HPA, Managed DB replica, Redis cache, Observability diagram.","echo \"System Design Portfolio Complete\"","Authored scalable EU web-platform architecture design covering HA and FinOps."],

  // WEEK 12: Portugal & International Job Launch Projects
  [12,78,"ATS-Ready EU/Portugal DevOps CV v1.0","Basic","Career • CV","Metrics-based 1–2 page English PDF + live GitHub & FreeDomain links.","echo \"CV Project Complete\"","Packaged quantified DevOps achievements into clean EU ATS-friendly resume."],
  [12,79,"LinkedIn Recruiter Magnet Overhaul","Basic","Career • LinkedIn","EU/Portugal headline keywords, Featured live demos, aur project carousel post.","echo \"LinkedIn Optimized\"","Optimized LinkedIn profile for Lisbon/Porto and remote EU recruiter discovery."],
  [12,80,"GitHub Profile README + Pinned Flagship Repos","Intermediate","GitHub • Branding","Professional README badges, architecture SVGs, aur pinned Top 3 DevOps repos.","git log --oneline","Curated high-signal GitHub engineering profile showcasing production DevOps repos."],
  [12,81,"30 Target Portugal/EU Companies Sheet","Basic","Career • Portugal","Lisbon, Porto, Braga & remote EU companies tracker mein save karo (visa status checked).","echo \"30 Companies Shortlisted\"","Researched and tracked 30 visa-friendly Portugal and remote EU DevOps employers."],
  [12,82,"Tailored Application Batch #1 (10 Jobs)","Intermediate","Career • Outreach","JD keyword match + polite 4-line recruiter outreach with live demo link.","echo \"Batch 1 Sent\"","Submitted tailored DevOps applications aligned to EU cloud/platform job specs."],
  [12,83,"Portugal Live Technical Interview Boss Simulation","Enterprise","Interview • All","Terminal ke `eu-interview-boss` mission ko bina hint 100% pass karo!","cat logs/access.log | grep 502 | awk '{print $1}' | sort | uniq -c && systemctl restart api && kubectl apply -f k8s/api.yaml","Passed end-to-end live technical simulation covering Linux, K8s, IaC, and security."],
  [12,84,"90-Day Post-Launch Career Operating System","Enterprise","Career • Launch","Weekly routine locked: 1 cert mock + 1 infra polish + 20 tailored EU apps + 2 LinkedIn posts.","echo \"READY FOR PORTUGAL & EU DEVOPS!\"","Completed 12-week, 56-project DevOps mastery plan targeting Portugal/EU roles."]
];

window.DEVOPS_DATA.projects = rawProjects.map((p) => ({
  week: p[0],
  day: p[1],
  title: p[2],
  difficulty: p[3],
  stack: p[4],
  goal: p[5],
  cmd: p[6],
  cvBullet: p[7],
  xp: p[3] === "Enterprise" ? 160 : p[3] === "Pro" ? 120 : p[3] === "Intermediate" ? 90 : 70
}));

window.DEVOPS_DATA.certifications = [
  {
    id: "az-900",
    code: "AZ-900",
    provider: "Microsoft Azure",
    name: "Azure Fundamentals",
    priority: "#1 Fast Win (Week 5–6)",
    level: "Entry",
    euDemand: "High (Portugal banks, consultancies, enterprise teams)",
    url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/",
    topics: [
      { id: "az9-1", text: "Cloud concepts: IaaS, PaaS, SaaS & Shared Responsibility model" },
      { id: "az9-2", text: "Azure Regions, Availability Zones, Resource Groups & Subscriptions" },
      { id: "az9-3", text: "Core services: VMs, AKS, ACR, Storage, VNet, NSG, Load Balancer" },
      { id: "az9-4", text: "Microsoft Entra ID (IAM), RBAC, Key Vault, Defender for Cloud" },
      { id: "az9-5", text: "Pricing calculator, Budgets, Cost Alerts, SLAs & Governance" }
    ]
  },
  {
    id: "tf-assoc",
    code: "TF-003",
    provider: "HashiCorp",
    name: "Terraform Associate",
    priority: "#2 High-ROI IaC Cert (Week 6–8)",
    level: "Associate",
    euDemand: "Very High (used across almost all PT/EU DevOps roles)",
    url: "https://developer.hashicorp.com/certifications/infrastructure-automation",
    topics: [
      { id: "tf-1", text: "IaC concepts, Terraform workflow (init/fmt/validate/plan/apply/destroy)" },
      { id: "tf-2", text: "Providers, version pinning, variables, locals, outputs & data sources" },
      { id: "tf-3", text: "Remote state backends, encryption, state locking & drift detection" },
      { id: "tf-4", text: "Reusable modules, registry sources & version constraints" },
      { id: "tf-5", text: "State CLI (state list/mv/rm), import, taint/replace & secrets safety" }
    ]
  },
  {
    id: "az-104",
    code: "AZ-104",
    provider: "Microsoft Azure",
    name: "Azure Administrator Associate",
    priority: "#3 Enterprise Portugal Badge (Week 9–11)",
    level: "Associate",
    euDemand: "Very High (major differentiator in Lisbon & Porto!)",
    url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/",
    topics: [
      { id: "az104-1", text: "Manage Entra ID users, groups, RBAC roles & Policy" },
      { id: "az104-2", text: "Storage accounts, replication (LRS/ZRS/GRS), SAS & lifecycle" },
      { id: "az104-3", text: "Compute: Linux VMs, scale sets, App Service, ACR & AKS basics" },
      { id: "az104-4", text: "Networking: VNets, peering, NSGs, Azure DNS, Load Balancer, App Gateway" },
      { id: "az104-5", text: "Monitoring: Azure Monitor, Log Analytics, Alerts & VM Backup" }
    ]
  },
  {
    id: "cka",
    code: "CKA",
    provider: "CNCF / Linux Foundation",
    name: "Certified Kubernetes Administrator",
    priority: "#4 Gold-Standard Hands-On Cert (Week 11+)",
    level: "Pro (Hands-On Exam)",
    euDemand: "Top Tier worldwide & EU/Portugal Platform/SRE roles",
    url: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/",
    topics: [
      { id: "cka-1", text: "Cluster architecture, kubeadm, RBAC, etcd backup & restore" },
      { id: "cka-2", text: "Workloads: Deployments, DaemonSets, Jobs, Probes, ConfigMaps/Secrets" },
      { id: "cka-3", text: "Services, CoreDNS, Ingress & NetworkPolicies" },
      { id: "cka-4", text: "Storage: PV, PVC, StorageClass & dynamic provisioning" },
      { id: "cka-5", text: "Troubleshooting CrashLoopBackOff, Pending, Node NotReady & logs" }
    ]
  },
  {
    id: "az-400",
    code: "AZ-400",
    provider: "Microsoft Azure",
    name: "DevOps Engineer Expert",
    priority: "Bonus Expert Target (Post AZ-104)",
    level: "Expert",
    euDemand: "Senior/Lead Azure DevOps roles in Europe",
    url: "https://learn.microsoft.com/en-us/credentials/certifications/devops-engineer/",
    topics: [
      { id: "az4-1", text: "Git branching strategies, PR policies & monorepo workflows" },
      { id: "az4-2", text: "CI/CD pipelines (GitHub Actions / Azure DevOps YAML) & artifacts" },
      { id: "az4-3", text: "Deployment strategies: Blue/Green, Canary, Feature Flags & Rollback" },
      { id: "az4-4", text: "Security & Compliance: OIDC, Trivy, CodeQL, secret scanning, SBOM" },
      { id: "az4-5", text: "Continuous feedback: SRE SLIs/SLOs, dashboards & blameless postmortems" }
    ]
  }
];

window.DEVOPS_DATA.week1JobChecklist = [
  { id: "w1j1", text: "GitHub profile clean username, photo, bio: 'Aspiring DevOps / Cloud Engineer | Ubuntu • Azure • GitHub Actions • K8s'." },
  { id: "w1j2", text: "Apna DigitalPlat FreeDomain (`.qzz.io` / `.dpdns.org`) live Cloudflare SSL ke sath deploy karo." },
  { id: "w1j3", text: "LinkedIn headline & Open-to-Work (Lisbon, Porto, Braga, Remote EU) Week 1 mein hi ON karo!" },
  { id: "w1j4", text: "Week 1 se **Build-in-Public** start: har hafta 2 short English LinkedIn posts (commands/diagrams/progress)." },
  { id: "w1j5", text: "Real Linux practice ke liye free **GitHub Codespaces** ya Windows `wsl --install -d Ubuntu` ready rakho." },
  { id: "w1j6", text: "Portugal/EU JDs (10 real job postings) Week 1 mein padh kar top recurring keywords note karo." }
];
