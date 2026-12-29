import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Aspekte neu C1',
  description: 'Lernnotizen, Wortschatz, Grammatik, Redemittel und Prüfungstraining für C1',
  base: '/Aspekte-Neu-C1-Notizen/',
  themeConfig: {
    search: {
      provider: 'local'
    },
    nav: [
      { text: 'Start', link: '/' },
      { text: 'Kapitel 01', link: '/kapitel-01/01-wortschatz' }
    ],
    sidebar: [
      {
        text: 'Kapitel 01',
        collapsed: false,
        items: [
          { text: 'Wortschatz', link: '/kapitel-01/01-wortschatz' },
          { text: 'Grammatik', link: '/kapitel-01/02-grammatik' },
          { text: 'Redemittel & Kommunikation', link: '/kapitel-01/03-redemittel-und-kommunikation' },
          { text: 'Prüfungstraining C1', link: '/kapitel-01/04-pruefungstraining-c1' }
        ]
      }
    ]
  }
})