---
title: "Jollibee Smart City"
subtitle: "Ordering, an offline branch map, and eco rewards."
category: "School"
status: "School demo"
year: 2026
role: "Frontend / school project"
stack: ["React", "TypeScript", "Vite", "Leaflet", "Zustand"]
summary: "An unofficial school concept with an interactive menu, simulated checkout, pickup QR codes, and eco points."
image: "/images/smart-city.webp"
cardImage: "/images/smart-city-card.webp"
alt: "Unofficial Smart City school concept with red hero and fried chicken artwork"
mediaType: "Screenshot"
rank: 6
featured: false
repository: "https://github.com/Tristan-coder/Jollibee-Frontend-Only"
---

## Overview

An unofficial student concept about ordering food in a fictional smart city. It is not affiliated with or endorsed by Jollibee.

## Problem

An ordering demo should feel realistic and still work in a classroom with unreliable internet.

## Solution

Visitors choose a fictional branch, customize a meal, apply a promo, place a mock order, and view eco points and a pickup QR.

## Engineering

The map uses local illustrated artwork with Leaflet. Zustand owns the cart and order state. Eco points are derived from unique order records.

## Challenges & tradeoffs

No live orders, payments, or restaurant data are used. The downloadable phone preview is session-only; this case describes the full packaged build.

## Outcome

A verified sequence produced a ₱308 pickup order and 27 eco points. The full app retained the order without crediting points twice on reload.
