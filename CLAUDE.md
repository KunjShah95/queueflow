@AGENTS.md

# QueueFlow AI

Queue intelligence platform built with Next.js 16 App Router.

## Quick Reference

- **Start dev**: `npm run dev` (port 3001)
- **Build**: `npm run build` (35 static pages)
- **Test**: `npm test` (98 tests, 11 files)
- **Lint**: `npm run lint`

## Architecture

Server/page.tsx → Client/Content.tsx pattern throughout. All interactive pages are client components with `"use client"`. See AGENTS.md for detailed conventions.

## Login

Demo credentials: `admin@queueflow.ai` / `admin123`
