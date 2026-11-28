import { NextRequest, NextResponse } from 'next/server'
import {
  getOrCreateSession,
  saveSession,
  appendMessage,
  getConversationHistory,
  clearConversation,
  updateRollingSummary,
  StoredChatMessage
} from '@/lib/chat/memory-store'
import { resolveContextualReferences, detectTopicDomain } from '@/lib/chat/context-engine'
import { retrieveKnowledge } from '@/lib/chat/rag-engine'
import { generateChatResponse } from '@/lib/chat/reasoning-engine'

export const dynamic = 'force-dynamic'

/**
 * POST /api/chat
 * Handles conversational queries with context assembly, multimodal attachments, RAG, and optional SSE streaming
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      message = '',
      conversationId,
      stream = false,
      attachments = [],
      files = []
    } = body

    const trimmedMessage = typeof message === 'string' ? message.trim() : ''

    // Allow empty text if image or file attachments are provided
    const effectiveMessage =
      trimmedMessage ||
      (attachments.length > 0
        ? `Please evaluate the attached architecture screenshot (${attachments.map((a: any) => a.file_name || 'image').join(', ')}) and provide systems engineering recommendations.`
        : files.length > 0
        ? `Please analyze the attached technical document (${files.map((f: any) => f.file_name || 'document').join(', ')}) and provide architecture sizing.`
        : '')

    if (!effectiveMessage) {
      return NextResponse.json(
        { error: 'Message text or attachment is required.' },
        { status: 400 }
      )
    }

    // 1. Retrieve or initialize session state
    const session = await getOrCreateSession(conversationId)

    // 2. Fetch recent message history (last 10 turns)
    const history = await getConversationHistory(session.conversationId, 10)
    const lastBotMessage = history.filter((h) => h.sender === 'assistant').pop()?.text

    // 3. Resolve pronoun references and identify active topic
    const resolvedTurn = resolveContextualReferences(effectiveMessage, session, lastBotMessage)

    // 4. Update session metadata
    if (!session.topicsDiscussed.includes(resolvedTurn.activeTopic)) {
      session.topicsDiscussed.push(resolvedTurn.activeTopic)
    }
    session.currentTaskStage = resolvedTurn.taskStage
    session.turnCount += 1

    if (resolvedTurn.taskStage === 'consultation_seeking') {
      session.consultationIntentDetected = true
    }

    // 5. Retrieve grounded knowledge from TRUSTGRID.AI corpus
    const retrieval = retrieveKnowledge(resolvedTurn, 3)

    // 6. Record user message in memory
    const userMessageRecord: StoredChatMessage = {
      id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      sender: 'user',
      text: effectiveMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      topics: [resolvedTurn.activeTopic]
    }
    await appendMessage(session.conversationId, userMessageRecord)

    // 7. Generate grounded reasoning response (with multimodal attachments)
    const botResponse = await generateChatResponse(
      resolvedTurn,
      session,
      retrieval,
      [...history, userMessageRecord],
      attachments
    )

    // 8. Record assistant message in memory
    const botMessageRecord: StoredChatMessage = {
      id: `bot_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      sender: 'assistant',
      text: botResponse.text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      offeringTag: botResponse.offeringTag,
      pageLink: botResponse.pageLink,
      suggestedFollowUps: botResponse.suggestedFollowUps,
      isLeadPrompt: botResponse.isLeadPrompt
    }
    await appendMessage(session.conversationId, botMessageRecord)

    // 9. Update rolling summary for long chats & persist session
    updateRollingSummary(session, [...history, userMessageRecord, botMessageRecord])
    await saveSession(session)

    // Standardized action pills for front-end clients
    const standardActions = [
      { label: '📅 Book 45-Min Consultation', action: 'BOOKING_PORTAL', href: '/book' },
      { label: '💬 WhatsApp Escalation', action: 'WHATSAPP_ESCALATION', href: '/whatsapp' },
      { label: '📋 Request Architecture Sizing Quote', action: 'REQUEST_QUOTE' }
    ]

    // 10. Handle Streaming (SSE) or JSON response
    if (stream) {
      const encoder = new TextEncoder()
      const readableStream = new ReadableStream({
        async start(controller) {
          const words = botResponse.text.split(' ')
          for (let i = 0; i < words.length; i += 3) {
            const chunk = words.slice(i, i + 3).join(' ') + (i + 3 < words.length ? ' ' : '')
            controller.enqueue(
              encoder.encode(`data: ${JSON.stringify({ type: 'delta', content: chunk })}\n\n`)
            )
            await new Promise((r) => setTimeout(r, 20))
          }

          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({
                type: 'done',
                conversationId: session.conversationId,
                reply: botResponse.text,
                offeringTag: botResponse.offeringTag,
                pageLink: botResponse.pageLink,
                suggestedFollowUps: botResponse.suggestedFollowUps,
                isLeadPrompt: botResponse.isLeadPrompt,
                cta: botResponse.cta,
                actions: standardActions,
                session: {
                  turnCount: session.turnCount,
                  activeTopic: resolvedTurn.activeTopic,
                  taskStage: resolvedTurn.taskStage
                }
              })}\n\n`
            )
          )
          controller.close()
        }
      })

      return new Response(readableStream, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache, no-transform',
          Connection: 'keep-alive'
        }
      })
    }

    // Default JSON Response (Both 'reply' and 'message.text' populated)
    return NextResponse.json({
      success: true,
      reply: botResponse.text,
      conversationId: session.conversationId,
      message: botMessageRecord,
      offeringTag: botResponse.offeringTag,
      pageLink: botResponse.pageLink,
      suggestedFollowUps: botResponse.suggestedFollowUps,
      isLeadPrompt: botResponse.isLeadPrompt,
      cta: botResponse.cta,
      actions: standardActions,
      session: {
        turnCount: session.turnCount,
        activeTopic: resolvedTurn.activeTopic,
        taskStage: resolvedTurn.taskStage,
        topicsDiscussed: session.topicsDiscussed
      }
    })
  } catch (error: any) {
    console.error('[API /api/chat Error]', error)
    return NextResponse.json(
      {
        error: 'Failed to process conversational request.',
        details: error?.message || 'Internal server error'
      },
      { status: 500 }
    )
  }
}

/**
 * GET /api/chat?conversationId=...
 * Restores conversation history and session metadata
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const conversationId = searchParams.get('conversationId')

    if (!conversationId) {
      return NextResponse.json(
        { error: 'conversationId parameter is required.' },
        { status: 400 }
      )
    }

    const session = await getOrCreateSession(conversationId)
    const messages = await getConversationHistory(conversationId, 50)

    return NextResponse.json({
      success: true,
      conversationId,
      session: {
        topicsDiscussed: session.topicsDiscussed,
        turnCount: session.turnCount,
        taskStage: session.currentTaskStage,
        rollingSummary: session.rollingSummary
      },
      messages
    })
  } catch (error: any) {
    console.error('[API /api/chat GET Error]', error)
    return NextResponse.json(
      { error: 'Failed to retrieve session.', details: error?.message },
      { status: 500 }
    )
  }
}

/**
 * DELETE /api/chat?conversationId=...
 * Resets / clears conversational session
 */
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const conversationId = searchParams.get('conversationId')

    if (!conversationId) {
      return NextResponse.json(
        { error: 'conversationId parameter is required.' },
        { status: 400 }
      )
    }

    await clearConversation(conversationId)
    return NextResponse.json({
      success: true,
      message: 'Conversation history and session state successfully cleared.'
    })
  } catch (error: any) {
    console.error('[API /api/chat DELETE Error]', error)
    return NextResponse.json(
      { error: 'Failed to clear session.', details: error?.message },
      { status: 500 }
    )
  }
}
