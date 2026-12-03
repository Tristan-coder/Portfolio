---
title: "VELORA"
subtitle: "A quiet fine-dining experience, built to browse."
category: "Personal"
status: "Frontend demo"
year: 2026
role: "Frontend / Astro architecture"
stack: ["Astro", "React", "TypeScript", "Tailwind CSS"]
summary: "A fine-dining website where guests can filter dishes, check ingredients and allergens, save favorites, and make a simulated table reservation."
image: "/images/velora.webp"
cardImage: "/images/velora-card.webp"
alt: "VELORA fine-dining landing page with a dark plated duck photograph"
mediaType: "Screenshot"
rank: 3
featured: false
repository: "https://github.com/Tristan-coder/Velora-Frontend-Only"
demo: "https://velora-frontend-only.vercel.app/"
---

## Overview

VELORA is a fictional fine-dining concept built as an eight-page static website.

## What to try

Find a dish in the menu, save it to Favorites, then use fictional details to try the reservation flow. No real table is booked.

## Problem

Restaurant visitors should be able to explore an unfamiliar menu and reserve a table without juggling separate pages or contacting staff.

## Solution

The menu includes filters, ingredients, and saved favorites. An illustrated gallery and three-step reservation form complete the experience.

## Engineering

Astro pre-renders static pages; React islands hydrate the menu and booking flow. Zod validates dates and guest details. Confirmation state is scoped to the active tab.

## Challenges & tradeoffs

The availability rules are predictable but not shared live inventory. No production booking or payment system is connected.

## Outcome

The production build passed 12 domain tests and a browser walkthrough of menu, confirmation refresh, and keyboard gallery controls.
