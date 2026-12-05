# Next.js backend setup

*Automatically synced with your [v0.dev](https://v0.dev) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/thequadriviums-projects/v0-next-js-backend-setup)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.dev-black?style=for-the-badge)](https://v0.dev/chat/projects/bSTBcRVo5X3)

## Overview

This repository will stay in sync with your deployed chats on [v0.dev](https://v0.dev).
Any changes you make to your deployed app will be automatically pushed to this repository from [v0.dev](https://v0.dev).

## Deployment

Your project is live at:

**[https://vercel.com/thequadriviums-projects/v0-next-js-backend-setup](https://vercel.com/thequadriviums-projects/v0-next-js-backend-setup)**

## Build your app

Continue building your app on:

**[https://v0.dev/chat/projects/bSTBcRVo5X3](https://v0.dev/chat/projects/bSTBcRVo5X3)**

## How It Works

1. Create and modify your project using [v0.dev](https://v0.dev)
2. Deploy your chats from the v0 interface
3. Changes are automatically pushed to this repository
4. Vercel deploys the latest version from this repository

## Local authentication configuration

Copy `.env.example` to `.env.local`. Set the server-only `JWT_SECRET` to a
cryptographically random signing secret of at least 32 bytes, for example the
output of `openssl rand -hex 32`. Do not commit it or put it in a
`NEXT_PUBLIC_*` variable. In a deployment use the same secret across instances
and configure it in the deployment's private environment. Authentication cannot
issue or accept tokens without this configuration. Replacing a previous signing
secret invalidates tokens from the previous deployment; users must sign in again.

The bundled sign-in and registration handlers are demonstrations, not a
production identity service. They are available only under `pnpm dev`. A
production build does not expose demo sign-in or registration, even when
`JWT_SECRET` is configured. Connect a real identity provider before offering
authentication in production.
