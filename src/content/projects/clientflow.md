---
title: "ClientFlow CRM"
subtitle: "Lead to close, with the numbers to explain it."
category: "Personal"
status: "Frontend demo"
year: 2026
role: "Frontend / data modeling"
stack: ["React", "TypeScript", "IndexedDB", "Vite"]
summary: "A sales CRM demo for qualifying leads, assigning follow-ups, and moving deals through a pipeline. Reports separate weighted forecasts from closed sales."
image: "/images/clientflow.webp"
cardImage: "/images/clientflow-card.webp"
alt: "ClientFlow CRM board with deals organized by pipeline stage"
mediaType: "Screenshot"
rank: 1
featured: true
repository: "https://github.com/Tristan-coder/ClientFlow-Frontend-Only"
demo: "https://client-flow-frontend-only.vercel.app/"
---

## Overview

A browser-based CRM concept for a fictional sales team. The demo covers lead qualification, customer records, activities, and a visual deal board.

## What to try

Use a demo account to browse the deal board and compare the open forecast with closed-won revenue.

## Problem

A team needs one place to turn an inquiry into a deal without losing who followed up, what the client said, or which numbers are still projections.

## Solution

Lead assignment and qualification feed a drag-and-drop pipeline. The dashboard reports weighted open forecasts separately from closed-won revenue.

## Engineering

React and TypeScript drive the UI, with Dexie and IndexedDB for demo data. Lead conversion updates related records together. Role access is simulated.

## Challenges & tradeoffs

The prototype does not claim real authentication, synchronization, or outbound email. Settled pipeline states must not inflate the remaining forecast.

## Outcome

Verified walkthrough: a ₱45,000 deal at 60% produced a ₱27,000 forecast. Closing it as Won booked ₱45,000 and removed it from the open forecast.
