'use client'

import React, { useState } from 'react'
import { Bot, User, Copy, Check, ArrowRight, Sparkles, Image as ImageIcon } from 'lucide-react'
import type { ChatMessage, ChatActionPill } from '@/src/types/chat'
import { AudioMessagePlayer } from './AudioMessagePlayer'
import { FileAttachmentCard } from './FileAttachmentCard'
import { MarkdownContent } from './MarkdownContent'

interface ChatMessageItemProps {
  message: ChatMessage
  onOpenImageLightbox: (imageUrl: string, imageName?: string | null) => void
  onActionPillClick: (pill: ChatActionPill) => void
}

export function ChatMessageItem({
  message,
  onOpenImageLightbox,
  onActionPillClick
}: ChatMessageItemProps) {
  const [copied, setCopied] = useState(false)
  const isUser = message.role === 'user'

  const handleCopyText = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(message.content).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 1800)
      })
    }
  }

  const formattedTime = new Date(message.created_at).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  })

  return (
    <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} group`}>
      <div className={`flex items-start gap-3 max-w-[94%] md:max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar */}
        <div
          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 shadow-md ${
            isUser
              ? 'bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-blue-500/20'
              : 'bg-blue-950/90 border border-blue-500/40 text-cyan-400 shadow-cyan-500/10'
          }`}
        >
          {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
        </div>

        {/* Message Bubble & Media Container */}
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-2 min-w-0 flex-1`}>
          {/* Offering / Architecture Pillar Badge */}
          {!isUser && message.offeringTag && (
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-cyan-950/60 text-cyan-300 border border-cyan-500/40 shadow-sm">
                <Sparkles className="w-3 h-3 text-cyan-400" />
                <span>{message.offeringTag}</span>
              </span>
            </div>
          )}

          {/* Image Attachments Grid (Pasted Screenshots or Uploaded Diagrams) */}
          {message.attachments && message.attachments.length > 0 && (
            <div className="flex flex-wrap gap-2.5 my-1">
              {message.attachments.map((att) => (
                <div
                  key={att.id}
                  className="relative group/img overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/90 hover:border-cyan-400 transition-all shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => onOpenImageLightbox(att.file_url, att.file_name)}
                    className="block text-left cursor-zoom-in"
                  >
                    <img
                      src={att.file_url}
                      alt={att.file_name || 'Screenshot'}
                      className="max-h-60 max-w-[280px] sm:max-w-[340px] object-cover group-hover/img:scale-[1.02] transition-transform duration-200"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-sm text-[10px] font-mono text-cyan-300 flex items-center gap-1 border border-cyan-500/30">
                      <ImageIcon className="w-3 h-3 text-cyan-400" />
                      <span>{att.file_name?.includes('pasted') ? 'Clipboard Image' : 'Architecture Diagram'}</span>
                    </div>
                    <span className="absolute bottom-2 right-2 px-2.5 py-1 rounded-md bg-black/85 backdrop-blur-sm text-[10px] font-mono text-slate-200 opacity-90 group-hover/img:opacity-100 group-hover/img:bg-blue-600 transition">
                      Click to Zoom
                    </span>
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Document File Attachments */}
          {message.files && message.files.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {message.files.map((file) => (
                <FileAttachmentCard key={file.id} file={file} isUserMessage={isUser} />
              ))}
            </div>
          )}

          {/* Voice Note Players */}
          {message.voiceMessages && message.voiceMessages.length > 0 && (
            <div className="flex flex-col gap-2">
              {message.voiceMessages.map((vm) => (
                <AudioMessagePlayer
                  key={vm.id}
                  audioUrl={vm.audio_url}
                  duration={Number(vm.duration)}
                  isUserMessage={isUser}
                />
              ))}
            </div>
          )}

          {/* Text Content Bubble */}
          {message.content && (
            <div
              className={`relative rounded-2xl px-4 py-3.5 text-sm leading-relaxed shadow-md break-words ${
                isUser
                  ? 'bg-blue-600 text-white rounded-tr-none whitespace-pre-wrap'
                  : 'bg-slate-900/95 border border-slate-800 text-slate-100 rounded-tl-none w-full'
              }`}
            >
              {isUser ? (
                message.content
              ) : (
                <MarkdownContent content={message.content} />
              )}
            </div>
          )}

          {/* Timestamp & Copy Button */}
          <div className="flex items-center gap-2 px-1 text-[10px] text-slate-500">
            <span>{formattedTime}</span>
            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-slate-200 transition cursor-pointer"
              title="Copy message text"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-400 font-medium">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Interactive Action Pills Below AI Responses */}
          {!isUser && message.actions && message.actions.length > 0 && (
            <div className="pt-1.5 flex flex-wrap gap-2">
              {message.actions.map((pill, idx) => {
                const isPrimary = pill.action === 'BOOKING_PORTAL' || pill.action === 'REQUEST_QUOTE'
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onActionPillClick(pill)}
                    className={`text-xs px-3.5 py-1.5 rounded-full transition flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer font-medium ${
                      isPrimary
                        ? 'bg-blue-600/20 text-cyan-300 border border-blue-500/50 hover:bg-blue-600 hover:text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <span>{pill.label}</span>
                    <ArrowRight className="w-3 h-3 opacity-80" />
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
