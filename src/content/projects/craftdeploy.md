---
title: "CraftDeploy"
subtitle: "A Git workflow for selected Minecraft server configs."
category: "Personal"
status: "Staging pilot"
year: 2026
role: "Deployment automation"
stack: ["GitHub Actions", "Python", "SFTP", "Git"]
summary: "A branch-scoped GitHub Actions workflow that checks, backs up, and deploys selected Minecraft config files over SFTP."
image: "/images/craftdeploy.svg"
alt: "Workflow from a staging branch through GitHub Actions to selected server config files"
mediaType: "Architecture diagram"
rank: 11
---

## Overview

CraftDeploy is a hosted staging workflow for Minecraft server configuration changes. It lets a maintainer edit files locally and use a normal Git push rather than upload every edit by hand.

## Problem

A full server mirror can overwrite unrelated files or expose data that does not belong in a configuration repository.

## Solution

The deployment manifest limits the workflow to selected paths. Manual runs check for differences without writing. When staging uploads are enabled, an eligible branch push verifies the pinned SFTP host key and creates a recovery snapshot before changing files.

## Engineering

GitHub Actions supplies the expected branch and the staging environment. Python performs the file comparison and transfer. The workflow skips superseded pushes and does not restart Minecraft.

## Outcome

The staging test verified a recovery snapshot and one changed file. Production-wide synchronization and automatic restarts are outside this project’s scope.
