---
title: Home Network Construction
summary: Designed and configured a segmented home network with VLANs, firewall rules, VPN access, and monitoring stack for traffic analysis and security auditing.
year: 2026
role: Personal Project
featured: false
order: 6
tags: [Networking, VLANs, Firewall, VPN, Prometheus, Grafana, UniFi]
metrics:
  - label: VLANs Configured
    value: "5"
  - label: Firewall Rules
    value: "20+"
  - label: Monitored Devices
    value: "30+"
---

## Context

As my homelab grew, the flat home network became a security and management liability. IoT devices, lab servers, personal devices, and guest access all shared the same broadcast domain with no visibility into traffic patterns.

## Problem

- No network segmentation: compromised IoT device could access lab servers
- No traffic visibility: unknown bandwidth usage, suspicious connections
- No secure remote access: relied on port forwarding (security risk)
- No centralized logging: troubleshooting was guesswork

## Role

Solo project — network design, hardware configuration, monitoring deployment, and documentation.

## Process

**Hardware**: UniFi Dream Machine Pro (router/firewall), UniFi 24-port PoE switch, UniFi 6 Lite APs

**VLAN Design**:
- VLAN 10: Management (network gear, Proxmox host)
- VLAN 20: Trusted (personal laptops, phones, desktops)
- VLAN 30: Lab (homelab server, pen-test VMs, Gitea)
- VLAN 40: IoT (smart home devices, cameras, printers)
- VLAN 50: Guest (isolated internet-only access)

**Firewall Policy** (default deny, explicit allow):
- Management → all VLANs (admin access)
- Trusted → Lab (restricted: SSH, HTTP/HTTPS to specific hosts)
- Trusted → Internet (full)
- Lab → Internet (updates only, via proxy)
- IoT → Internet (NTP, DNS, vendor endpoints only)
- Guest → Internet (rate limited)
- All inter-VLAN traffic blocked by default

**VPN Access**:
- Tailscale subnet router on Management VLAN for secure remote access
- Split DNS for internal hostnames
- MagicDNS for zero-config service discovery

**Monitoring Stack**:
- Prometheus node exporter on all Linux hosts
- UniFi Poller exporting switch/AP/client metrics to Prometheus
- Grafana dashboards: bandwidth per VLAN, client health, DHCP leases, CPU/memory, disk I/O
- Alerting: disk > 80%, service down, unknown MAC on Trusted VLAN

**Documentation**:
- Network topology diagram (draw.io)
- IP address allocation spreadsheet
- Firewall rule matrix
- Runbook for common tasks (add VLAN, new service, incident response)

## Outcome

Zero security incidents in 8 months. Mean time to detect anomalies dropped from "never knew" to < 5 minutes via Grafana alerts. Remote access via Tailscale is seamless and auditable. The segmented design contained a compromised IoT camera (detected via unusual outbound connections) to the IoT VLAN with no lateral movement.

## Reflection

Network segmentation is the single highest-ROI security control for a homelab. The initial setup effort (VLANs, firewall rules, DHCP scopes) pays dividends in peace of mind and operational clarity. Monitoring transformed the network from a black box into an observable system. Documentation feels tedious until 3 AM when you need to know which port the Gitea server is on.