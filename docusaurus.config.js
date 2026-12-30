const config = {
    title: 'Page personnelle Idriss Neumann',
    tagline: 'Page personnelle d\'Idriss Neumann',
    url: 'https://www.ineumann.fr',
    baseUrl: '/',
    // The address that nginx answers without a redirect: the canonical links and the sitemap need the same one.
    trailingSlash: false,
    onBrokenLinks: 'throw',
    markdown: {hooks: {onBrokenMarkdownLinks: 'warn'}},
    favicon: 'img/favicon.ico',
    // The settings of the container
    scripts: ['/config.js'],

    plugins: [
        [
            '@easyops-cn/docusaurus-search-local',
            {
                hashed: true,
                language: ["fr"],
                docsRouteBasePath: "/docs",
                indexDocs: true,
                indexPages: false,
                highlightSearchTermsOnTargetPage: true,
                removeDefaultStopWordFilter: true,
                removeDefaultStemmer: true,
            },
        ]
    ],
        
    i18n: {
        defaultLocale: 'fr',
        locales: ['fr'],
    },

    presets: [
        [
            'classic',
            /** @type {import('@docusaurus/preset-classic').Options} */
            ({
                docs: {
                    sidebarPath: require.resolve('./sidebars.js'),
                    // The contact page is not a tutorial
                    sidebarItemsGenerator: async ({defaultSidebarItemsGenerator, ...args}) =>
                        (await defaultSidebarItemsGenerator(args)).filter((item) => item.id !== 'contact'),
                },
                blog: {
                    blogSidebarCount: 15,
                    onUntruncatedBlogPosts: 'ignore',
                    feedOptions: {
                        type: 'all',
                        copyright: `Copyright © ${new Date().getFullYear()} Idriss Neumann.`,
                        createFeedItems: async (params) => {
                        const {blogPosts, defaultCreateFeedItems, ...rest} = params;
                        return defaultCreateFeedItems({
                            blogPosts: blogPosts.filter((item, index) => index < 10),
                            ...rest,
                        });
                        },
                    },
                },
                // Without the pages that only repeat the others (.docker/nginx/default.conf)
                sitemap: {
                    changefreq: null,
                    priority: null,
                    ignorePatterns: ['/search', '/blog/archive', '/blog/authors', '/blog/tags', '/blog/authors/**', '/blog/tags/**', '/blog/page/**'],
                },
                theme: {
                    customCss: require.resolve('./src/css/custom.css'),
                },
            }),
        ],
    ],

    themeConfig:
        /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
        ({
            colorMode: {
                defaultMode: 'light',
                disableSwitch: true,
                respectPrefersColorScheme: false,
            },
            image: 'img/og-image.png',
            // Docusaurus adds the title, the description and the address of each page
            metadata: [
                {name: 'keywords', content: 'Idriss, Neumann, Tutoriel, Linux, Shell, Bash, Java, Agile, Scrum, Kanban, MERISE, DevOps, SRE, Cloud'},
                {name: 'author', content: 'Idriss Neumann'},
                {property: 'og:site_name', content: 'Idriss Neumann'},
                {property: 'og:type', content: 'website'},
                {property: 'og:image:width', content: '1200'},
                {property: 'og:image:height', content: '630'},
                {property: 'og:image:alt', content: 'Idriss Neumann, tutoriels, articles de blog et CV'},
            ],
            navbar: {
                title: 'Idriss Neumann',
                logo: {
                    alt: 'ineumann-logo',
                    src: 'img/ineumann-logo.png',
                },
                // The icons are CSS masks, by className (src/css/custom.css)
                items: [
                    {
                        to: '/docs',
                        label: 'Tutoriels',
                        position: 'left',
                        activeBaseRegex: '^/docs(?!/(cv|contact))',
                        className: 'in-nav-ic in-nav-ic-tutorials',
                    },
                    {
                        to: '/blog',
                        label: 'Blog',
                        position: 'left',
                        className: 'in-nav-ic in-nav-ic-blog',
                    },
                    {
                        to: '/docs/cv',
                        label: 'CV',
                        position: 'left',
                        className: 'in-nav-ic in-nav-ic-cv',
                    },
                    {
                        to: '/docs/contact',
                        label: 'Contact',
                        position: 'left',
                        className: 'in-nav-ic in-nav-ic-contact',
                    },
                    {
                        href: 'https://www.youtube.com/channel/UCC2MNPcLGd_yrfwdEFvnByg',
                        label: 'YouTube',
                        position: 'right',
                        className: 'in-nav-ic in-nav-ic-videos',
                    },
                    {
                        href: 'https://www.cwcloud.tech',
                        label: 'cwcloud.tech',
                        position: 'right',
                        className: 'in-nav-ic in-nav-ic-cloud in-nav-cta',
                    },
                ],
            },
            footer: {
                style: 'dark',
                links: [
                    {
                        title: 'Sur ce site',
                        items: [
                            {label: 'Tutoriels', to: '/docs'},
                            {label: 'Blog', to: '/blog'},
                            {label: 'CV', to: '/docs/cv'},
                            {label: 'Contact', to: '/docs/contact'},
                        ],
                    },
                    {
                        title: 'Ailleurs',
                        items: [
                            {label: 'CWCloud', href: 'https://www.cwcloud.tech'},
                            {label: 'Comwork', href: 'https://www.comwork.io'},
                            {label: 'YouTube', href: 'https://www.youtube.com/channel/UCC2MNPcLGd_yrfwdEFvnByg'},
                            {
                                html: `<img src="https://api.cwcloud.tech/v1/tracker/img/ineumann.fr" style="display: none"></img>`
                            },
                        ],
                    },
                    {
                        title: 'Me suivre',
                        items: [
                            {label: 'LinkedIn', href: 'https://www.linkedin.com/in/idrissneumann'},
                            {label: 'GitHub', href: 'https://github.com/idrissneumann'},
                            {label: 'Stack Overflow', href: 'https://stackoverflow.com/users/2900196'},
                        ],
                    },
                ],
                copyright: `Copyright © ${new Date().getFullYear()} Idriss Neumann.`,
            },
            prism: {
                theme: require('prism-react-renderer').themes.github,
                darkTheme: require('prism-react-renderer').themes.dracula,
                additionalLanguages: ['bash', 'java', 'makefile', 'sql']
            },
        }),
};

module.exports = config;
