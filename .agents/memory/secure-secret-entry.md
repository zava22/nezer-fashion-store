---
name: Secure secret entry
description: Replit workspace behavior for adding sensitive runtime configuration.
---

Sensitive values supplied in a normal chat message are not saved as workspace Secrets; use the secure secret-entry flow instead.

**Why:** This prevents credentials from being treated as ordinary project input and keeps them out of agent-visible output.

**How to apply:** When a project needs a password, API key, token, or other credential, request it through the workspace secret form and verify only whether the secret exists.