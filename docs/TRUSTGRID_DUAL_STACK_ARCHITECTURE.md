# TRUSTGRID.AI — Dual-Stack Architecture Specification

This architecture document defines the exact separation of concerns and operational integration between **Vercel** and **Supabase** for TRUSTGRID.AI.

```
┌───────────────────────────────────────────────┐   ┌───────────────────────────────────────────────┐
│ Vercel                                        │   │ Supabase                                      │
│ ───────────────────────────────────────────── │   │ ───────────────────────────────────────────── │
│ • Security controller                         │   │ • Edge Functions                              │
│ • Token issuing                               │   │ • Redis controller                            │
│ • Session management                          │   │ • Agents                                      │
│ • User authentication                         │   │ • Business logic                              │
│                                               │   │ • Backend APIs                                │
└───────────────────────────────────────────────┘   └───────────────────────────────────────────────┘
```

---

## 1. Vercel Component Specifications

### A. Security Controller
- **Runtime**: Vercel Edge Runtime (`middleware.ts`) & `lib/auth/security-controller.ts`.
- **Responsibilities**:
  - Injects enterprise HTTP security headers:
    - `Content-Security-Policy`: strict directives allowing trusted domains (GTM, Clarity, GA4, Supabase, Google Apps Script).
    - `Strict-Transport-Security`: `max-age=63072000; includeSubDomains; preload`.
    - `X-Frame-Options: SAMEORIGIN` & `X-Content-Type-Options: nosniff`.
    - `Referrer-Policy: strict-origin-when-cross-origin`.
    - `Permissions-Policy: camera=(self), microphone=(self), geolocation=(self)` (allows voice notes on Aegis AI desk).
  - Rate Limiting: Sliding window rate limiter rejecting abusive requests (`HTTP 429`).
  - Honeypot Anti-Spam Gate: Rejects automated scrapers silently without alerting attackers.
  - Malicious User-Agent inspection (blocking `sqlmap`, `nikto`, `acunetix`, `dirbuster`).

### B. Token Issuing
- **Implementation**: `lib/auth/token-controller.ts` & `/api/auth/token`.
- **Mechanism**: Zero-dependency Web Crypto HMAC-SHA256 signing.
- **Token Types**:
  1. `ClientSessionToken`: 24-hour anonymous visitor token with `read:public` & `write:telemetry` scopes.
  2. `AuthUserToken`: 7-day cryptographic operator token carrying verified role claims (`admin`, `architect`, `sales_engineer`, `viewer`).
  3. `WebhookToken`: External partner & webhook token.
- **Endpoints**:
  - `POST https://trustgrid.ai/api/auth/token`: Issues signed JWT.
  - `GET https://trustgrid.ai/api/auth/token`: Verifies token signature and expiration.

### C. Session Management
- **Implementation**: `lib/auth/session-controller.ts` & `/api/auth/session`.
- **Mechanism**:
  - Automatically provisions and rotates `tg_session_id` (48-hour active session) and `tg_visitor_id` (1-year persistent visitor) cookies with `HttpOnly; SameSite=Lax; Secure`.
  - Injects correlation headers `x-tg-session-id` and `x-tg-visitor-id` across downstream microservices.
  - IP masking for GDPR compliance (`maskIpAddress`).
- **Endpoints**:
  - `GET https://trustgrid.ai/api/auth/session`: Reads current session context and geolocation.
  - `POST https://trustgrid.ai/api/auth/session`: Renews or starts a session.
  - `DELETE https://trustgrid.ai/api/auth/session`: Terminates session.

### D. User Authentication
- **Implementation**: `lib/auth/auth-controller.ts` & `/api/auth/*`.
- **Login UI**: `/auth/login` (and alias `/login`).
- **Endpoints**:
  - `POST https://trustgrid.ai/api/auth/login`: Authenticates credentials and sets HTTP-only `tg_auth_token` cookie.
  - `POST https://trustgrid.ai/api/auth/logout`: Clears authentication session.
  - `GET https://trustgrid.ai/api/auth/me`: Resolves current user role and permissions.

---

## 2. Supabase Component Specifications

### A. Edge Functions
- **Runtime**: Supabase Deno Edge Runtime (`verify_jwt: false` for direct client access).
- **Base URL**: `https://ndalgvpvpzwrqoikkpyb.supabase.co/functions/v1/`
- **Active Edge Functions**:
  1. **`chat-architect-agent`**: https://ndalgvpvpzwrqoikkpyb.supabase.co/functions/v1/chat-architect-agent
  2. **`lead-intake-agent`**: https://ndalgvpvpzwrqoikkpyb.supabase.co/functions/v1/lead-intake-agent
  3. **`calendar-booking-agent`**: https://ndalgvpvpzwrqoikkpyb.supabase.co/functions/v1/calendar-booking-agent
  4. **`analytics-intel-agent`**: https://ndalgvpvpzwrqoikkpyb.supabase.co/functions/v1/analytics-intel-agent
  5. **`linkedin-publisher-agent`**: https://ndalgvpvpzwrqoikkpyb.supabase.co/functions/v1/linkedin-publisher-agent

### B. Redis Controller
- **Implementation**: `lib/services/redis-controller.ts` & `lib/redis.ts`.
- **Connected Cluster**: Redis Cloud (`REDIS_URL`).
- **Features**:
  - `tg:session:*`: Ultra-low-latency session cache.
  - `tg:active_visitors`: Sorted-set real-time active visitor tracking.
  - `tg:rl:*`: Distributed rate-limit token bucket.
  - `tg:chat:*`: Live conversation memory buffer with 24-hour TTL.
  - Automatic graceful in-memory fallback on transient network drops.

### C. Agents (Autonomous Intelligence)
- **Implementation**: `lib/agents/index.ts` & Supabase micro-agents.
- **Roster**:
  - **Aegis AI Architect**: Principal Systems & GPU Infrastructure advisor with multi-modal voice & WebP diagram reasoning.
  - **Lead Intake Agent**: Ingestion, qualification scoring, honeypot elimination, and priority routing.
  - **Calendar Booking Agent**: Availability scheduling and double-booking prevention.
  - **Analytics Intelligence Agent**: Behavioral telemetry aggregation and daily traffic rollups.
  - **LinkedIn Publisher Agent**: B2B publishing and social engagement metrics.

### D. Business Logic
- **Implementation**: `lib/services/lead-orchestrator.ts`, `lib/services/supabase-leads.ts`.
- **Capabilities**:
  - Real-time dual-write: Supabase PostgreSQL + Google Sheets #1 (`1z2kBM_90kYX_MXWknlQ7UHnsBms4EQ9p6aXukUBHYT0`).
  - Automated Jira Cloud ticket creation: project `DFX`, issue type `Lead_Record`, and 7-step SLA follow-up subtasks.
  - Multi-channel alerts: Telegram bot alerts + WhatsApp direct helpline integration (`+91 95130 88612`).
  - Guaranteed SLA: `< 2-Hour Architect Callback`.

### E. Backend APIs
- **Base Endpoint**: `https://ndalgvpvpzwrqoikkpyb.supabase.co/rest/v1/`
- **Active Sheet Tables**: 31 tables verified with **7,531+ active records**:
  - `live_traffic_events` (2,593 rows)
  - `consulting_sessions` (2,406 rows)
  - `cta_clicks` (949 rows)
  - `analytics_events` (655 rows)
  - `page_views` (426 rows)
  - `sessions` (298 rows)
  - `archived_test_leads` (37 rows)
  - `leads` (20 rows)
  - `form_submissions` (20 rows)
- **CRM Tables Migration Script**: `supabase/TRUSTGRID_AI_COMPLETE_SUPABASE_SETUP.sql`.

---

## 3. Simplified Primary URLs & Direct Links

| User Action | Simplified Canonical URL | Vercel Live Preview URL | Underlying Engine |
| :--- | :--- | :--- | :--- |
| **Session Booking** | **[`https://trustgrid.ai/book`](https://trustgrid.ai/book)** | https://trustgridnew.vercel.app/book | Vercel Session Controller + Supabase `session_bookings` |
| **Quick Forms Portal** | **[`https://trustgrid.ai/forms`](https://trustgrid.ai/forms)** | https://trustgridnew.vercel.app/forms | Vercel Security Controller + Supabase `form_submissions` + Google Sheets |
| **Aegis AI Chat Desk** | **[`https://trustgrid.ai/chat`](https://trustgrid.ai/chat)** | https://trustgridnew.vercel.app/chat | Vercel Edge + Supabase `chat_sessions` + Redis Memory |
| **Operator Login** | **[`https://trustgrid.ai/login`](https://trustgrid.ai/login)** | https://trustgridnew.vercel.app/login | Vercel Token Issuing & User Authentication (`/auth/login`) |
| **Architecture Telemetry** | **[`https://trustgrid.ai/api/architecture`](https://trustgrid.ai/api/architecture)** | https://trustgridnew.vercel.app/api/architecture | Dual-Stack Real-time Health Telemetry |
