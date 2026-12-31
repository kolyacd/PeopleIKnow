# Roadmap

## Phase 1 — Personal memory
iOS-first Expo app; local-first capture, verified people/relationships, interactions, reminders, a secure searchable store, export and deletion. The initial prototype has synthetic people and session-only notes. Voice transcription and structured extraction are not implemented yet.

## Phase 2 — Meaningful social interactions
Goal: take an interaction that matters on LinkedIn, Facebook, Instagram, TikTok or another network, understand its context, make it easier to respond thoughtfully, and retain the relationship history.

- First, accept a user-shared URL or user-provided text through the iOS Share extension (native integration and review required), or manually paste it. Keep a link, date, platform, person and a user-approved summary/interaction type. Do not archive full third-party posts by default.
- Match an author to an existing person only with confirmation; preserve uncertain matches and source provenance.
- Draft a thoughtful reply in the user's voice, with optional context from their prior interactions. Review/copy/open the original post for manual posting. No autonomous likes, comments, mass outreach or invented details.
- Where permitted, add opt-in official OAuth integrations for each platform. Assess current API capabilities, permissions, review requirements and terms individually; don't promise access to personal feeds, likes, direct messages or write actions. A platform without an approved read/write capability keeps the manual Share workflow.
- Store a normalized interaction: platform, URL or permitted identifier, person, timestamp, action type, optional approved note, status (draft/manual confirmation/provider confirmed). Never treat a drafted reply as a posted reply.
- Allow disconnect/revoke, selective retention and deletion, no scraping private content, no unauthorized monitoring of anybody, no storage of OAuth tokens in Git.

## Phase 3 — Your relationship map
A calm, watercolor network visualization and timeline, circles of family/friends/professional relationships, reciprocal ties, gentle reminders and multilingual greetings. Optional self-hosted sync (Laravel + PostgreSQL), encrypted local cache and explicit permissions; no friend scoring.
