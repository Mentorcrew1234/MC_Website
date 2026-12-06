import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_ORIGIN = 'https://www.mentorcrew.co';
const ORG_ID = `${SITE_ORIGIN}/#organization`;
const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

function buildBreadcrumb(pageUrl, label) {
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${SITE_ORIGIN}/`,
    },
  ];

  if (label) {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: label,
      item: pageUrl,
    });
  }

  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: items,
  };
}

function buildWebPage({ url, title, description, type = 'WebPage', mainEntityId }) {
  const page = {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: 'en-IN',
    breadcrumb: { '@id': `${url}#breadcrumb` },
  };

  if (mainEntityId) {
    page.mainEntity = { '@id': mainEntityId };
  }

  return page;
}

const ROUTE_META = {
  '/': {
    title: 'MentorCrew | Corporate L&D, Skill Development & Tech Staffing in Chennai',
    description:
      'MentorCrew bridges the employability gap with corporate Learning & Development (L&D), industry-aligned technical courses, management masterclasses, and tech staffing solutions in Chennai, India.',
    canonical: `${SITE_ORIGIN}/`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        buildWebPage({
          url: `${SITE_ORIGIN}/`,
          title: 'MentorCrew | Corporate L&D, Skill Development & Tech Staffing in Chennai',
          description:
            'MentorCrew bridges the employability gap with corporate Learning & Development (L&D), industry-aligned technical courses, management masterclasses, and tech staffing solutions in Chennai, India.',
        }),
        buildBreadcrumb(`${SITE_ORIGIN}/`),
      ],
    },
  },
  '/vision-mission': {
    title: 'Mission & Vision | MentorCrew',
    description:
      'Discover MentorCrew’s mission and vision to empower students and professionals with career readiness, continuous learning, and digital learning systems.',
    canonical: `${SITE_ORIGIN}/vision-mission`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        buildWebPage({
          url: `${SITE_ORIGIN}/vision-mission`,
          title: 'Mission & Vision | MentorCrew',
          description:
            'Discover MentorCrew’s mission and vision to empower students and professionals with career readiness, continuous learning, and digital learning systems.',
          type: 'AboutPage',
        }),
        buildBreadcrumb(`${SITE_ORIGIN}/vision-mission`, 'Mission & Vision'),
      ],
    },
  },
  '/about': {
    title: 'About MentorCrew | Mission & Vision',
    description:
      'Learn how MentorCrew addresses the employability gap across India through proven pedagogical practices, mentorship, and technology-driven learning.',
    canonical: `${SITE_ORIGIN}/about`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        buildWebPage({
          url: `${SITE_ORIGIN}/about`,
          title: 'About MentorCrew | Mission & Vision',
          description:
            'Learn how MentorCrew addresses the employability gap across India through proven pedagogical practices, mentorship, and technology-driven learning.',
          type: 'AboutPage',
        }),
        buildBreadcrumb(`${SITE_ORIGIN}/about`, 'About'),
      ],
    },
  },
  '/products': {
    title: 'Products & Services | Courses, Corporate L&D & Staffing — MentorCrew',
    description:
      'Explore MentorCrew’s flagship offerings: Courses & Services (lnd.mentorcrew.co), Corporate Learning & Development, and Tech Staffing powered by Tecruit.',
    canonical: `${SITE_ORIGIN}/products`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        buildWebPage({
          url: `${SITE_ORIGIN}/products`,
          title: 'Products & Services | Courses, Corporate L&D & Staffing — MentorCrew',
          description:
            'Explore MentorCrew’s flagship offerings: Courses & Services (lnd.mentorcrew.co), Corporate Learning & Development, and Tech Staffing powered by Tecruit.',
          type: 'CollectionPage',
          mainEntityId: `${SITE_ORIGIN}/products#offer-catalog`,
        }),
        buildBreadcrumb(`${SITE_ORIGIN}/products`, 'Products & Services'),
        {
          '@type': 'OfferCatalog',
          '@id': `${SITE_ORIGIN}/products#offer-catalog`,
          name: 'MentorCrew Products & Services',
          itemListElement: [
            {
              '@type': 'Offer',
              url: 'https://lnd.mentorcrew.co/',
              itemOffered: {
                '@type': 'Service',
                name: 'Courses and Services',
                serviceType: 'Technical Education',
                description:
                  'Build industry-ready talent through structured technical education, practical training, and expert mentorship bridging academia to industry expectations.',
                url: 'https://lnd.mentorcrew.co/',
                provider: { '@id': ORG_ID },
              },
            },
            {
              '@type': 'Offer',
              url: 'https://lnd.mentorcrew.co/',
              itemOffered: {
                '@type': 'Service',
                name: 'Learning & Development',
                serviceType: 'Talent Development',
                description:
                  'Help organizations build high-performing teams through targeted upskilling, competency assessment, and measurable learning outcomes.',
                url: 'https://lnd.mentorcrew.co/',
                provider: { '@id': ORG_ID },
              },
            },
            {
              '@type': 'Offer',
              url: 'https://tecruit.co/',
              itemOffered: {
                '@type': 'Service',
                name: 'Staffing Solutions',
                serviceType: 'Talent Matching',
                description:
                  'Connect organizations with capable, opportunity-ready talent through skills-based screening, precision matching, and workforce deployment.',
                url: 'https://tecruit.co/',
                provider: { '@id': ORG_ID },
              },
            },
          ],
        },
      ],
    },
  },
  '/workshop': {
    title: 'QA Automation with AI Workshop | MentorCrew',
    description:
      'Join MentorCrew’s hands-on QA Automation with AI workshop to learn smarter testing, reduce manual effort, and accelerate your software engineering career.',
    canonical: `${SITE_ORIGIN}/workshop`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        buildWebPage({
          url: `${SITE_ORIGIN}/workshop`,
          title: 'QA Automation with AI Workshop | MentorCrew',
          description:
            'Join MentorCrew’s hands-on QA Automation with AI workshop to learn smarter testing, reduce manual effort, and accelerate your software engineering career.',
          mainEntityId: `${SITE_ORIGIN}/workshop#event`,
        }),
        buildBreadcrumb(`${SITE_ORIGIN}/workshop`, 'QA Automation with AI Workshop'),
        {
          '@type': 'Event',
          '@id': `${SITE_ORIGIN}/workshop#event`,
          name: 'QA Automation with AI',
          description:
            '2-hour intensive live online workshop covering Selenium, TestNG, REST Assured API testing, Jenkins CI/CD basics, and AI-powered test case generation.',
          eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
          eventStatus: 'https://schema.org/EventScheduled',
          duration: 'PT2H',
          location: {
            '@type': 'VirtualLocation',
            url: `${SITE_ORIGIN}/workshop`,
          },
          organizer: { '@id': ORG_ID },
          audience: {
            '@type': 'Audience',
            audienceType:
              'QA Aspirants, Manual Testers, Developers & Engineers, Students & Graduates, Career Switchers',
          },
          url: `${SITE_ORIGIN}/workshop`,
        },
      ],
    },
  },
};

function upsertMeta(selector, attrName, attrValue, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(id, data) {
  let script = document.head.querySelector(`script#${id}[type="application/ld+json"]`);
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

/**
 * Updates document title, meta description, canonical URL, Open Graph/Twitter
 * tags, and route-specific Schema.org JSON-LD on route transitions for SPA SEO parity.
 */
const RouteSEO = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const meta = ROUTE_META[normalizedPath] || ROUTE_META['/'];

    document.title = meta.title;
    upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
    upsertCanonical(meta.canonical);

    upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', meta.canonical);

    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

    upsertJsonLd('route-seo-jsonld', meta.schema);
  }, [pathname]);

  return null;
};

export default RouteSEO;
