---
title: "CraftDeploy Studio"
subtitle: "Review and deploy server configs from a desktop workspace."
category: "Personal"
status: "Desktop prototype"
year: 2026
role: "Desktop tooling / deployment"
stack: ["Tauri", "Rust", "React", "TypeScript", "SFTP"]
summary: "A desktop prototype for comparing local and remote Minecraft configs, inspecting Git changes, and preparing scoped deployments."
image: "/images/craftdeploy-studio.svg"
alt: "Architecture diagram linking the Studio desktop workspace to local Git and a remote SFTP server"
mediaType: "Architecture diagram"
rank: 12
---

## Overview

CraftDeploy Studio explores a desktop workspace for reviewing Minecraft configuration drift and deploying specific changes.

## Problem

Comparing a local Git checkout with server files across separate tools makes it harder to see exactly what will change.

## Solution

The beta combines a two-pane SFTP explorer with local config editing, Git diffs, and a deployment manifest. It keeps a record of backups and provides a rollback workflow.

## Engineering

React and TypeScript handle the interface. Tauri and Rust host desktop operations. The editor runs locally, and deployment is scoped to the selected files rather than copying the entire server.

## Outcome

This is a desktop prototype, separate from the hosted CraftDeploy workflow. For a Windows maintainer who wants ordinary commit-and-push deployment without keeping a desktop app open, the hosted workflow was the preferred setup.
