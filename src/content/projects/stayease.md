---
title: "StayEase"
subtitle: "A boutique hotel, without a booking backend."
category: "Personal"
status: "Frontend demo"
year: 2026
role: "Frontend / booking logic"
stack: ["React", "TypeScript", "Next.js", "Tailwind CSS"]
summary: "A fictional hotel booking experience with guest checkout, room availability, reservation history, and an admin demo."
image: "/images/stayease.webp"
cardImage: "/images/stayease-card.webp"
alt: "StayEase hotel homepage with a resort photograph and room booking entry point"
mediaType: "Screenshot"
rank: 7
featured: false
repository: "https://github.com/Tristan-coder/StayEase-Frontend-Only"
---

## Overview

A frontend reservation demo for a fictional boutique property in El Nido.

## Problem

Guests need to compare rooms and prices, reserve a stay, and cancel without guessing which dates are available.

## Solution

Visitors can filter the room catalog, complete three-step checkout, print confirmation, and manage browser-local bookings.

## Engineering

Next.js static export serves the pages. Availability uses inclusive check-in, exclusive check-out, and individual room units. Confirmed rates stay unchanged.

## Challenges & tradeoffs

Browser records are not shared across guests or devices, so this app does not claim to prevent real-world booking races.

## Outcome

The demo verified a two-night ₱8,750 booking, retained it on reload, and restored availability after cancellation.
