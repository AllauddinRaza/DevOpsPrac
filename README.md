# DevOps Mastery 12-Week Hub (Roman Urdu + Portugal & EU Prep)

An all-in-one, zero-build, interactive **12-Week (84-Day) DevOps Academy & Practice Command Center** built to help you practice daily **without leaving the website** and get instant explanations in **Roman Urdu**.

## Features
- **84-Day / 12-Week Structured Roadmap:** Month 1 (Linux, DNS, Git, Docker, CI/CD) → Month 2 (Cloud, Terraform, Kubernetes, ArgoCD, DevSecOps) → Month 3 (Prometheus/Grafana/Loki, Capstone, Troubleshooting, Portugal & EU Job Launch).
- **Interactive Virtual DevOps Terminal:** Practice `pwd`, `ls`, `chmod`, `systemctl`, `grep`, `dig`, `curl`, `git`, `docker`, `terraform`, `kubectl`, `helm`, and `argocd` with **auto-verified missions** and XP rewards.
- **Config Fixer Lab:** Fix intentionally broken `Dockerfile`, Kubernetes `Deployment`, GitHub Actions CI/CD, and Terraform HCL files with live Roman Urdu feedback.
- **Quiz & Production Incident Arena:** 16+ core DevOps/Career MCQs + 3 real SEV-1/SEV-2 troubleshooting walkthroughs.
- **Roman Urdu Mentor:** Instant offline Q&A knowledge base covering 18+ core DevOps & Portugal/EU career topics, plus **optional BYOK Live Gemini API Mode** (saved only in your browser's `localStorage`).
- **Portugal & EU Career Hub:** Lisbon/Porto/Braga hubs, visa/D3 research checklist, ATS CV checklist, weak-vs-strong bullet rewriter, English interview phrases, and a persistent Job Application Tracker.
- **DigitalPlat FreeDomain Setup Wizard:** Connect `.qzz.io` or `.dpdns.org` with Cloudflare DNS and host this website for **$0** on GitHub Pages or Cloudflare Pages.
- **Real DevOps Artifacts Included:** Hardened non-root `Dockerfile`, `nginx.conf`, `docker-compose.yml`, and `.github/workflows/deploy.yml`.

## Run Locally
### Option 1: Double-click
Just open `index.html` in any modern browser.

### Option 2: Python HTTP Server (Recommended)
```bash
python -m http.server 8000
```
Open `http://localhost:8000`.

### Option 3: Docker Compose
```bash
docker compose up --build -d
```
Open `http://localhost:8080`.

## Free Deployment with DigitalPlat FreeDomain
1. Register a clean `.qzz.io` or `.dpdns.org` domain at `https://domain.digitalplat.org` (`DigitalPlatDev/FreeDomain`).
2. Add it to a free **Cloudflare** account and update **Nameservers (NS)** in the DigitalPlat panel.
3. Push this folder to a GitHub repository and deploy via **Cloudflare Pages** (output dir `/`) or **GitHub Pages** (workflow already included in `.github/workflows/deploy.yml`).
4. Bind your custom domain and enjoy automatic HTTPS + unlimited subdomains (`docs.`, `api.`, `grafana.`, `status.`, `cv.`).

## Privacy Note
All progress, notes, job applications, and optional API keys stay strictly inside your browser's `localStorage`. Use **Settings → Export JSON Backup** to back up your progress anytime.
