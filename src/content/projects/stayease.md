---
title: "StayEase"
subtitle: "A boutique hotel, without a booking backend."
category: "Personal"
status: "Frontend demo"
year: 2026
role: "Frontend / booking logic"
stack: ["React", "TypeScript", "Next.js", "Tailwind CSS"]
summary: "A fictional boutique hotel demo with date-based room availability, simulated reservations and cancellations, and an admin view of room inventory."
image: "/images/stayease.webp"
cardImage: "/images/stayease-card.webp"
alt: "StayEase hotel homepage with a resort photograph and room booking entry point"
mediaType: "Screenshot"
rank: 7
featured: false
repository: "https://github.com/Tristan-coder/StayEase-Frontend-Only"
demo: "https://stay-ease-frontend-only.vercel.app/"
---

## Overview

A frontend reservation demo for a fictional boutique property in El Nido.

## What to try

Search for dates, choose a room, and complete a reservation with fictional guest details. Cancel it in **My Bookings** to see how inventory updates.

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
