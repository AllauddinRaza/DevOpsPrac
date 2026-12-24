# Full Real Ubuntu XFCE Browser Desktop OS Image — All-in-One DevOps Edition
# Accessible directly in Chrome/Edge via KasmVNC (HTTP :3000 / HTTPS :3001)
FROM lscr.io/linuxserver/webtop:ubuntu-xfce

LABEL maintainer="Allauddin Raza" \
      description="Browser-based Ubuntu XFCE Desktop preloaded with DevOps tools"

USER root

# 1. Core Linux, Networking, SSH & Scripting utilities
RUN apt-get update && apt-get install -y --no-install-recommends \
      bash-completion \
      ca-certificates \
      curl \
      dnsutils \
      git \
      gnupg \
      htop \
      iproute2 \
      jq \
      lsb-release \
      nano \
      net-tools \
      openssh-client \
      python3 \
      python3-pip \
      sudo \
      tree \
      unzip \
      vim \
      wget \
    && rm -rf /var/lib/apt/lists/*

# 2. Docker CLI + Compose plugin (pair with host daemon or DinD)
RUN apt-get update && apt-get install -y --no-install-recommends docker.io docker-compose-v2 \
    && rm -rf /var/lib/apt/lists/*

# 3. Terraform (HashiCorp official apt repo)
RUN curl -fsSL https://apt.releases.hashicorp.com/gpg | gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg \
    && echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] https://apt.releases.hashicorp.com $(lsb_release -cs) main" > /etc/apt/sources.list.d/hashicorp.list \
    && apt-get update && apt-get install -y --no-install-recommends terraform \
    && rm -rf /var/lib/apt/lists/*

# 4. kubectl & Helm
RUN ARCH="$(dpkg --print-architecture)" \
    && KVER="$(curl -fsSL https://dl.k8s.io/release/stable.txt)" \
    && curl -fsSL "https://dl.k8s.io/release/${KVER}/bin/linux/${ARCH}/kubectl" -o /usr/local/bin/kubectl \
    && chmod +x /usr/local/bin/kubectl \
    && curl -fsSL https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3 | bash

# 5. Azure CLI (az) + Trivy security scanner
RUN curl -sL https://aka.ms/InstallAzureCLIDeb | bash \
    && curl -sfL https://raw.githubusercontent.com/aquasecurity/trivy/main/contrib/install.sh | sh -s -- -b /usr/local/bin \
    && rm -rf /var/lib/apt/lists/*

# 6. Pre-create DevOps workspace skeleton on Desktop startup
RUN mkdir -p /defaults/devops-lab/{projects,scripts,k8s,terraform,backups} \
    && printf "Welcome to your Full Real Ubuntu DevOps OS!\nTools ready: git, docker, terraform, kubectl, helm, az, trivy, python3, dig, curl, ssh\n" > /defaults/devops-lab/README.txt
