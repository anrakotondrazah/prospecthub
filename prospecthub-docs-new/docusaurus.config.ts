import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'ProspectHub Documentation',
  tagline: 'CRM SaaS moderne pour la prospection B2B',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://docs.prospecthub.fr',
  baseUrl: '/',

  organizationName: 'prospecthub',
  projectName: 'prospecthub-docs',

  onBrokenLinks: 'warn',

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
          href: 'https://prospecthub-silk.vercel.app',
          label: 'Application',
          position: 'right',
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
          ],
        },
        {
          title: 'Support',
          items: [
            {
              label: 'Centre d\'aide',
              href: 'https://prospecthub-silk.vercel.app/knowledge-base',
            },
          ],
        },
      ],
      copyright: `Copyright ${new Date().getFullYear()} ProspectHub. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
