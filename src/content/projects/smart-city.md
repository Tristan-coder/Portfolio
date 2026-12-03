---
title: "Jollibee Smart City"
subtitle: "Ordering, an offline branch map, and eco rewards."
category: "School"
status: "School demo"
year: 2026
role: "Frontend / school project"
stack: ["React", "TypeScript", "Vite", "Leaflet", "Zustand"]
summary: "An unofficial school project where visitors customize a meal, order from a fictional branch, and earn eco rewards. Checkout and pickup QR codes are simulated."
image: "/images/smart-city.webp"
cardImage: "/images/smart-city-card.webp"
alt: "Unofficial Smart City school concept with red hero and fried chicken artwork"
mediaType: "Screenshot"
rank: 6
featured: false
repository: "https://github.com/Tristan-coder/Jollibee-Frontend-Only"
demo: "https://jollibee-frontend-only.vercel.app/"
---

## Overview

An unofficial student concept about ordering food in a fictional smart city. It is not affiliated with or endorsed by Jollibee.

## What to try

Choose a branch on the city map, customize a meal, and place a demo pickup order to see the QR code and eco points.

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
