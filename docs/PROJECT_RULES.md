# EditorFlow - Project Rules

## Project Overview

EditorFlow is a CRM and Project Management platform built for:

* Video Editing Agencies
* Content Creators
* Production Houses
* Freelance Editors
* Creative Teams

The goal is to manage:

* Team Members
* Clients
* Projects
* Invoices
* Payments

Mobile App will be developed later.

---

# MVP Scope

Build only:

1. Authentication
2. Team Management
3. Client CRM
4. Project Management
5. Invoice Generator
6. Payment Tracking

Do NOT build:

* Mobile App
* Analytics
* Notifications
* AI Assistant
* Payroll
* Team Chat
* Automation

These belong to future versions.

---

# Technology Stack

## Frontend

* Next.js 15 (App Router)
* TypeScript
* Tailwind CSS
* Shadcn UI
* Lucide Icons

## State Management

* Zustand

## Server State

* TanStack Query

## Forms

* React Hook Form
* Zod

## Backend

* Supabase

## Database

* PostgreSQL[Hosted in Supabase]

## Storage

* Supabase Storage

## Payments

* Razorpay

## Deployment

* Vercel

---

# Design System

Theme:

Dark First

Must support:

* Light Mode
* Dark Mode

In all pages.

---

## Colors

Background:

#0B1120

Cards:

#111827

Primary:

#6366F1

Success:

#10B981

Warning:

#F59E0B

Danger:

#EF4444

Text:

#F9FAFB

---

# UI Inspiration

Use design principles inspired by:

* Linear
* Stripe Dashboard
* Notion
* Vercel
* Supabase Dashboard

Avoid:

* Material Design look
* Bootstrap look
* Generic admin templates

---

# Architecture Rules

Use Feature-Based Architecture.

Example:

src/features/auth

src/features/team

src/features/clients

src/features/projects

src/features/invoices

src/features/payments

Do not place business logic directly inside app routes.

---

# Folder Structure Rules

src/

app/

components/

features/

hooks/

lib/

services/

types/

utils/

providers/

---

# Coding Standards

TypeScript Strict Mode

No "any" type.

Prefer:

* interfaces
* typed responses
* typed hooks

Use reusable components.

Avoid duplicate code.

---

# Component Rules

Create reusable:

* Button
* Input
* Select
* Modal
* Table
* Card
* Badge
* Dialog

Do not recreate components for every page.

---

# Authentication Rules

Use Supabase Auth.

Authentication Method:

* Email
* Password

Do not implement:

* Google Login
* GitHub Login
* Microsoft Login

for MVP.

---

# Roles

Admin

Project Manager

Editor

Videographer

Designer

---

# Permission Rules

Admin:

Full Access

Project Manager:

Clients
Projects
Invoices

Editor:

Assigned Projects Only

Videographer:

Assigned Projects Only

Designer:

Assigned Projects Only

---

# Database Rules

Use UUID Primary Keys.

Never use SERIAL IDs.

Every table must include:

id

created_at

updated_at

Use Row Level Security.

---

# Git Rules

Commit after every completed module.

Examples:

auth complete

team complete

client crm complete

project management complete

invoice module complete

payment module complete

---

# Documentation Rules

Update CHANGELOG.md after every completed module.

Update DATABASE.md whenever schema changes.

Update README.md only after major milestones.

---

# Claude Development Rules

Before coding:

1. Design architecture
2. Confirm architecture
3. Generate code

Do not regenerate unrelated files.

Do not modify existing modules without approval.

Provide production-ready code only.

No placeholder implementations.

No mock APIs when real implementation is possible.

---

# Success Criteria

Version 1 is complete when:

Client Created
→ Project Created
→ Team Assigned
→ Invoice Generated
→ Payment Recorded

inside EditorFlow.
