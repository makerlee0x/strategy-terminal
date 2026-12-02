export default function robots() {
  const host = 'https://www.strategycoin.io';
  return {
    rules: [
      {
        userAgent: '*',
        // /api/card/ is the share-card images: X's Twitterbot obeys robots.txt and drops the image if it's disallowed.
        allow: ['/', '/strategy', '/mstr', '/8k', '/disciple', '/terminal', '/share/', '/api/card/', '/llms.txt', '/agents.txt'],
        disallow: [
          '/api/',
          '/*.php$',
          '/*.php?',
          '/wp-admin',
          '/wp-login',
          '/wordpress',
          '/phpmyadmin',
          '/cgi-bin',
          '/.env',
          '/.git'
        ]
      },
      // Operators / AI agents: crawl the product pages; don't scrape JSON endpoints.
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'ClaudeBot',
          'Anthropic-AI',
          'Google-Extended',
          'PerplexityBot',
          'Applebot-Extended',
          'CCBot'
        ],
        allow: ['/', '/strategy', '/mstr', '/8k', '/disciple', '/llms.txt', '/agents.txt'],
        disallow: ['/api/', '/terminal']
      }
    ],
    sitemap: host + '/sitemap.xml',
    host
  };
}
