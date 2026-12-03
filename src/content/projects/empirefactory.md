---
title: "EmpireFactory"
subtitle: "Factory logistics inside a vanilla Minecraft client."
category: "Personal"
status: "Staging pilot"
year: 2026
role: "Java / server plugin"
stack: ["Java", "Paper", "SQLite"]
summary: "A Paper plugin and resource pack for simulated factory transport, machines, heat, and one-placement prefabs."
image: "/images/empirefactory.webp"
cardImage: "/images/empirefactory-card.webp"
alt: "Minecraft staging screenshot of an EmpireFactory machine and tube chain"
mediaType: "Screenshot"
rank: 9
featured: false
---

## Overview

A Minecraft Java server plugin for playing with industrial factories without client-side mods.

## Problem

Buildable factory chains should move materials and show visible activity without making every visual item an authoritative inventory entity.

## Solution

The pilot includes extractors, crushers, storage, sellers, tubes, a builder wand, and powered presets with cooling.

## Engineering

The Java Paper plugin owns machine state and transport; SQLite stores factory data, while the resource pack and display entities handle visuals.

## Challenges & tradeoffs

Staging validated the behavior but did not establish large-server performance. Asset models and factory state must remain independent.

## Outcome

In the staging pilot the powered factory delivered goods, heat triggered a protective shutdown, and stored charge persisted after restart. It was not rolled out live as part of the portfolio.
