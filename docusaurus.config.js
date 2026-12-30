const config = {
    title: 'Page personnelle Idriss Neumann',
    tagline: 'Page personnelle d\'Idriss Neumann',
    url: 'https://www.ineumann.fr',
    baseUrl: '/',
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
            metadata: [
                {
                    name: 'description',
                    content: 'Page personnelle d\'Idriss Neumann'
                },
                {
                    name: 'keywords',
                    content: 'Idriss, Neumann, Tutoriel, Linux, Shell, Bash, Java, Agile, Scrum, Kanban'
                },
                {
                    property: 'og:image',
                    content: 'img/ineumann-logo.png'
                },
                {
                    property: 'og:image:width',
                    content: '300'
                },
                {
                    property: 'og:image:height',
                    content: '300'
                },
                {
                    property: 'og:site_name',
                    content: 'Page personnelle d\'Idriss Neumann'
                },
                {
                    property: 'og:description',
                    content: 'Page personnelle d\'Idriss Neumann'
                },
                {
                    property: 'og:url',
                    content: 'https://www.ineumann.fr'
                },
                {
                    property: 'twitter:card',
                    content: 'canonical'
                },
                {
                    property: 'twitter:description',
                    content: 'Page personnelle d\'Idriss Neumann'
                },
                {
                    property: 'twitter:title',
                    content: 'Page personnelle d\'Idriss Neumann'
                },
                {
                    property: 'og:type',
                    content: 'Page personnelle d\'Idriss Neumann'
                },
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
