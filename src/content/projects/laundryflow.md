---
title: "LaundryFlow"
subtitle: "Predictable pricing from drop-off to pickup."
category: "Personal"
status: "Frontend demo"
year: 2026
role: "Frontend / pricing logic"
stack: ["React", "JavaScript", "Vite", "Tailwind CSS"]
summary: "A local laundry management app for orders, flexible pricing, deposits, and pickup."
image: "/images/laundryflow.webp"
cardImage: "/images/laundryflow-card.webp"
alt: "LaundryFlow dashboard with order totals and pickup activity"
mediaType: "Screenshot"
rank: 5
featured: false
repository: "https://github.com/Tristan-coder/LaundryFlow-Frontend-Only"
---

## Overview

A frontend-only management demo for a fictional laundry shop, with staff and administrator views.

## Problem

Attendants need to combine different services and explain charges before customers leave their laundry.

## Solution

The demo supports per-kilo, per-item, per-load, and flat pricing, deposits, and a separate pickup workflow.

## Engineering

JavaScript pricing rules calculate totals; browser persistence keeps demo records. Confirmed quotes preserve their historical price even after rate changes.

## Challenges & tradeoffs

Rounding and minimum weights can be confusing. The interface shows how charges were calculated; corrections require a reason in the demo.

## Outcome

One verified mixed order totaled ₱445, and a ₱200 deposit left ₱245 due. No real payments are processed.
