---
title: "TaskFlow"
subtitle: "From workspace invitations to a task moving across the board."
category: "Personal"
status: "Full-stack prototype"
year: 2026
role: "Full-stack / project management"
stack: ["Laravel", "React", "TypeScript", "PostgreSQL", "PHP", "Inertia.js"]
summary: "A full-stack project management app with private team workspaces, a persistent Kanban board, task assignments, comments, and deadline reminders."
image: "/images/taskflow.webp"
cardImage: "/images/taskflow-card.webp"
alt: "TaskFlow demo project with a four-column Kanban board, a new task form, project members, and recent activity"
rank: 0
featured: true
repository: "https://github.com/Tristan-coder/TaskFlow-Frontend-Only"
---

## Overview

TaskFlow lets teams create private workspaces, invite teammates, and track work from assignment to completion. The linked repository contains the Laravel backend and React UI despite its name.

## Problem

Teams need a shared board without leaking one workspace’s data into another or silently overwriting a teammate’s changes.

## Solution

The app uses workspace and project roles, scoped invitations, and database-backed tasks, comments, activity, and notifications. The Kanban board supports drag-and-drop and keyboard-accessible movement.

## Engineering

Laravel handles sessions, policies, and writes. Inertia renders React and TypeScript on the same origin. PostgreSQL stores workspace data and maintains project task summaries for dashboard reads. Version checks reject stale edits instead of silently overwriting a teammate’s work.

## Verification and limits

Version 1.2.0 used a local fixture with 1,000 accounts and 60,000 tasks. Tenant separation and conflicting-update checks passed. Mixed traffic with 100 active local clients had an 8.2-second p95 response time, which was worse than the prior build. Production capacity and 1,000 simultaneous users were not verified. The screenshot shows the prototype with demo data.
