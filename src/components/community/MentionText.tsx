import { Box, Link, Typography, type TypographyProps } from '@mui/material'
import { Fragment, type ReactNode } from 'react'
import { useAuth } from '../../auth/context'
import { parseMarkdown, type Inline } from '../../lib/markdown'
import { splitMentions } from '../../lib/mentions'
import { alpha, brand } from '../../theme'

/**
 * Texto do fórum: Markdown básico (negrito, itálico, listas, links, quebras de linha) e as
 * marcações (@apelido) em destaque; a que marca você fica mais forte.
 * Nada vira HTML cru: tudo é desenhado como elementos do React.
 */
export function MentionText({ text, sx, ...rest }: { text: string } & Omit<TypographyProps, 'children'>) {
  const { user } = useAuth()
  const me = user?.username?.toLowerCase()

  const mentions = (s: string, key: string): ReactNode =>
    splitMentions(s).map((p, i) =>
      p.mention ? (
        <Box
          key={`${key}.${i}`}
          component="span"
          sx={{
            color: brand.plum,
            fontWeight: 800,
            bgcolor: alpha(brand.green, p.mention === me ? 0.32 : 0.16),
            borderRadius: '6px',
            px: 0.5,
            mx: '-1px',
          }}
        >
          {p.text}
        </Box>
      ) : (
        <Fragment key={`${key}.${i}`}>{p.text}</Fragment>
      ),
    )

  const inline = (nodes: Inline[], key: string): ReactNode =>
    nodes.map((n, i) => {
      const k = `${key}.${i}`
      switch (n.t) {
        case 'text':
          return <Fragment key={k}>{mentions(n.text, k)}</Fragment>
        case 'strong':
          return (
            <Box key={k} component="strong" sx={{ fontWeight: 800 }}>
              {inline(n.children, k)}
            </Box>
          )
        case 'em':
          return <em key={k}>{inline(n.children, k)}</em>
        case 'code':
          return (
            <Box key={k} component="code" sx={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: '0.9em', bgcolor: alpha(brand.purple, 0.08), borderRadius: '4px', px: 0.5 }}>
              {n.text}
            </Box>
          )
        case 'link':
          return (
            <Link key={k} href={n.href} target="_blank" rel="noopener noreferrer nofollow ugc" sx={{ color: brand.plum, fontWeight: 700 }}>
              {inline(n.children, k)}
            </Link>
          )
      }
    })

  const lines = (ls: Inline[][], key: string): ReactNode =>
    ls.map((l, i) => (
      <Fragment key={`${key}.${i}`}>
        {i > 0 && <br />}
        {inline(l, `${key}.${i}`)}
      </Fragment>
    ))

  return (
    <Typography component="div" {...rest} sx={[{ '& > * + *': { mt: 1 }, '& ul, & ol': { pl: 3, my: 0 }, '& li + li': { mt: 0.25 } }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {parseMarkdown(text).map((b, i) => {
        const k = String(i)
        if (b.t === 'p') return <Box key={k}>{lines(b.lines, k)}</Box>
        if (b.t === 'h')
          return (
            <Box key={k} sx={{ fontWeight: 800, fontSize: b.level === 1 ? '1.2em' : b.level === 2 ? '1.1em' : '1em' }}>
              {inline(b.children, k)}
            </Box>
          )
        const List = b.t
        return (
          <List key={k} start={b.t === 'ol' && b.start !== 1 ? b.start : undefined}>
            {b.items.map((it, j) => (
              <li key={j}>{lines(it, `${k}.${j}`)}</li>
            ))}
          </List>
        )
      })}
    </Typography>
  )
}
