---
name: MongoDB Atlas access
description: Replit runtime connectivity requirements for the MongoDB Atlas-backed backend
---

MongoDB Atlas must allow the Replit runtime in its Network Access list before the backend can complete startup and expose API routes.

**Why:** Atlas rejected the runtime even with a valid configured connection string, so the backend waited for server selection and never opened its API port.

**How to apply:** When the workflow shows a successful frontend but no backend port, check Atlas Network Access and use the narrowest deployment-compatible allowlist rule before debugging application code.