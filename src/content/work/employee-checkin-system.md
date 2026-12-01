---
# Case study for the employee attendance tracking system.
title: Employee Check-in/Check-out System
summary:
  Private server-hosted attendance tracking system with real-time dashboard,
  automated reporting, and role-based access control for administrative
  oversight.
repository: https://github.com/Ethanisnew/checkin-checkout
year: 2026
role: Personal Project
featured: false
order: 7
tags: [Python, Flask, SQLite, Docker, Raspberry Pi, NFC]
metrics:
  - label: Daily Users
    value: '25'
  - label: Uptime
    value: '99.5%'
  - label: Report Generation
    value: 'Automated'
---

## Context

A small local business needed a simple, reliable way to track employee
attendance without expensive commercial solutions. They had a Raspberry Pi 4
available and wanted a self-hosted system using NFC badges.

## Problem

- Paper sign-in sheets were error-prone and hard to audit
- Commercial SaaS solutions were overpriced for 25 employees
- No real-time visibility for managers
- Payroll integration required manual data entry

## Role

Solo project — requirements gathering, full-stack development, hardware
integration, deployment, and training.

## Process

**Hardware**: Raspberry Pi 4 (4GB) + RC522 NFC reader module + 25 NFC cards

**Backend** (Flask + SQLite):

- RESTful API for check-in/out events
- Employee CRUD with role-based access (Admin, Manager, Employee)
- Shift scheduling with recurring patterns and exceptions
- Overtime calculation engine (configurable rules)
- Automated daily/weekly/monthly reports (CSV/PDF via WeasyPrint)
- Email notifications for missed punches, overtime alerts

**Frontend** (Server-rendered Jinja2 + HTMX):

- Real-time dashboard showing current status (in/out, on break)
- Manager view: team attendance, anomalies, export buttons
- Admin view: user management, shift config, system logs
- Mobile-responsive for kiosk mode on Pi touchscreen

**NFC Integration**:

- Python daemon reading RC522 via SPI
- Debounced reads (500ms) to prevent double-taps
- Local queue with retry logic for network resilience
- LED feedback (green=success, red=error, blue=processing)

**Deployment**:

- Docker Compose: Flask app, SQLite, Nginx reverse proxy, watchtower for
  auto-updates
- Systemd service for NFC daemon
- UFW firewall: only port 80/443 exposed to LAN
- Daily automated backups to USB drive + cloud (rclone)

**Security**:

- bcrypt password hashing
- CSRF protection on all forms
- Rate limiting on API endpoints
- Audit log for all admin actions

## Outcome

Deployed and running for 18+ months. Eliminated paper sheets. Payroll processing
time reduced from 4 hours to 30 minutes per period. Zero data loss incidents.
Employees adapted to NFC badges within one week.

## Reflection

The constraint of "run on a Raspberry Pi" forced simplicity — no Kubernetes, no
microservices, just a well-structured monolith. HTMX was a revelation: dynamic
UI without a separate SPA build pipeline. The NFC daemon taught me that hardware
integration is 90% edge-case handling (power loss, reader hang, network blips).
The business owner's only complaint? "Can you make the beep quieter?"
