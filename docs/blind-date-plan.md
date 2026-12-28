# International blind dates

Planning document for a separate web app. TwoStrangers.social/chat inspires the short path to a conversation. Use original branding and design.

## Core requirements

- Match two strangers of opposite declared genders from different countries. Never relax either condition when the queue is empty. Allow cancel and show honest waiting status.
- Live one-to-one text only. No photos, files, voice, video, chat archive or replay.
- Hide countries until both agree to reveal in this match. Declining leaves the chat open. Never send hidden country values to the other browser before consent.
- Either person can skip immediately. End the old room, clear both screens, reset consent and let users find another partner. Disconnect ends the session.

## Proposed launch checklist

- Mobile-first guest flow with adult age assurance, gender and country selection, Start, typing indicator, Send, Reveal, Next, Block and Report. No public profiles or mandatory signup.
- Decide whether country means nationality or residence. Default to self-declared country and explain it is unverified. Do not infer nationality from IP.
- Do not save messages in databases, logs, traces, analytics, browser storage or backups. Clear in-memory UI on exit. Explain screenshots remain possible. Default to metadata-only reports. Require separate disclosure and consent before accepting report excerpts.
- Plan guest blocking, abuse review, spam limits, ban evasion controls, safety contacts, retention deadlines and privacy/legal review for each launch country. Test with adults before public launch.

## Proposed stack and tests

- React, TypeScript and Vite client. Elixir/Phoenix Channels over secure WebSockets. Start in one region with an in-memory matchmaking process. Keep messages off the database path.
- Use expiring guest credentials and server-authorized room membership. Atomically reserve both participants. Reject duplicate joins and stale events after skips. Expire abandoned queue entries with heartbeats.
- Before adding app nodes, use a shared match coordinator or atomic Redis operations for queue claims with expiry. Use clustered Phoenix PubSub for live routing. Keep message bodies out of Redis storage. PostgreSQL for operational records such as bans, reports and paid entitlements.
- Test simultaneous skips, stale reveals, disconnects, uneven queues, duplicate tabs, worker failure, reconnect storms and privacy leakage. Load-test 1k, 5k and 10k concurrent sockets with realistic chat and skip rates. Measure p95 delivery latency, errors, memory, CPU and queue waits by matching pool. These are test targets, not capacity claims.

## Optional after launch

Keep basic matching and reveal free. Test paid country preferences only with sufficient availability and without revealing hidden countries by implication. Consider translation, themes, ad-free passes, donations or ads between sessions. No pricing approved. Country guessing, icebreakers, mutual likes and timers remain optional. No brand chosen.
