// The Capybara docs: Starlight, dressed in the product page's design language.
// Served at /capybara-web/docs/ next to the product page; the pages workflow puts both together.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://thomasbirkmaier.github.io',
  base: '/capybara-web/docs',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Capybara Docs',
      description: 'How to plan, lift, ride and review with Capybara, and how it works out its numbers.',
      favicon: '/favicon.svg',
      customCss: ['./src/styles/capybara.css'],
      // viewport-fit=cover lets the page paint the strip under iOS Safari's status bar itself, so
      // the header can cover it (capybara.css) instead of the page text scrolling through it
      head: [{ tag: 'meta', attrs: { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' } }],
      components: {
        Header: './src/components/Header.astro',
        ThemeProvider: './src/components/ThemeProvider.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
        PageSidebar: './src/components/PageSidebar.astro',
        Footer: './src/components/Footer.astro',
      },
      lastUpdated: true,
      editLink: { baseUrl: 'https://github.com/ThomasBirkmaier/capybara-web/edit/main/docs-site/' },
      sidebar: [
        { label: 'Start here', items: ['start', 'start/install', 'start/your-numbers', 'start/first-block', 'start/your-data'] },
        { label: 'Train', items: ['train/plan-a-block', 'train/strength-day', 'train/ride', 'train/progress', 'train/import', 'train/calendar-pdf-sharing', 'train/backup', 'train/second-athlete'] },
        { label: 'Plan with Claude', collapsed: true, items: ['claude', 'claude/folder', 'claude/desktop', 'claude/app', 'claude/plan-kinds', 'claude/coach-notes'] },
        { label: 'How the numbers work', collapsed: true, items: ['numbers/loads', 'numbers/one-rep-max', 'numbers/load-curve', 'numbers/training-load', 'numbers/power-profile', 'numbers/focus'] },
        { label: 'Reference', collapsed: true, items: ['reference/devices', 'reference/glossary', 'reference/file-formats', 'reference/claude-desktop-tools', 'reference/calculation-rules'] },
        { label: 'Specification', items: [{ label: 'Overview', slug: 'spec' }, { label: 'All requirements', link: "https://thomasbirkmaier.github.io/capybara-web/spec/", attrs: { target: '_self', class: 'ext' } }, { label: 'Made with ReqSeq', link: 'https://thomasbirkmaier.github.io/ReqSeq-web/', attrs: { class: 'ext' } }] },
        { label: 'Architecture', collapsed: true, items: ['architecture', 'architecture/domain', 'architecture/data', 'architecture/sessions', 'architecture/exchange', 'architecture/checks'] },
        { label: 'Build it yourself', collapsed: true, items: ['build', 'build/fork'] },
      ],
    }),
  ],
});
