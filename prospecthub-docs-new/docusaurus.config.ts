import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Documentation ProspectHub',
  tagline: 'Le CRM moderne pour la prospection B2B',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://prospecthub-docs-new.vercel.app',
  baseUrl: '/',

  organizationName: 'prospecthub',
  projectName: 'prospecthub-docs',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'fr',
    locales: ['fr'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/',
          showLastUpdateTime: false,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    metadata: [
      {name: 'keywords', content: 'CRM, prospection, B2B, leads, deals, automatisation, documentation'},
      {name: 'twitter:card', content: 'summary_large_image'},
      {property: 'og:type', content: 'website'},
    ],
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'ProspectHub',
      logo: {
        alt: 'ProspectHub Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'guideSidebar',
          position: 'left',
          label: 'Guide',
        },
        {
          type: 'docSidebar',
          sidebarId: 'apiSidebar',
          position: 'left',
          label: 'API',
        },
        {
          type: 'docSidebar',
          sidebarId: 'helpSidebar',
          position: 'left',
          label: 'Aide',
        },
        {
          href: 'https://prospecthub-silk.vercel.app',
          label: 'Application',
          position: 'right',
        },
        {
          href: 'https://prospecthub-silk.vercel.app/auth/register',
          label: 'Commencer',
          position: 'right',
          className: 'navbar-cta-button',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {
              label: 'Guide de demarrage',
              to: '/',
            },
            {
              label: 'Fonctionnalites',
              to: '/features/dashboard',
            },
            {
              label: 'Reference API',
              to: '/api/overview',
            },
          ],
        },
        {
          title: 'Ressources',
          items: [
            {
              label: 'Centre d\'aide',
              to: '/help/premiers-pas/creer-compte',
            },
            {
              label: 'Guides',
              to: '/guides/guide-debutant-crm',
            },
            {
              label: 'FAQ',
              to: '/faq',
            },
          ],
        },
        {
          title: 'Produit',
          items: [
            {
              label: 'Fonctionnalites',
              href: 'https://prospecthub-silk.vercel.app/features',
            },
            {
              label: 'Tarifs',
              href: 'https://prospecthub-silk.vercel.app/pricing',
            },
            {
              label: 'Integrations',
              href: 'https://prospecthub-silk.vercel.app/integrations',
            },
          ],
        },
        {
          title: 'Support',
          items: [
            {
              label: 'Contact',
              href: 'https://prospecthub-silk.vercel.app/contact',
            },
            {
              label: 'Support technique',
              href: 'https://prospecthub-silk.vercel.app/support',
            },
            {
              label: 'Statut',
              href: 'https://prospecthub-silk.vercel.app/status',
            },
          ],
        },
      ],
      copyright: `Copyright ${new Date().getFullYear()} ProspectHub. Tous droits reserves.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'typescript'],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
