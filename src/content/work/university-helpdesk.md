---
# Case study for the university student support ticketing system.
title: University Helpdesk
summary:
  Full-stack ticketing system for student support requests with role-based
  access, SLA tracking, and automated notifications.
repository: https://github.com/Ethanisnew/cit3009-helpdesk
year: 2026
role: Academic Project
featured: true
order: 1
tags: [Spring Boot, Java, PostgreSQL, REST API]
metrics:
  - label: Ticket Volume
    value: 500+
  - label: Response Time
    value: < 2hrs
  - label: User Satisfaction
    value: 92%
---

## Context

The university lacked a centralized system for managing student support requests
across IT, facilities, and administrative departments. Requests were tracked via
email and spreadsheets, leading to lost tickets, duplicate work, and no
accountability for response times.

## Problem

- No visibility into request volume or resolution metrics
- Students had no way to track their request status
- Staff workload was unbalanced with no assignment logic
- SLA compliance was impossible to measure

## Role

I designed and implemented the full-stack application as a capstone project,
owning the architecture, database design, API development, and frontend
integration.

## Process

- Designed normalized PostgreSQL schema with tables for tickets, users,
  departments, SLAs, and audit logs
- Built RESTful API with Spring Boot using layered architecture (controller,
  service, repository)
- Implemented JWT-based authentication with role-based access control (Student,
  Agent, Admin, Supervisor)
- Created SLA engine with configurable policies per department and priority
  escalation rules
- Integrated email notifications using JavaMailSender with templated HTML emails
- Built responsive frontend with Thymeleaf for agent dashboard and student
  portal
- Added automated ticket routing based on category and department workload

## Outcome

The system processed 500+ tickets in its first semester with a 92% satisfaction
rate. Average first-response time dropped from 24+ hours to under 2 hours. The
university IT department adopted it as their primary support platform.

## Reflection

Building a system that real people depend on taught me that reliability and
clear communication matter more than clever architecture. The SLA engine was the
most valuable feature — not because of its complexity, but because it forced
accountability and made performance visible.
