#!/usr/bin/env bash
# Real Ubuntu 24.04 DevOps OS Bootstrap Script
# Run inside GitHub Codespaces, Killercoda Ubuntu, WSL2 Ubuntu, or any VPS!
set -euo pipefail

echo "=== [1/4] Updating Ubuntu packages ==="
sudo apt-get update -y
sudo apt-get install -y curl wget git jq unzip tree htop net-tools dnsutils openssl ca-certificates

echo "=== [2/4] Checking installed DevOps tools ==="
for tool in git docker terraform kubectl helm az python3; do
  if command -v "$tool" >/dev/null 2>&1; then
    echo "  [OK] $tool -> $(command -v "$tool")"
  else
    echo "  [MISSING] $tool (install via official docs or Codespaces devcontainer)"
  fi
done

echo "=== [3/4] Quick Portugal/EU DevOps Workspace Layout ==="
mkdir -p ~/devops-lab/{projects,scripts,k8s,terraform,backups}
cat <<'EOF' > ~/devops-lab/README.txt
Welcome to your REAL Online Ubuntu 24.04 DevOps OS!
Practice daily tasks from DevOpsHub right here with a real Linux kernel:
  cd ~/devops-lab && tree
  python3 -m http.server 8000  (if running DevOpsHub repo)
EOF

echo "=== [4/4] Done! Your real Ubuntu DevOps OS is ready. ==="
uname -a
df -h /
