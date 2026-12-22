import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { readFileSync } from 'node:fs'

/** Fora de produção, pede aos buscadores para não indexar (staging não pode aparecer no Google). */
function noindexOutsideProduction(mode: string): Plugin {
  return {
    name: 'olhaonda-noindex',
    transformIndexHtml(html) {
      if (mode === 'production') return html
      return html.replace('<head>', '<head>\n    <meta name="robots" content="noindex, nofollow" />')
    },
  }
}

/**
 * Google AdSense em produção, a partir de VITE_ADSENSE_CLIENT ("ca-pub-…"):
 *  - meta tag google-adsense-account (verificação do site no painel do AdSense)
 *  - /ads.txt autorizando o Google a vender o inventário (sem ele a receita cai)
 */
function adsense(mode: string, client: string | undefined): Plugin {
  const enabled = mode === 'production' && !!client && /^ca-pub-\d+$/.test(client)
  return {
    name: 'olhaonda-adsense',
    transformIndexHtml(html) {
      if (!enabled) return html
      return html.replace('</head>', `    <meta name="google-adsense-account" content="${client}" />\n  </head>`)
    },
    generateBundle() {
      if (!enabled) return
      const pub = client!.replace(/^ca-/, '')
      this.emitFile({ type: 'asset', fileName: 'ads.txt', source: `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n` })
    },
  }
}

/**
 * robots.txt e sitemap.xml gerados no build.
 *  - produção: libera tudo e lista a home, as páginas fixas e todos os picos do ambiente
 *  - staging/dev: bloqueia os buscadores
 * Os picos vêm do próprio src/data/spots.ts (carregado pelo Vite com o mesmo modo do build).
 */
function seo(mode: string, siteUrl: string): Plugin {
  return {
    name: 'olhaonda-seo',
    apply: 'build',
    async generateBundle() {
      if (mode !== 'production') {
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: 'User-agent: *\nDisallow: /\n' })
        return
      }
      const { createServer } = await import('vite')
      const server = await createServer({
        mode,
        configFile: false,
        logLevel: 'silent',
        appType: 'custom',
        server: { middlewareMode: true, hmr: false, ws: false },
      })
      let ids: string[] = []
      let guia: [string, string][] = []
      let forum = false
      try {
        const mod = (await server.ssrLoadModule('/src/data/spots.ts')) as { SPOTS: { id: string }[] }
        ids = mod.SPOTS.map((s) => s.id)
        // só picos com texto próprio: os outros são o mesmo modelo de texto e ficam fora do índice (src/lib/indexable.ts)
        const p = (await server.ssrLoadModule('/src/content/picos.ts')) as { hasPicoText: (id: string) => boolean }
        ids = ids.filter((id) => p.hasPicoText(id))
        const g = (await server.ssrLoadModule('/src/content/guia.ts')) as { GUIA_LASTMOD: Record<string, string> }
        guia = Object.entries(g.GUIA_LASTMOD)
        const e = (await server.ssrLoadModule('/src/config/env.ts')) as { FEATURES: { forum: boolean } }
        forum = e.FEATURES.forum
      } finally {
        await server.close()
      }
      const today = new Date().toISOString().slice(0, 10)
      const url = (path: string, freq: string, prio: string, lastmod = today) =>
        `  <url><loc>${siteUrl}${path}</loc><lastmod>${lastmod}</lastmod><changefreq>${freq}</changefreq><priority>${prio}</priority></url>`
      // o guia muda quando entra um artigo novo; cada artigo, na data em que foi publicado ou revisado
      const guiaLastmod = guia.map(([, d]) => d).sort().at(-1) ?? today
      const urls = [
        url('/', 'daily', '1.0'),
        ...ids.map((id) => url(`/pico/${id}`, 'hourly', '0.8')),
        // fórum desligado neste ambiente = página inexistente: não pode ir para o sitemap
        ...(forum ? [url('/forum', 'daily', '0.6')] : []),
        url('/guia', 'weekly', '0.7', guiaLastmod),
        ...guia.map(([slug, d]) => url(`/guia/${slug}`, 'monthly', '0.7', d)),
        url('/sobre', 'monthly', '0.4'),
        url('/regras', 'yearly', '0.3'),
        url('/privacidade', 'yearly', '0.2'),
      ]
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
      })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n` })
    },
  }
}

/** No HTML de produção: endereço canônico e dados para compartilhamento (WhatsApp, redes sociais). */
function canonical(mode: string, siteUrl: string): Plugin {
  return {
    name: 'olhaonda-canonical',
    transformIndexHtml(html) {
      if (mode !== 'production') return html
      return html.replace(
        '</head>',
        `    <link rel="canonical" href="${siteUrl}/" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="OlhaOnda" />
    <meta property="og:locale" content="pt_BR" />
    <meta property="og:url" content="${siteUrl}/" />
    <meta property="og:title" content="OlhaOnda · Previsão de ondas para surf e bodyboard" />
    <meta property="og:description" content="Previsão de ondas para surf e bodyboard: swell, vento terral ou maral, maré e tempo, hora a hora." />
  </head>`,
      )
    },
  }
}

/**
 * Pré-render (só produção): grava dist/<endereço>/index.html para cada página de conteúdo, com título, descrição,
 * canônico e o texto da página já no HTML. Sem isto o robô do AdSense recebe o mesmo HTML vazio em todo endereço
 * ("tela sem conteúdo do editor"). A hospedagem serve o arquivo estático antes do rewrite para o index.html.
 */
function prerender(mode: string, siteUrl: string): Plugin {
  let outDir = 'dist'
  return {
    name: 'olhaonda-prerender',
    apply: 'build',
    configResolved(c) {
      outDir = c.build.outDir
    },
    async closeBundle() {
      if (mode !== 'production') return
      const { createServer } = await import('vite')
      const { mkdirSync, writeFileSync } = await import('node:fs')
      const { join } = await import('node:path')
      const server = await createServer({
        mode,
        configFile: false,
        logLevel: 'silent',
        appType: 'custom',
        server: { middlewareMode: true, hmr: false, ws: false },
      })
      const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
      try {
        const mod = (await server.ssrLoadModule('/src/prerender.tsx')) as {
          PATHS: string[]
          robotsFor: (p: string) => string | null
          render: (p: string) => { html: string; meta: { title: string; description: string; path: string } }
        }
        const shell = readFileSync(join(outDir, 'index.html'), 'utf8')
        const withMeta = (html: string, meta: { title: string; description: string; path: string }) => {
          const url = siteUrl + meta.path
          return html
            .replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`)
            .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${esc(meta.description)}"`)
            .replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`)
            .replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}"`)
            .replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${esc(meta.title)}"`)
            .replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${esc(meta.description)}"`)
        }
        for (const path of mod.PATHS) {
          const { html, meta } = mod.render(path)
          let page = withMeta(shell, meta).replace('<div id="root"></div>', `<div id="root">${html}</div>`)
          const robots = mod.robotsFor(path)
          if (robots) page = page.replace('</head>', `    <meta name="robots" content="${robots}" />\n  </head>`)
          const dir = join(outDir, path)
          mkdirSync(dir, { recursive: true })
          writeFileSync(join(dir, 'index.html'), page)
        }
        // Home: o index.html também é a casca de todas as outras telas (rewrite). O texto da home vai marcado e um
        // script no <head> o esconde quando o endereço não é "/", para não aparecer de relance em outra tela.
        const home = mod.render('/')
        writeFileSync(
          join(outDir, 'index.html'),
          withMeta(shell, home.meta)
            .replace(
              '</head>',
              `    <style>.oo-not-home [data-oo-home]{display:none}</style>\n    <script>if (location.pathname !== '/') document.documentElement.classList.add('oo-not-home')</script>\n  </head>`,
            )
            .replace('<div id="root"></div>', `<div id="root"><div data-oo-home>${home.html}</div></div>`),
        )
        console.log(`[olhaonda] pré-render: home + ${mod.PATHS.length} páginas com conteúdo no HTML`)
      } finally {
        await server.close()
      }
    },
  }
}

/** ID de editor padrão, lido de src/config/adsenseId.ts (fonte única, usada também pelo app). */
const ADSENSE_PUBLISHER = readFileSync(new URL('./src/config/adsenseId.ts', import.meta.url), 'utf8').match(/ca-pub-\d+/)?.[0]

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const siteUrl = (env.VITE_SITE_URL || 'https://olhaonda.com').replace(/\/$/, '')
  return {
    plugins: [
      react(),
      noindexOutsideProduction(mode),
      adsense(mode, env.VITE_ADSENSE_CLIENT || ADSENSE_PUBLISHER),
      seo(mode, siteUrl),
      canonical(mode, siteUrl),
      prerender(mode, siteUrl),
    ],
    build: {
      rolldownOptions: {
        output: {
          // Sufixo "-r2": o deploy de 06/12 deixou alguns navegadores com HTML guardado (immutable, 1 ano) no lugar de
          // arquivos JS de /assets. Nomes novos fazem todo mundo baixar os arquivos certos de novo.
          entryFileNames: 'assets/[name]-[hash]-r2.js',
          chunkFileNames: 'assets/[name]-[hash]-r2.js',
          assetFileNames: 'assets/[name]-[hash]-r2[extname]',
        },
      },
    },
  }
})
