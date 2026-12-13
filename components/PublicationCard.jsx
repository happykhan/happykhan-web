'use client'

import { useId, useState } from 'react'
import { cleanBibtexText } from '@/lib/bibtex-text.mjs'
import styles from './Publications.module.css'

// Convert LaTeX accent macros to Unicode characters
function convertLatexAccents(text) {
  if (!text) return ''
  let result = String(text)
  
  // Accent mappings: LaTeX accent command -> Unicode combining character
  const accents = {
    "'": '\u0301',  // acute: á
    '`': '\u0300',  // grave: à
    '^': '\u0302',  // circumflex: â
    '"': '\u0308',  // diaeresis/umlaut: ä
    '~': '\u0303',  // tilde: ñ
    '=': '\u0304',  // macron: ā
    '.': '\u0307',  // dot above: ż
    'u': '\u0306',  // breve: ă
    'v': '\u030C',  // caron: č
    'H': '\u030B',  // double acute: ő
    'c': '\u0327',  // cedilla: ç
    'd': '\u0323',  // dot below: ḍ
    'b': '\u0331',  // bar below: ḇ
    'k': '\u0328',  // ogonek: ą
  }
  
  // Pattern 1: {\'o} - braces around the whole thing
  Object.entries(accents).forEach(([cmd, combining]) => {
    const regex = new RegExp(`\\{\\\\${cmd.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([A-Za-z])\\}`, 'g')
    result = result.replace(regex, (_, letter) => letter + combining)
  })
  
  // Pattern 2: \'{o} - braces around the letter
  Object.entries(accents).forEach(([cmd, combining]) => {
    const regex = new RegExp(`\\\\${cmd.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\{([A-Za-z])\\}`, 'g')
    result = result.replace(regex, (_, letter) => letter + combining)
  })
  
  // Pattern 3: \'o - no braces (space or non-letter after)
  Object.entries(accents).forEach(([cmd, combining]) => {
    const regex = new RegExp(`\\\\${cmd.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([A-Za-z])`, 'g')
    result = result.replace(regex, (_, letter) => letter + combining)
  })
  
  // Special characters that are full replacements (not combining)
  const specials = {
    '\\ss': 'ß',
    '\\ae': 'æ', '\\AE': 'Æ',
    '\\oe': 'œ', '\\OE': 'Œ',
    '\\aa': 'å', '\\AA': 'Å',
    '\\o': 'ø', '\\O': 'Ø',
    '\\l': 'ł', '\\L': 'Ł',
  }
  
  Object.entries(specials).forEach(([latex, unicode]) => {
    result = result.replace(new RegExp(latex.replace(/\\/g, '\\\\'), 'g'), unicode)
  })
  
  // Normalize to composed form (NFC) so combining marks become single characters
  try {
    result = result.normalize('NFC')
  } catch (_) {
    // Ignore if normalize not supported
  }
  
  return result
}

// Minimal normalization that keeps braces and \emph/\textit/\textbf intact for rich rendering
function normalizeLatexBasic(text) {
  if (!text) return ''
  let result = String(text)
  
  // First convert accents to Unicode
  result = convertLatexAccents(result)
  
  // Then handle basic escapes
  return result
    .replace(/\\%/g, '%')
    .replace(/\\&/g, '&')
    .replace(/\\textasciitilde/g, '~')
    .replace(/\\textasciicircum/g, '^')
    .replace(/\\textgreater/g, '>')
    .replace(/\\textless/g, '<')
    .replace(/\\mkern\d+mu/g, '')
}

// Parse LaTeX formatting (\\emph, \\textit -> <em>; \\textbf -> <strong>; $...$ -> math) into React nodes
function renderLatexRich(text) {
  const input = normalizeLatexBasic(text)
  const nodes = []
  let i = 0

  const pushText = (t) => {
    if (!t) return
    const plain = t
      .replace(/[{}]/g, '')
      .replace(/\\(?!emph|textit|textbf)[a-zA-Z]+/g, '') // remove other commands
    if (plain) nodes.push(plain)
  }
  
  // Greek letters and common math symbols
  const mathSymbols = {
    '\\pi': 'π', '\\Pi': 'Π',
    '\\alpha': 'α', '\\beta': 'β', '\\gamma': 'γ', '\\delta': 'δ',
    '\\epsilon': 'ε', '\\theta': 'θ', '\\lambda': 'λ', '\\mu': 'μ',
    '\\sigma': 'σ', '\\Sigma': 'Σ', '\\omega': 'ω', '\\Omega': 'Ω',
    '\\infty': '∞', '\\pm': '±', '\\times': '×', '\\div': '÷',
    '\\leq': '≤', '\\geq': '≥', '\\neq': '≠', '\\approx': '≈'
  }

  const consumeGroup = (str, start) => {
    // start points to first '{'
    let depth = 0
    for (let j = start; j < str.length; j++) {
      const ch = str[j]
      if (ch === '{') depth++
      else if (ch === '}') {
        depth--
        if (depth === 0) return j
      }
    }
    return -1
  }

  const macros = [
    { name: '\\emph{', tag: 'em' },
    { name: '\\textit{', tag: 'em' },
    { name: '\\textbf{', tag: 'strong' }
  ]

  while (i < input.length) {
    if (input[i] === '{' || input[i] === '}') { i++; continue }
    
    // Handle inline math: $...$
    if (input[i] === '$') {
      const end = input.indexOf('$', i + 1)
      if (end !== -1) {
        pushText(input.slice(0, i))
        let mathContent = input.slice(i + 1, end)
        // Handle escaped characters in math mode
        mathContent = mathContent.replace(/\\%/g, '%')
        // Replace LaTeX math symbols with Unicode
        Object.entries(mathSymbols).forEach(([latex, unicode]) => {
          mathContent = mathContent.replace(new RegExp(latex.replace(/\\/g, '\\\\'), 'g'), unicode)
        })
        nodes.push(<span key={`math-${i}`} style={{ fontStyle: 'italic' }}>{mathContent}</span>)
        i = end + 1
        continue
      }
    }

    // Support an extra opening brace before macro e.g. {\\emph{...}}
    let startIdx = i
    let bracePrefix = false
    const startsWithAny = (idx) => macros.some(m => input.startsWith(m.name, idx))
    if (input[startIdx] === '{' && startsWithAny(startIdx + 1)) {
      bracePrefix = true
      startIdx += 1
    }

    const macro = macros.find(m => input.startsWith(m.name, startIdx))
    if (macro) {
      pushText(input.slice(i, startIdx))
      const groupStart = startIdx + macro.name.length - 1 // points at '{'
      const end = consumeGroup(input, groupStart)
      if (end !== -1) {
        const inner = input.slice(groupStart + 1, end)
        const children = renderLatexRich(inner)
        nodes.push(
          macro.tag === 'em' ? <em key={`em-${i}`}>{children}</em> : <strong key={`st-${i}`}>{children}</strong>
        )
        i = end + (bracePrefix && input[end + 1] === '}' ? 2 : 1)
        continue
      }
    }

    // no macro here, collect until next special token
    let j = i
    while (
      j < input.length &&
      input[j] !== '{' &&
      input[j] !== '}' &&
      input[j] !== '$' &&
      !startsWithAny(j) &&
      !(input[j] === '{' && startsWithAny(j + 1))
    ) {
      j++
    }
    pushText(input.slice(i, j))
    i = j
  }

  return nodes.length ? nodes : [input.replace(/[{}$]/g, '')]
}

// Helper function to format author names: "Lastname, Firstname" -> "F. Lastname"
function formatAuthorName(authorString) {
  // Remove curly braces from names like {Al-Jawabreh}
  const cleaned = authorString.replace(/[{}]/g, '').trim()
  
  // Split by comma: "Lastname, Firstname Middlename"
  const parts = cleaned.split(',').map(p => p.trim())
  
  if (parts.length < 2) {
    // No comma, just return as-is
    return cleaned
  }
  
  const lastname = parts[0]
  const firstnames = parts[1]
  
  // Extract initials from first and middle names (condensed, no periods)
  const initials = firstnames
    .split(/[\s-]+/)
    .filter(name => name.length > 0)
    .map(name => name[0].toUpperCase())
    .join('')
  
  return `${initials} ${lastname}`
}

// Format full author list from BibTeX format
function formatAuthorList(authorString) {
  if (!authorString) return 'Unknown'
  
  // Split by " and " to get individual authors
  const authors = authorString.split(' and ')
  
  return authors.map(formatAuthorName).join(', ')
}

export default function PublicationCard({
  title,
  author,
  journal,
  publisher,
  volume,
  number,
  pages,
  abstract,
  pmid,
  doi,
  pdfHref,
  keywords,
}) {
  const detailsId = useId()
  const [expanded, setExpanded] = useState(false)

  const authors = author?.split(' and ') ?? []
  const firstAuthor = cleanBibtexText(authors[0]?.split(',')[0]) || 'Unknown'
  const byline = authors.length > 1 ? `${firstAuthor} et al.` : firstAuthor
  const venue = cleanBibtexText(journal) || cleanBibtexText(publisher)
  const issue = [volume, number].filter(Boolean).join(':')
  const sourceDetails = [venue, issue, pages?.replace('--', '–')].filter(Boolean).join(' ')
  const isPreprint = /^(medRxiv|bioRxiv|VeriXiv)\b/i.test(venue) || /^10\.1101\/\d+([.]|$)/.test(doi ?? '')
  const doiLink = doi ? `https://doi.org/${doi}` : null
  const pubmedLink = pmid ? `https://pubmed.ncbi.nlm.nih.gov/${pmid}` : null
  const paperLink = doiLink || pubmedLink || pdfHref
  const hasDetails = abstract || keywords || (doiLink && pubmedLink)
  const displayTitle = title ? renderLatexRich(title) : 'Untitled'

  return (
    <article className={styles.row}>
      <div>
        <h3>
          {paperLink
            ? <a href={paperLink} target="_blank" rel="noopener noreferrer">{displayTitle}</a>
            : displayTitle}
        </h3>
        <p className={styles.meta}>
          {byline}
          {sourceDetails && <> · {sourceDetails}</>}
          {isPreprint && <span className={styles.preprint}>Preprint</span>}
        </p>
      </div>
      {(hasDetails || pdfHref) && (
        <div className={styles.actions}>
          {hasDetails && (
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={detailsId}
              onClick={() => setExpanded(value => !value)}
            >
              {abstract ? 'Abstract' : 'Details'}
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m4 6 4 4 4-4" />
              </svg>
            </button>
          )}
          {pdfHref && <a href={pdfHref} target="_blank" rel="noopener noreferrer">PDF</a>}
        </div>
      )}
      {hasDetails && (
        <div id={detailsId} className={styles.abstract} hidden={!expanded}>
          <p><strong>Authors</strong></p>
          <p>{renderLatexRich(formatAuthorList(author))}</p>
          {abstract && (
            <>
              <p><strong>Abstract</strong></p>
              <p>{renderLatexRich(abstract)}</p>
            </>
          )}
          {keywords && <p><strong>Keywords</strong> {cleanBibtexText(keywords)}</p>}
          {doiLink && <p><strong>DOI</strong> <a href={doiLink} target="_blank" rel="noopener noreferrer">{doi}</a></p>}
          {pubmedLink && <p><a href={pubmedLink} target="_blank" rel="noopener noreferrer">PubMed</a></p>}
        </div>
      )}
    </article>
  )
}
