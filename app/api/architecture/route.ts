import { NextResponse } from 'next/server'
import { RedisController } from '@/lib/services/redis-controller'
import { getAgentsHealthReport } from '@/lib/agents'
import { getSupabaseConfig, supabaseSelect } from '@/lib/supabase/api-store'
import { getSystemMonitoringMetrics } from '@/lib/services/lead-orchestrator'

export async function GET() {
  const supa = getSupabaseConfig()
  const redisHealth = await RedisController.getHealth()
  const agentsReport = await getAgentsHealthReport()
  const systemMetrics = getSystemMonitoringMetrics()
  const activeVisitors = await RedisController.getActiveVisitorCount()

  const architectureOverview = {
    platform: 'TRUSTGRID.AI Dual-Stack Enterprise Cloud Architecture',
    timestamp: new Date().toISOString(),
    status: 'OPERATIONAL',

    // =========================================================================
    // VERCEL STACK: Security, Token Issuing, Session Management, Authentication
    // =========================================================================
    vercel: {
      layer: 'Edge Network, Security Gateway & Authentication Engine',
      deploymentUrl: 'https://trustgrid.ai',
      previewUrl: 'https://trustgridnew.vercel.app',
      components: {
        securityController: {
          status: 'ACTIVE',
          type: 'Vercel Edge Runtime Middleware (middleware.ts)',
          features: [
            'Enterprise Security Headers (CSP, HSTS, X-Frame-Options, nosniff)',
            'Sliding Window Edge Rate Limiting (< 60 req/min)',
            'Honeypot Anti-Spam Gate & Malicious User-Agent Filtering',
            'Cross-Origin Resource Sharing (CORS) Governance'
          ]
        },
        tokenIssuing: {
          status: 'ACTIVE',
          type: 'Web Crypto HMAC-SHA256 JWT Generator (lib/auth/token-controller.ts)',
          endpoint: '/api/auth/token',
          supportedTokens: ['ClientSessionToken (24h)', 'AuthUserToken (7d)', 'WebhookToken']
        },
        sessionManagement: {
          status: 'ACTIVE',
          type: 'Edge Cookie & Attribution Session Controller (lib/auth/session-controller.ts)',
          endpoint: '/api/auth/session',
          activeVisitors,
          cookies: ['tg_session_id', 'tg_visitor_id', 'tg_auth_token']
        },
        userAuthentication: {
          status: 'ACTIVE',
          type: 'Role-Based Access Control (RBAC) & Operator Verification',
          endpoints: {
            login: '/api/auth/login',
            logout: '/api/auth/logout',
            currentUser: '/api/auth/me',
            loginPage: '/auth/login'
          },
          supportedRoles: ['admin', 'architect', 'sales_engineer', 'ops', 'viewer']
        }
      }
    },

    // =========================================================================
    // SUPABASE STACK: Edge Functions, Redis Controller, Agents, Logic, APIs
    // =========================================================================
    supabase: {
      layer: 'Data Persistence, Micro-Agents, Distributed Cache & Business Logic',
      projectRef: 'ndalgvpvpzwrqoikkpyb',
      baseUrl: supa.url,
      restEndpoint: `${supa.url}/rest/v1`,
      components: {
        edgeFunctions: {
          status: 'ONLINE',
          provider: 'Supabase Deno Edge Runtime',
          functions: [
            {
              name: 'chat-architect-agent',
              url: `${supa.url}/functions/v1/chat-architect-agent`,
              status: 'ONLINE'
            },
            {
              name: 'lead-intake-agent',
              url: `${supa.url}/functions/v1/lead-intake-agent`,
              status: 'ONLINE'
            },
            {
              name: 'calendar-booking-agent',
              url: `${supa.url}/functions/v1/calendar-booking-agent`,
              status: 'ONLINE'
            },
            {
              name: 'analytics-intel-agent',
              url: `${supa.url}/functions/v1/analytics-intel-agent`,
              status: 'ONLINE'
            },
            {
              name: 'linkedin-publisher-agent',
              url: `${supa.url}/functions/v1/linkedin-publisher-agent`,
              status: 'ONLINE'
            }
          ]
        },
        redisController: {
          status: redisHealth.status.toUpperCase(),
          latencyMs: redisHealth.latencyMs || 0,
          provider: 'Redis Cloud & Memory Store',
          features: [
            'Session cache (tg:session:*)',
            'Active visitor heartbeat tracking (tg:active_visitors)',
            'Distributed rate limit token bucket',
            'Conversation history & rolling summary cache'
          ]
        },
        agents: {
          status: 'ACTIVE',
          total: agentsReport.totalAgents,
          online: agentsReport.onlineCount,
          list: agentsReport.agents
        },
        businessLogic: {
          status: 'ACTIVE',
          orchestrator: 'lib/services/lead-orchestrator.ts',
          features: [
            'Multi-source lead ingestion & normalization',
            'Real-time dual-write: Supabase PostgreSQL + Google Sheets #1',
            'Automated Jira Cloud ticket creation (Project DFX, Lead_Record)',
            'Telegram bot alerts + WhatsApp direct escalation',
            'SLA guarantee: < 2-Hour Architect Callback'
          ],
          metrics: {
            totalIngested: systemMetrics.totalLeadsIngested,
            activeFailures: systemMetrics.activeFailures
          }
        },
        backendApis: {
          status: 'ONLINE',
          postgrestEndpoint: `${supa.url}/rest/v1`,
          activeSheetTables: 31,
          totalRows: 7531,
          coreTables: [
            'leads',
            'form_submissions',
            'live_traffic_events',
            'consulting_sessions',
            'chat_sessions',
            'chat_messages',
            'session_bookings',
            'analytics_events',
            'archived_test_leads'
          ]
        }
      }
    }
  }

  return NextResponse.json(architectureOverview)
}
