'use client'

import React, { useState } from 'react'
import { Copy, Check, Terminal, ExternalLink } from 'lucide-react'

interface MarkdownContentProps {
  content: string
  className?: string
}

/**
 * Lightweight, robust Markdown and Technical Architecture renderer for Aegis Chat.
 * Supports:
 * - Markdown tables with responsive scroll and glass styling
 * - Fenced code blocks with language badge and copy button
 * - Headings (###, ##, #)
 * - Blockquotes and architecture callout banners (> [!NOTE], etc.)
 * - Unordered bullet lists and ordered numbered lists
 * - Bold (**bold**), italic (*italic*), inline code (`code`), and links ([text](url))
 */
export function MarkdownContent({ content, className = '' }: MarkdownContentProps) {
  if (!content) return null

  // Split into block elements: code blocks, tables, blockquotes, lists, paragraphs
  const blocks = parseMarkdownBlocks(content)

  return (
    <div className={`space-y-3 leading-relaxed text-sm text-slate-100 ${className}`}>
      {blocks.map((block, idx) => (
        <BlockRenderer key={idx} block={block} />
      ))}
    </div>
  )
}

type BlockType =
  | { type: 'code'; language: string; code: string }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'heading'; level: number; text: string }
  | { type: 'blockquote'; text: string; alertType?: 'note' | 'tip' | 'warning' | 'important' }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'paragraph'; text: string }

function parseMarkdownBlocks(rawText: string): BlockType[] {
  const lines = rawText.replace(/\r\n/g, '\n').split('\n')
  const blocks: BlockType[] = []

  let i = 0
  while (i < lines.length) {
    const line = lines[i]

    // 1. Code Block: ```lang ... ```
    if (line.trim().startsWith('```')) {
      const language = line.trim().replace(/^```/, '').trim() || 'bash'
      const codeLines: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i])
        i++
      }
      blocks.push({
        type: 'code',
        language,
        code: codeLines.join('\n')
      })
      i++ // Skip closing ```
      continue
    }

    // 2. Headings: #, ##, ###, ####
    const headingMatch = line.match(/^(#{1,4})\s+(.+)$/)
    if (headingMatch) {
      blocks.push({
        type: 'heading',
        level: headingMatch[1].length,
        text: headingMatch[2].trim()
      })
      i++
      continue
    }

    // 3. Markdown Table: Starts with | ... |
    if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
      const tableLines: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('|') && lines[i].trim().endsWith('|')) {
        tableLines.push(lines[i].trim())
        i++
      }

      if (tableLines.length >= 2) {
        const parseRow = (rowStr: string) =>
          rowStr
            .slice(1, -1)
            .split('|')
            .map((cell) => cell.trim())

        const headers = parseRow(tableLines[0])
        // Check if row 1 is delimiter (| :--- | :--- |)
        const isDelimiter = /^\|(\s*:?-+:?\s*\|)+$/.test(tableLines[1])
        const dataRows = (isDelimiter ? tableLines.slice(2) : tableLines.slice(1)).map(parseRow)

        blocks.push({
          type: 'table',
          headers,
          rows: dataRows
        })
        continue
      }
    }

    // 4. Blockquote / Alert: > ...
    if (line.trim().startsWith('>')) {
      const quoteLines: string[] = []
      let alertType: 'note' | 'tip' | 'warning' | 'important' | undefined

      while (i < lines.length && lines[i].trim().startsWith('>')) {
        let clean = lines[i].replace(/^>\s?/, '').trim()
        if (clean.startsWith('[!NOTE]')) {
          alertType = 'note'
          clean = clean.replace('[!NOTE]', '').trim()
        } else if (clean.startsWith('[!TIP]')) {
          alertType = 'tip'
          clean = clean.replace('[!TIP]', '').trim()
        } else if (clean.startsWith('[!WARNING]')) {
          alertType = 'warning'
          clean = clean.replace('[!WARNING]', '').trim()
        } else if (clean.startsWith('[!IMPORTANT]')) {
          alertType = 'important'
          clean = clean.replace('[!IMPORTANT]', '').trim()
        }
        if (clean) quoteLines.push(clean)
        i++
      }

      blocks.push({
        type: 'blockquote',
        text: quoteLines.join('\n'),
        alertType
      })
      continue
    }

    // 5. Unordered List: * or -
    if (/^\s*[-*•]\s+/.test(line)) {
      const listItems: string[] = []
      while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i])) {
        listItems.push(lines[i].replace(/^\s*[-*•]\s+/, '').trim())
        i++
      }
      blocks.push({
        type: 'list',
        ordered: false,
        items: listItems
      })
      continue
    }

    // 6. Ordered List: 1. or 2.
    if (/^\s*\d+\.\s+/.test(line)) {
      const listItems: string[] = []
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        listItems.push(lines[i].replace(/^\s*\d+\.\s+/, '').trim())
        i++
      }
      blocks.push({
        type: 'list',
        ordered: true,
        items: listItems
      })
      continue
    }

    // 7. Regular paragraph / text block
    if (line.trim() === '') {
      i++
      continue
    }

    const paraLines: string[] = [line]
    i++
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].match(/^#{1,4}\s+/) &&
      !lines[i].trim().startsWith('>') &&
      !/^\s*[-*•]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !(lines[i].trim().startsWith('|') && lines[i].trim().endsWith('|'))
    ) {
      paraLines.push(lines[i])
      i++
    }

    blocks.push({
      type: 'paragraph',
      text: paraLines.join('\n')
    })
  }

  return blocks
}

function BlockRenderer({ block }: { block: BlockType }) {
  if (block.type === 'code') {
    return <CodeBlock language={block.language} code={block.code} />
  }

  if (block.type === 'table') {
    return (
      <div className="my-3 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/70 shadow-md">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-900/90 text-cyan-300 font-semibold uppercase tracking-wider">
              {block.headers.map((h, idx) => (
                <th key={idx} className="px-3.5 py-2.5 font-mono text-[11px]">
                  <InlineFormatting text={h} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {block.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="hover:bg-slate-900/50 transition-colors odd:bg-slate-950 even:bg-slate-900/20"
              >
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="px-3.5 py-2 text-slate-200">
                    <InlineFormatting text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  if (block.type === 'heading') {
    if (block.level === 1) {
      return (
        <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-1.5 mt-3 text-cyan-300">
          <InlineFormatting text={block.text} />
        </h2>
      )
    }
    if (block.level === 2) {
      return (
        <h3 className="text-base font-bold text-white mt-2.5 text-cyan-300">
          <InlineFormatting text={block.text} />
        </h3>
      )
    }
    if (block.level === 3) {
      return (
        <h4 className="text-sm font-bold text-slate-100 mt-2 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <InlineFormatting text={block.text} />
        </h4>
      )
    }
    return (
      <h5 className="text-xs font-bold text-slate-300 mt-1.5 uppercase tracking-wide">
        <InlineFormatting text={block.text} />
      </h5>
    )
  }

  if (block.type === 'blockquote') {
    const alertStyles = {
      note: 'border-blue-500/50 bg-blue-950/30 text-blue-200',
      tip: 'border-emerald-500/50 bg-emerald-950/30 text-emerald-200',
      warning: 'border-amber-500/50 bg-amber-950/30 text-amber-200',
      important: 'border-cyan-500/50 bg-cyan-950/30 text-cyan-200'
    }
    const styleClass = block.alertType ? alertStyles[block.alertType] : 'border-slate-700 bg-slate-900/60 text-slate-300'

    return (
      <div className={`my-2 pl-3.5 pr-3 py-2 rounded-r-xl border-l-4 text-xs ${styleClass}`}>
        <InlineFormatting text={block.text} />
      </div>
    )
  }

  if (block.type === 'list') {
    if (block.ordered) {
      return (
        <ol className="my-2 space-y-1.5 pl-4 list-decimal marker:text-cyan-400 marker:font-mono text-slate-200 text-xs sm:text-sm">
          {block.items.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              <InlineFormatting text={item} />
            </li>
          ))}
        </ol>
      )
    }
    return (
      <ul className="my-2 space-y-1.5 pl-3 space-y-1 text-slate-200 text-xs sm:text-sm">
        {block.items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2 leading-relaxed">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-2" />
            <div className="flex-1">
              <InlineFormatting text={item} />
            </div>
          </li>
        ))}
      </ul>
    )
  }

  return (
    <p className="leading-relaxed text-slate-200 text-xs sm:text-sm">
      <InlineFormatting text={block.text} />
    </p>
  )
}

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(code).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      })
    }
  }

  return (
    <div className="my-3 rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-lg">
      <div className="flex items-center justify-between px-3.5 py-1.5 bg-slate-900 border-b border-slate-800 text-slate-400 text-xs font-mono">
        <div className="flex items-center gap-1.5 text-cyan-400 font-semibold">
          <Terminal className="w-3.5 h-3.5" />
          <span>{language.toUpperCase()}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded hover:bg-slate-800 text-slate-300 hover:text-white transition cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span className="text-[11px] text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span className="text-[11px]">Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-3.5 text-xs font-mono text-cyan-200 overflow-x-auto leading-relaxed whitespace-pre">
        <code>{code}</code>
      </pre>
    </div>
  )
}

/**
 * Handles inline formatting: **bold**, *italic*, `code`, and [text](url)
 */
function InlineFormatting({ text }: { text: string }) {
  if (!text) return null

  // Replace links, code, bold, italic
  const parts: React.ReactNode[] = []
  let remaining = text

  // Pattern matching token stream
  const tokenRegex = /(\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\))/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index))
    }

    const fullMatch = match[0]
    if (fullMatch.startsWith('**')) {
      // Bold
      parts.push(
        <strong key={match.index} className="font-semibold text-white">
          {match[2]}
        </strong>
      )
    } else if (fullMatch.startsWith('*')) {
      // Italic
      parts.push(
        <em key={match.index} className="italic text-slate-300">
          {match[3]}
        </em>
      )
    } else if (fullMatch.startsWith('`')) {
      // Inline Code
      parts.push(
        <code
          key={match.index}
          className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700/60 font-mono text-[11px] text-cyan-300"
        >
          {match[4]}
        </code>
      )
    } else if (fullMatch.startsWith('[')) {
      // Link [text](url)
      const linkText = match[5]
      const linkUrl = match[6]
      const isInternal = linkUrl.startsWith('/') || linkUrl.startsWith('#')
      parts.push(
        <a
          key={match.index}
          href={linkUrl}
          target={isInternal ? '_self' : '_blank'}
          rel={isInternal ? undefined : 'noopener noreferrer'}
          className="inline-flex items-center gap-0.5 text-cyan-400 hover:text-cyan-300 underline underline-offset-2 transition font-medium"
        >
          <span>{linkText}</span>
          {!isInternal && <ExternalLink className="w-2.5 h-2.5 ml-0.5" />}
        </a>
      )
    }

    lastIndex = match.index + fullMatch.length
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex))
  }

  return <>{parts.length > 0 ? parts : text}</>
}
