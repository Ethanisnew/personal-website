---
# Case study for the self-hosted homelab and infrastructure setup.
title: Homelab Portal
summary:
  Repurposed a 2012 MacBook Pro into a Tailscale-enabled Linux server hosting
  news aggregation, backups, DNS ad-blocking, notes, weather dashboard, and
  penetration testing lab.
repository: https://github.com/Ethanisnew/homelab-portal
year: 2026
role: Personal Project
featured: true
order: 3
tags: [Linux, Tailscale, Docker, Networking, Self-Hosting, Security]
metrics:
  - label: Uptime
    value: '99.8%'
  - label: Services Hosted
    value: '12'
  - label: Storage
    value: '2TB'
---

## Context

I wanted to build a home infrastructure lab to learn Linux system
administration, networking, and self-hosting — all on a budget by repurposing
aging hardware.

## Problem

- Limited budget for dedicated server hardware
- Desire to learn production-grade tooling (Docker, reverse proxies, monitoring)
- Need for practical services: ad-blocking, backups, personal knowledge base
- Interest in cybersecurity fundamentals through hands-on practice

## Role

Solo project — hardware acquisition, OS installation, service deployment,
networking configuration, and ongoing maintenance.

## Process

- Installed Ubuntu Server 22.04 LTS on 2012 MacBook Pro (8GB RAM, 256GB SSD +
  external 2TB HDD)
- Configured Docker and Docker Compose for service orchestration
- Deployed core services:
  - **Pi-hole**: Network-wide DNS ad/tracker blocking with custom blocklists
  - **Nginx Proxy Manager**: Reverse proxy with Let's Encrypt SSL termination
  - **Vaultwarden**: Self-hosted Bitwarden-compatible password manager
  - **Jellyfin**: Media server for local streaming
  - **Gitea**: Private Git server for personal repositories
  - **Uptime Kuma**: Service monitoring with status page
  - **Prometheus + Grafana**: Metrics collection and dashboards
  - **Restic + rclone**: Encrypted backups to cloud storage
  - **Trilium Notes**: Hierarchical note-taking with sync
  - **Custom weather/dashboard**: Python script pulling OpenWeatherMap + system
    stats
- Configured VLANs on UniFi switch for network segmentation (IoT, Lab,
  Management)
- Set up Tailscale VPN for secure remote access
- Hardened SSH (key-only, fail2ban, non-standard port) and configured UFW
  firewall
- Used AI-assisted troubleshooting and prompt engineering to debug Linux
  configurations and generate Bash scripts for server automation
- Leveraged LLMs (ChatGPT/Claude) to speed up Docker container setup and
  troubleshoot network routing issues within the homelab
- Created penetration testing lab with vulnerable VMs (Metasploitable, DVWA) on
  isolated VLAN

## Outcome

12 containerized services running with 99.8% uptime over 6 months. Network-wide
ad blocking covers all household devices. Automated backups protect 200GB+ of
personal data. The pen-test lab provides a safe environment for practicing
enumeration, exploitation, and post-exploitation techniques.

## Reflection

Repurposing old hardware forced me to optimize resource usage — every container
counts when you have 8GB RAM. The biggest learning was that "infrastructure as
code" (Docker Compose, Ansible) pays off immediately when you inevitably break
something and need to rebuild. The pen-test lab taught me that defense is harder
than offense; monitoring and segmentation are your real protections.
