---
title: "ResolveHub"
subtitle: "Tenant boundaries come before ticket features."
category: "Personal"
status: "Full-stack prototype"
year: 2026
role: "Full-stack / help desk"
stack: ["React", "TypeScript", "Express", "MongoDB", "Vite"]
summary: "A multi-tenant help desk prototype with workspace accounts, ticket queues, internal notes, and public replies."
image: "/images/resolvehub.svg"
alt: "Architecture diagram connecting the React client, Express workspace API, and MongoDB data"
mediaType: "Architecture diagram"
rank: 8
featured: false
---

## Overview

A help-desk prototype designed around independent workspaces and their ticket queues.

## Problem

A help desk needs customer replies and internal notes without exposing one organization’s tickets to another.

## Solution

Workspace accounts, a tenant-bound queue, ticket updates, public replies, internal notes, and activity history make up the working core.

## Engineering

A React/Vite client communicates with an Express API and MongoDB. Server-side workspace scoping applies to authenticated ticket access, rather than relying on UI filters.

## Challenges & tradeoffs

Keeping internal notes distinct from public replies and validating tenant boundaries are higher priorities than more screens. Hosted deployment was not verified.

## Outcome

The project reported 22 unit/integration tests and two browser tests. The graphic is an architecture overview, not a production screenshot.
