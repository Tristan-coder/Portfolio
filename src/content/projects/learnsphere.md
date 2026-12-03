---
title: "LearnSphere LMS"
subtitle: "From authoring to a certificate."
category: "Personal"
status: "Frontend demo"
year: 2026
role: "Frontend / learning workflows"
stack: ["React", "TypeScript", "IndexedDB", "Vite"]
summary: "A learning platform demo that follows a course from instructor authoring and admin approval to student enrollment, quiz retakes, and a demo certificate."
image: "/images/learnsphere.webp"
cardImage: "/images/learnsphere-card.webp"
alt: "LearnSphere student dashboard showing course progress and assessments"
mediaType: "Screenshot"
rank: 4
featured: false
repository: "https://github.com/Tristan-coder/LearnSphere-Frontend-Only"
demo: "https://learn-sphere-frontend-only.vercel.app/"
---

## Overview

A frontend learning platform for a fictional academy, with Instructor, Student, and Admin demo roles.

## What to try

Use the demo roles to publish a course, then enroll as a student and try a quiz. Retakes keep their own scores.

## Problem

Course publishing, grading, and progress must agree even after a learner retakes a quiz.

## Solution

An instructor authors a course; an administrator approves it; a student enrolls, submits a quiz, and can earn a demo certificate.

## Engineering

React and TypeScript model role-based workflows; IndexedDB records attempts, feedback, and completion. Scoring is weighted.

## Challenges & tradeoffs

Passing the quiz must unlock eligible completion without deleting failed attempts. The system has no real authentication or accreditation.

## Outcome

A browser walkthrough verified a 70% failed attempt, an 80% passing retake, retained attempt history, and a downloadable demo certificate.
