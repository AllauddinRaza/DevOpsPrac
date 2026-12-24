// Portugal & International Career Hub + FreeDomain Setup Wizard
window.DEVOPS_DATA = window.DEVOPS_DATA || {};

window.DEVOPS_DATA.portugalGuide = {
  hubs: [
    { city: "Lisbon", role: "Largest tech hub, startups, fintech, remote EU companies, highest English-speaking DevOps demand." },
    { city: "Porto", role: "Fast-growing engineering centers, strong Kubernetes/Cloud/SRE teams, slightly lower rent than Lisbon." },
    { city: "Braga & Coimbra", role: "Growing R&D hubs, universities, hybrid/remote engineering roles across Portugal." }
  ],
  visaChecklist: [
    "Verify current rules on official Portuguese government / AIMA / consular portals (visa fees & rules change!).",
    "Target employers open to visa sponsorship or **Tech Visa** / **D3 Highly Qualified Activity** pathways.",
    "Have a clean English portfolio (`<name>.qzz.io`), GitHub with 3+ real infra repos, and degree/experience documents ready.",
    "Check apostille / attestation requirements for your university degree and criminal record certificate before booking visa slots.",
    "Highlight EU timezone overlap (WET/WEST = UTC+0/+1) and clear written/spoken English communication."
  ],
  cvChecklist: [
    { id: "cv1", text: "1–2 page clean, ATS-friendly PDF (no heavy graphics or skill progress bars)." },
    { id: "cv2", text: "Top header: Name, Target Title (Junior/Mid DevOps / Cloud Engineer), Email, LinkedIn, GitHub, Live Domain." },
    { id: "cv3", text: "Every bullet follows **Action + Tool + Measurable Result** (e.g., cut build time by 60%)." },
    { id: "cv4", text: "Core EU stack keywords match job description: Linux, Docker, Kubernetes, Terraform, CI/CD, AWS/Azure/GCP, Prometheus." },
    { id: "cv5", text: "3 flagship projects with architecture diagram, README, and live demo URL." },
    { id: "cv6", text: "Zero typos — EU recruiters notice clean documentation & communication immediately." }
  ],
  bulletExamples: [
    {
      weak: "Worked with Docker and GitHub Actions for deploying websites.",
      strong: "Built an automated CI/CD pipeline with GitHub Actions, multi-stage Docker builds, and Trivy scanning, cutting deploy time from 25m to 4m and image size by 78%."
    },
    {
      weak: "Used Kubernetes and monitoring tools.",
      strong: "Deployed a resilient 3-replica API on Kubernetes (Helm + ArgoCD GitOps) with readiness/liveness probes, Prometheus alerts, and Grafana SLO dashboards."
    },
    {
      weak: "Created cloud servers with Terraform.",
      strong: "Provisioned modular AWS/EU-region infrastructure using Terraform with remote encrypted state, locking, and least-privilege IAM policies."
    }
  ],
  interviewPhrases: [
    {
      en: "Before changing production, I verify the diff with `terraform plan` and keep a tested rollback path ready.",
      ru: "Production change karne se pehle main `terraform plan` se diff check karta hoon aur rollback plan ready rakhta hoon."
    },
    {
      en: "I prioritize restoring service first to minimize MTTR, then run a blameless postmortem to add preventive checks.",
      ru: "Main pehle service wapas chalane ko priority deta hoon (MTTR kam karne ke liye), phir blameless postmortem aur CI guardrails lagata hoon."
    },
    {
      en: "Everything I deploy is reproducible from Git — no manual SSH drift on production servers.",
      ru: "Jo bhi main deploy karta hoon wo Git se reproducible hota hai — production pe manual SSH changes nahi."
    },
    {
      en: "You can inspect the live CI/CD workflow, Dockerfile, and runbooks on my public portfolio domain.",
      ru: "Aap mera live CI/CD workflow, Dockerfile aur runbooks mere public portfolio domain pe dekh sakte hain."
    }
  ],
  domainWizard: [
    {
      step: 1,
      title: "Register Free Domain on DigitalPlat",
      details: "Go to `domain.digitalplat.org` (GitHub repo: `DigitalPlatDev/FreeDomain`). Sign in with GitHub and check available `.qzz.io` or `.dpdns.org` name (avoid `.xx.kg` / `.us.kg` for EU CVs). Note: Some tiers require GitHub KYC & annual renewal.",
      command: "Recommended: <yourname>.qzz.io  OR  <yourname>-devops.dpdns.org"
    },
    {
      step: 2,
      title: "Create Free Cloudflare Account & Add Domain",
      details: "Cloudflare Dashboard -> Add a Site -> apna registered domain (e.g. `alihassan.qzz.io`) enter karo -> Free Plan select karo. Cloudflare aapko 2 Nameservers dega.",
      command: "Example NS: ns1.cloudflare.com  |  ns2.cloudflare.com"
    },
    {
      step: 3,
      title: "Update Nameservers (NS) in DigitalPlat Panel",
      details: "DigitalPlat dashboard mein ja kar apni domain settings open karo aur Cloudflare ke dono Nameservers paste karke save karo. 5–30 minutes wait karo jab tak Cloudflare 'Active' dikhaye.",
      command: "Verify: dig ns yourdomain.qzz.io"
    },
    {
      step: 4,
      title: "Deploy This Website for $0 (GitHub Pages / Cloudflare Pages)",
      details: "Is folder (`d:\\devops full course task`) ko GitHub repo pe upload/push karo. Cloudflare Pages -> Connect Git -> build command blank, output directory `/` -> Deploy! Custom domain mein `yourdomain.qzz.io` link karo. Free SSL automatically activate ho jayega!",
      command: "Local test anytime: python -m http.server 8000"
    },
    {
      step: 5,
      title: "Add Subdomains for Daily DevOps Labs",
      details: "Ek hi free domain pe saare services Cloudflare DNS se point karo: `api.`, `grafana.`, `docs.`, `status.`, `cv.` — recruiters ko poora real platform nazar aayega!",
      command: "CNAME  docs  ->  your-docs.pages.dev\nCNAME  www   ->  yourdomain.qzz.io"
    }
  ],
  freelanceServices: [
    {
      pkg: "Custom Domain + Cloudflare SSL / WAF Setup",
      price: "€80 – €200",
      time: "1 day",
      readyAt: "Week 1",
      scope: "DNS migration, HTTPS/SSL, HSTS, redirects, basic WAF rules, uptime check.",
      gigTitle: "I will connect your domain to Cloudflare with SSL, CDN, and security headers"
    },
    {
      pkg: "Dockerize & Harden Any Web App",
      price: "€150 – €350",
      time: "2–3 days",
      readyAt: "Week 3",
      scope: "Multi-stage Dockerfile, tiny Alpine image, non-root USER, HEALTHCHECK, Docker Compose.",
      gigTitle: "I will dockerize and optimize your app with a secure multi-stage Dockerfile"
    },
    {
      pkg: "GitHub Actions CI/CD + Auto-Deploy Pipeline",
      price: "€250 – €600",
      time: "3–5 days",
      readyAt: "Week 4 / W8",
      scope: "Automated lint/test, Trivy scan, Docker build, GHCR/ACR push, OIDC deploy.",
      gigTitle: "I will build a secure GitHub Actions CI/CD pipeline with auto-deploy and Trivy scan"
    },
    {
      pkg: "Azure / Cloud Infra as Code (Terraform)",
      price: "€400 – €1,200",
      time: "5–7 days",
      readyAt: "Week 6",
      scope: "EU/US region landing zone, VNet/NSG, VM/ACR/Storage, Key Vault, remote state, budget alerts.",
      gigTitle: "I will provision secure Azure or AWS infrastructure using modular Terraform"
    },
    {
      pkg: "Kubernetes / Helm Setup & CrashLoop Rescue",
      price: "€350 – €1,000",
      time: "3–7 days",
      readyAt: "Week 7–8",
      scope: "Debug CrashLoopBackOff/OOMKilled/502, probes, HPA, Helm chart, ArgoCD GitOps sync.",
      gigTitle: "I will fix Kubernetes issues, deploy with Helm, and set up ArgoCD GitOps"
    },
    {
      pkg: "Monthly DevOps Retainer (Monitoring + Ops)",
      price: "€300 – €800 / mo",
      time: "Part-time (5–10 hrs/wk)",
      readyAt: "Week 9+",
      scope: "Prometheus/Grafana dashboards, uptime alerts, SSL renewal, backups, monthly updates.",
      gigTitle: "I will be your part-time DevOps engineer for monitoring, CI/CD, and reliability"
    }
  ],
  freelancePlatforms: [
    { name: "Upwork", note: "Global EUR/USD contracts; start with small fixed-price Docker/CI/CD/Cloudflare fixes to earn first 3 five-star reviews." },
    { name: "Fiverr", note: "Productized fixed-scope gigs (e.g. Dockerize app, GitHub Actions CI/CD, Cloudflare SSL) — inbound clients worldwide!" },
    { name: "Contra", note: "Commission-free freelance platform popular with startups & indie SaaS founders." },
    { name: "LinkedIn Direct Outreach", note: "Seed/Series-A EU/US startups ko short message bhejo + live portfolio domain (`yourdomain.qzz.io`)." },
    { name: "Payments (Global)", note: "Verify availability & fees in your country: Wise, Payoneer, ya platform escrow — hamesha written invoice rakho." }
  ],
  freelanceProposals: [
    {
      title: "CI/CD / Docker Client Proposal",
      en: "Hi [Client], I noticed you need automated deployments / Docker setup for [app]. I specialize in secure multi-stage Docker builds, GitHub Actions CI/CD with Trivy scanning, and zero-downtime deploys. I can deliver this in [3] days with clean documentation and a rollback guide. Live examples: https://yourdomain.qzz.io",
      ru: "Seedha problem, solution, timeline (3 days), documentation + rollback, aur live portfolio link!"
    },
    {
      title: "Urgent 502 / K8s Fix Proposal",
      en: "Hi [Client], I can help diagnose your [502 / CrashLoopBackOff] issue safely: first check logs/events and restore service fast (minimal downtime), then provide a documented permanent fix and preventive monitoring alert. Happy to start with a quick 15-min scope check.",
      ru: "Calm SRE approach: pehle service restore, phir permanent fix + prevention alert."
    },
    {
      title: "Part-Time Monthly Retainer Pitch",
      en: "Hi [Client], instead of hiring full-time DevOps right away, I offer a flexible 5–10 hrs/week retainer covering CI/CD upkeep, Cloudflare/SSL, Grafana uptime alerts, backups, and Terraform/K8s support for [€500/mo]. Would you like a quick checklist audit of your current setup?",
      ru: "Startups ko full-time salary se 5x sasta part-time retainer offer karo!"
    }
  ],
  freelanceSafety: [
    "Kabhi bhi client ka **root password** email/chat pe mat maango — temporary IAM/RBAC role, GitHub collaborator, ya SSH key use karo.",
    "Kaam shuru karne se pehle **written scope, delivery date, aur escrow / 50% milestone** confirm karo.",
    "Production touch karne se pehle **backup / snapshot** lo aur change plan client se approve karwao.",
    "Project khatam hone par **temporary access revoke** karwao aur short handover README deliver karo.",
    "Time-tracking & boundaries rakho (e.g. async Slack + scheduled EU/US overlap hours) taake Portugal prep bhi chalti rahe!"
  ],
  deliveryTemplates: [
    {
      id: "sow",
      title: "1-Page Fixed-Scope Proposal (SOW)",
      filename: "scope-of-work.md",
      build: (dom, name) => `# Scope of Work — DevOps Delivery

**Prepared by:** ${name} (${dom})
**Client:** [Client Company Name]
**Date:** ${new Date().toISOString().slice(0, 10)}

## 1. Objective
Deliver a secure, reproducible, and documented DevOps setup for [App / Repo Name].

## 2. Included Deliverables
- [ ] Hardened multi-stage Dockerfile (non-root + healthcheck)
- [ ] GitHub Actions CI/CD workflow (lint, test, Trivy scan, deploy)
- [ ] DNS / SSL / Cloudflare configuration (if applicable)
- [ ] Rollback instructions & handover README

## 3. Out of Scope
- Application feature coding / database schema refactoring
- 24/7 on-call support (available under separate monthly retainer)

## 4. Access & Security Rules
- Temporary least-privilege IAM / GitHub collaborator / SSH key only (no root passwords).
- Full backup taken prior to production changes.

## 5. Timeline & Investment
- **Delivery:** [3–5 business days]
- **Fee:** [€350 fixed — 50% milestone / escrow start, 50% on verified handover]`
    },
    {
      id: "handover",
      title: "Client Handover README.md",
      filename: "DEVOPS_HANDOVER.md",
      build: (dom, name) => `# DevOps Handover Guide

**Delivered by:** ${name} (${dom})
**Environment:** Production (EU / West Europe)

## 1. Architecture Summary
User -> Cloudflare (DNS/TLS/WAF) -> Reverse Proxy / Ingress -> Containerized App -> Managed DB

## 2. How to Deploy
Push or merge to \`main\`. GitHub Actions runs tests, Trivy CVE scan, builds image tagged by Git SHA, and deploys automatically.

## 3. How to Rollback (< 2 Minutes)
1. Re-run previous green workflow OR deploy previous Git SHA tag.
2. Verify \`GET /health\` returns \`200 OK\`.
3. Check logs: \`docker logs <container>\` or \`kubectl logs -l app=<name>\`.

## 4. Backups & Monitoring
- Automated daily backup: \`/backups/\` (test restore monthly).
- Uptime & SSL expiry alert configured (< 14 days warning).

## 5. Security Offboarding Checklist
- [ ] Revoke temporary contractor SSH key / IAM role / GitHub invite.
- [ ] Rotate any shared deployment tokens if needed.`
    },
    {
      id: "postmortem",
      title: "Blameless Incident Postmortem",
      filename: "incident-postmortem.md",
      build: (dom, name) => `# Blameless Incident Postmortem

**Severity:** SEV-[1/2]  |  **Owner:** ${name} (${dom})
**Date:** ${new Date().toISOString().slice(0, 10)}  |  **Duration / MTTR:** [e.g. 14 minutes]

## Summary
Brief 2-line description of user impact (e.g. API returned 502 Bad Gateway after release).

## Timeline (UTC)
- **10:12** — Release \`v1.4.2\` deployed.
- **10:14** — Uptime alert fired (\`5xx > 5%\`).
- **10:18** — Rolled back to \`v1.4.1\`; service restored.
- **10:26** — Root cause confirmed & verified stable.

## Root Cause
[Exact technical cause — focus on missing guardrail/process, NEVER blame a person.]

## Preventive Action Items
- [ ] Add automated \`/health\` smoke test in CI before traffic shift.
- [ ] Add memory/error-rate alert with runbook link.
- [ ] Document rollback check in release checklist.`
    }
  ]
};
