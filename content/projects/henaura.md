---
title: "HenAura"
date: 2026-09-08T00:00:00+05:30
draft: false
weight: 1
featured: true
category: "Full-Stack Web Application"
summary: "HenAura is a full-stack poultry management web application designed to streamline customer management, egg sales, payments, NECC rate tracking, billing and reporting."
technologies:
  - "React.js"
  - "Node.js"
  - "PostgreSQL"
  - "Express"
  - "Prisma"
image: "/images/projects/henaura-architecture.svg"
image_alt: "HenAura full-stack architecture diagram showing React frontend, Node.js API, and PostgreSQL database"
repo_url: "https://github.com/sindhu14-07/Henaura"
role: "Full-Stack Developer"
---

## Project Overview

HenAura is a full-stack poultry management web application built to streamline day-to-day egg distribution workflows. It brings customer management, egg sales recording, payment tracking, daily NECC rate tracking, billing, and business reporting together into a single structured application.

## Problem Statement

Managing poultry and egg distribution manually across notebooks or disconnected spreadsheets makes it difficult to keep customer ledgers accurate, apply daily NECC market rate changes consistently, track pending or overdue balances, and generate clean billing and summary reports.

## Objectives

- Centralize customer records, transaction ledgers, and credit tracking in a relational database.
- Simplify daily egg sales entry using tray quantities and NECC market rates.
- Track incoming payments and maintain accurate, auditable customer balances.
- Provide clear reporting and billing visibility for day-to-day distribution operations.

## Key Features

- **Customer Management:** Maintain customer profiles, search and filter records, and review transaction ledgers and outstanding balances.
- **Egg Sales Management:** Record tray-based egg sales tied to NECC rates and transaction adjustments.
- **Payment Tracking:** Record payments across modes (Cash, UPI, Cheque, Bank Transfer) and update customer balances consistently.
- **NECC Rate Tracking:** Store and reference daily NECC market rates when creating sales entries.
- **Billing:** Structured transaction billing and customer statement tracking.
- **Reporting:** Sales and payment summaries with date filtering, outstanding balance reports, overdue customer views, and Excel exports.

## Technology Architecture

HenAura follows a layered client-server architecture:

- **Frontend (`apps/web`):** React 18 application built with Vite, structured around modular UI components, route-level pages, and form validation.
- **Backend (`apps/api`):** Node.js and Express REST API with authentication middleware, role-based access control, validation, and service-layer business logic.
- **Database & ORM:** PostgreSQL relational database managed through Prisma ORM (`schema.prisma` and database migrations).

## Implementation Details

- **Transactional Balance Updates:** Sales and payment writes recompute customer balances atomically so ledgers stay consistent.
- **Role-Based Access & Security:** JWT-based authentication with refresh token rotation, bcrypt password hashing, rate limiting on authentication endpoints, and role-based route protection (`ADMIN`, `MANAGER`, `WORKER`).
- **Idempotent Transactions:** UUID-based transaction deduplication prevents accidental duplicate sales or payment records on retries.
- **Containerized Local Setup:** Includes `docker-compose.yml` for reproducible database and local development environments.

## Challenges

- **Ledger Consistency:** Ensuring concurrent or retried sales and payment submissions do not create duplicate entries or drift from actual customer balances, addressed through transactional writes and idempotency checks.
- **Real-World Pricing Workflows:** Modeling tray quantities alongside daily NECC rate fluctuations and per-transaction adjustments cleanly in both the UI and API validation layer.

## Learning Outcomes

- Designing normalized PostgreSQL schemas and transactional API workflows with Prisma ORM.
- Structuring a React.js + Node.js monorepo (`apps/web` and `apps/api`) with clean separation between routes, middleware, and business services.
- Implementing practical authentication, role-based authorization, and Excel/statement reporting in a full-stack application.

## Screenshots & Visuals

> Space reserved for application UI screenshots (Dashboard, Sales Entry, Customer Ledger, and Reports). Currently displaying the system architecture diagram above.

## Repository

- **GitHub:** [github.com/sindhu14-07/Henaura](https://github.com/sindhu14-07/Henaura)
