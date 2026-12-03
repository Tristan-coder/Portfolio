---
title: "PureTrack"
subtitle: "Make the campus sensor data actionable."
category: "Client demo"
status: "Frontend demo"
year: 2026
role: "Frontend / data visualization"
stack: ["React", "TypeScript", "Vite", "Recharts"]
summary: "A campus facilities demo for spotting offline fountains, comparing simulated pH, TDS, and turbidity readings, and tracking alerts and maintenance. No hardware is connected."
image: "/images/puretrack.webp"
cardImage: "/images/puretrack-card.webp"
alt: "PureTrack dashboard displaying fictional campus sensor and maintenance records"
mediaType: "Screenshot"
rank: 2
featured: true
repository: "https://github.com/Tristan-coder/PureTrack-Frontend-Only"
demo: "https://pure-track-frontend-only.vercel.app/#/login"
---

## Overview

A frontend client demonstration using fictional sensor data for twelve water fountains in four campus buildings.

## What to try

Select **Use demo credentials**, then **Sign in**. Open a fountain on the campus map to inspect its readings and maintenance history.

## Problem

Facilities staff need to spot an abnormal reading, distinguish a disconnected device from an active alert, and track maintenance.

## Solution

The map and dashboard share sensor state. Staff can inspect trends, acknowledge or resolve incidents, and export a CSV report.

## Engineering

React, TypeScript, Recharts, and browser storage support the local simulation. Samples stop accumulating while a device is offline.

## Challenges & tradeoffs

Closing an incident should not hide an abnormal reading. Device connectivity, water readings, and acknowledgement therefore remain separate.

## Outcome

The demo verified that fountain F-004 raised a visible warning and stopped recording samples when offline. No hardware is connected; the app does not determine whether water is safe to drink.
