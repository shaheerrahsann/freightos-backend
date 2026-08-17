# 🚢 FreightOS v5.0 — Backend

**Complete Freight Forwarding Management System**
**GFS Agency LTD | Luton, UK**

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [System Requirements](#system-requirements)
4. [Installation Guide](#installation-guide)
5. [Environment Configuration](#environment-configuration)
6. [Database Setup](#database-setup)
7. [Running the Server](#running-the-server)
8. [API Documentation](#api-documentation)
9. [User Roles & Access](#user-roles--access)
10. [Login Credentials](#login-credentials)
11. [Configuration Files](#configuration-files)
12. [Production Deployment](#production-deployment)
13. [Security Checklist](#security-checklist)
14. [Troubleshooting](#troubleshooting)
15. [Useful Commands](#useful-commands)

---

## 📋 Project Overview

| Item | Detail |
|------|--------|
| **Project Name** | FreightOS v5.0 |
| **Client** | GFS Agency LTD |
| **Address** | 730 Capability Green, LUTON, Bedfordshire LU1 3LU, UK |
| **Industry** | Freight Forwarding & Logistics |
| **System Type** | Web-based Freight Management |
| **API Base URL** | http://localhost:4000/api |
| **Swagger UI** | http://localhost:4000/docs |
| **WebSocket** | ws://localhost:4000/ws |

### Key Metrics

| Metric | Value |
|--------|-------|
| Modules | 17 |
| API Endpoints | 70+ |
| Database Tables | 48 |
| User Roles | 7 |
| PDF Document Types | 18 |
| Report Types | 8 |
| Job Statuses | 12 |
| Party Types | 10 |
| Hold Types | 7 |

---

## 🔧 Technology Stack

### Backend

| Technology | Version | Purpose |
|-----------|---------|---------|
| Node.js | 20 LTS | Runtime |
| Fastify | v5 | Web Framework |
| TypeScript | 5.6 | Language |
| Prisma | 5.22 | ORM |
| PostgreSQL | 16 | Database |
| Redis | 7 | Cache |
| JWT | HS256 | Authentication |
| PDFKit | Latest | PDF Generation |
| Zod | 3.23 | Validation |
| Nodemailer | Latest | Email |
| Swagger | Latest | API Documentation |

---

## 💻 System Requirements

| Requirement | Minimum | Recommended |
|-------------|---------|-------------|
| Node.js | 20 LTS | 20 LTS |
| PostgreSQL | 15+ | 16 |
| Redis | 6+ | 7 |
| RAM | 2 GB | 4 GB |
| Disk | 10 GB | 20 GB |
| Docker | Latest | Latest |

---

## 📦 Installation Guide

### Windows

\\\powershell
# 1. Install Node.js
winget install OpenJS.NodeJS.LTS

# 2. Install Docker Desktop
winget install Docker.DockerDesktop

# 3. Install Git
winget install Git.Git
\\\

### Ubuntu/Linux

\\\ash
# 1. Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# 2. Docker
curl -fsSL https://get.docker.com | sh

# 3. PostgreSQL
sudo apt install postgresql postgresql-contrib

# 4. Redis
sudo apt install redis-server
\\\

---

## 📁 Project Setup

\\\powershell
# 1. Extract ZIP
Expand-Archive -Path "freightos-backend.zip" -DestinationPath "G:\freightos_backend"

# 2. Navigate
cd G:\freightos_backend

# 3. Install dependencies
npm install

# 4. Approve Prisma scripts (agar puche)
npm approve-scripts @prisma/client @prisma/engines prisma esbuild

# 5. Generate Prisma client
npx prisma generate

# 6. Run migrations
npx prisma migrate deploy

# 7. Seed data
npx tsx prisma/seed.ts
\\\

---

## 🔧 Environment Configuration

### .env File Location
\\\
G:\freightos_backend\.env
\\\

### Complete .env

\\\env
# Database
DATABASE_URL="postgresql://freightos:freightos123@localhost:5432/freightos?schema=public"

# Redis
REDIS_URL="redis://localhost:6379"

# JWT
JWT_SECRET="freightos-super-secret-key-2026"
JWT_EXPIRES_IN="8h"
JWT_REFRESH_EXPIRES_IN="7d"

# Server
PORT=4000
HOST=0.0.0.0

# CORS
CORS_ORIGIN="http://localhost:3000"

# Environment
NODE_ENV="development"
LOG_LEVEL="info"

# Email
SMTP_HOST="smtp.ethereal.email"
SMTP_PORT="587"
SMTP_USER=""
SMTP_PASS=""
SMTP_FROM="noreply@freightos.com"
SMTP_SECURE="false"
\\\

### Configuration Changes — File Reference

| Kya Change Karna | File | Kya Badalna |
|-----------------|------|-------------|
| Database password | \.env\ | \DATABASE_URL\ |
| Database name | \.env\ | \DATABASE_URL\ |
| Database port | \.env\ | \DATABASE_URL\ |
| Redis URL | \.env\ | \REDIS_URL\ |
| JWT Secret | \.env\ | \JWT_SECRET\ |
| Server Port | \.env\ | \PORT\ |
| CORS Origins | \.env\ | \CORS_ORIGIN\ |
| Email SMTP | \.env\ | \SMTP_*\ |
| Docker DB Password | \docker-compose.yml\ | \POSTGRES_PASSWORD\ |
| Docker Ports | \docker-compose.yml\ | \ports\ |
| Admin Password | \prisma/seed.ts\ | User password |
| Seed Data | \prisma/seed.ts\ | Seed records |
| Table Structure | \prisma/schema.prisma\ | Models/Enums |
| Route Prefix | \src/server.ts\ | \/api\ |
| Rate Limits | \src/server.ts\ | \RATE_LIMIT_MAX\ |

---

## 🗄️ Database Setup

### Docker (Recommended)

\\\powershell
# Start PostgreSQL + Redis
docker compose up -d

# Check status
docker ps
\\\

### Manual PostgreSQL

\\\sql
CREATE DATABASE freightos;
CREATE USER freightos WITH PASSWORD 'freightos123';
GRANT ALL PRIVILEGES ON DATABASE freightos TO freightos;
\\\

### Database Tables

| # | Table | Purpose |
|---|-------|---------|
| 1 | branches | Company branches |
| 2 | users | Staff accounts |
| 3 | customers | Customer companies |
| 4 | customer_contacts | Customer contacts |
| 5 | jobs | Main job table |
| 6 | job_parties | Job parties |
| 7 | cargo_items | Cargo details |
| 8 | transport_legs | Transport legs |
| 9 | charge_lines | Financial charges |
| 10 | job_holds | Hold records |
| 11 | job_milestones | Milestones |
| 12 | job_customs | Customs data |
| 13 | documents | Generated PDFs |
| 14 | sales_invoices | Customer invoices |
| 15 | purchase_invoices | Supplier invoices |
| 16 | credit_notes | Credit notes |
| 17 | debit_notes | Debit notes |
| 18 | ledger_entries | Financial ledger |
| 19 | notifications | In-app notifications |
| 20 | audit_logs | Audit trail |

*(Total: 48 Tables)*

---

## 🚀 Running the Server

### Development

\\\powershell
npm run dev
\\\

### Production Build

\\\powershell
npm run build
npm start
\\\

### PM2 (Recommended for Production)

\\\powershell
npm install -g pm2
pm2 start dist/server.js --name freightos-backend
pm2 startup
pm2 save
\\\

---

## 📚 API Documentation

### Swagger UI
\\\
http://localhost:4000/docs
\\\

### API Endpoints Overview

| Module | Prefix | Endpoints |
|--------|--------|-----------|
| Auth | /api/auth | 5 |
| Jobs | /api/jobs | 15+ |
| Customers | /api/customers | 10+ |
| Operations | /api/operations | 7 |
| Finance | /api/finance | 13+ |
| Hauliers | /api/hauliers | 6 |
| Suppliers | /api/suppliers | 8 |
| Documents | /api/documents | 4 |
| Reports | /api/reports | 8 |
| Admin | /api/admin | 10+ |
| Notifications | /api/notifications | 4 |
| Upload | /api/upload | 3 |

---

## 👥 User Roles & Access

| Role | Finance | Job Edit | Customer Edit | Admin |
|------|:-------:|:--------:|:-------------:|:-----:|
| SUPER_ADMIN | ✅ | ✅ | ✅ | ✅ |
| ADMIN | ✅ | ✅ | ✅ | ❌ |
| OPERATIONS | ❌ | ✅ | ❌ | ❌ |
| FINANCE | ✅ | ❌ | ❌ | ❌ |
| SALES | ❌ | ❌ | ✅ | ❌ |
| MANAGERIAL | ❌ | ✅ | ✅ | ❌ |
| VIEWER | ❌ | ❌ | ❌ | ❌ |

---

## 🔐 Login Credentials

| Role | Email | Password |
|------|-------|----------|
| SUPER_ADMIN | admin@freightos.com | Admin@123 |
| ADMIN | admin2@freightos.com | Test@123 |
| OPERATIONS | ops@freightos.com | Test@123 |
| FINANCE | finance@freightos.com | Test@123 |
| SALES | sales@freightos.com | Test@123 |
| MANAGERIAL | manager@freightos.com | Test@123 |
| VIEWER | viewer@freightos.com | Test@123 |

---

## 🌍 Production Deployment

### AWS EC2

\\\ash
# 1. Launch EC2 (Ubuntu 22.04, t2.medium)
# 2. SSH into server
ssh -i key.pem ubuntu@server-ip

# 3. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# 4. Install PostgreSQL + Redis
sudo apt install postgresql redis-server

# 5. Copy project
# (Upload via SCP or Git)

# 6. Setup .env with production values

# 7. Install & build
npm install
npx prisma generate
npx prisma migrate deploy
npm run build

# 8. Start with PM2
npm install -g pm2
pm2 start dist/server.js --name freightos
pm2 save
\\\

### Docker Deployment

\\\dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npx prisma generate
RUN npm run build
EXPOSE 4000
CMD ["node", "dist/server.js"]
\\\

---

## 🔒 Security Checklist

\\\yaml
Production Checklist:
  - [ ] JWT_SECRET change karo (64+ random chars)
  - [ ] Default passwords change karo
  - [ ] CORS_ORIGIN update karo
  - [ ] SMTP credentials configure karo
  - [ ] HTTPS enable karo (nginx)
  - [ ] Firewall configure karo
  - [ ] Database backups schedule karo
  - [ ] Log monitoring setup karo
\\\

---

## 🔧 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 4000 in use | \	askkill /IM node.exe /F\ |
| Port 5432 in use | Change in docker-compose.yml |
| Prisma EPERM | Kill node, delete .prisma, regenerate |
| Database not reachable | \docker compose up -d\ |
| Login fails | Check seed: \
pm run seed\ |
| TypeScript errors | \
px tsc --noEmit\ |
| Swagger not loading | Check @fastify/swagger installed |

---

## 📋 Useful Commands

\\\powershell
# Development
npm run dev

# Build & Run
npm run build
npm start

# Database
npx prisma generate
npx prisma migrate dev
npx prisma migrate deploy
npx prisma studio
npx tsx prisma/seed.ts

# Docker
docker compose up -d
docker compose down
docker ps

# Testing
npx tsc --noEmit
npm run seed
\\\

---

## 📁 Project Structure

\\\
freightos-backend/
├── src/
│   ├── config/
│   │   ├── env.ts
│   │   └── database.ts
│   ├── modules/
│   │   ├── auth/
│   │   ├── jobs/
│   │   ├── customers/
│   │   ├── operations/
│   │   ├── finance/
│   │   ├── hauliers/
│   │   ├── suppliers/
│   │   ├── documents/
│   │   ├── reports/
│   │   ├── admin/
│   │   ├── notifications/
│   │   └── upload/
│   ├── shared/
│   │   ├── middleware/
│   │   ├── services/
│   │   │   ├── email.service.ts
│   │   │   ├── notification.service.ts
│   │   │   ├── audit.service.ts
│   │   │   └── redis.service.ts
│   │   └── utils/
│   └── server.ts
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
├── uploads/
├── .env
├── package.json
├── tsconfig.json
└── docker-compose.yml
\\\

---

## ✅ Verification Checklist

\\\powershell
# Health Check
Invoke-RestMethod -Uri http://localhost:4000/api/health

# Database Check
Invoke-RestMethod -Uri http://localhost:4000/api/health/ready

# Login Test
Invoke-RestMethod -Uri http://localhost:4000/api/auth/login -Method POST -ContentType "application/json" -Body '{"email":"admin@freightos.com","password":"Admin@123"}'

# Swagger
Start-Process "http://localhost:4000/docs"
\\\

---

**FreightOS v5.0 Backend — Production Ready ✅**
**Last Updated: August 17, 2026**
