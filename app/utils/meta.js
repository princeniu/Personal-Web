import config from '~/config.json';
import { localizePath } from '~/i18n/route';
import { localeMeta } from '~/i18n/locales';

const { name, url, twitter, linkedin, github } = config;
const defaultOgImage = `${url}/social-image.png`;

export function baseMeta({
  title,
  description,
  prefix = name,
  image,
  url: pageUrl = url,
  path,
  type = 'website',
  locale = 'en',
}) {
  const titleText = [prefix, title].filter(Boolean).join(' | ');
  const resolvedUrl = path ? `${url}${path}` : pageUrl;
  const resolvedLocale = localeMeta[locale] || localeMeta.en;

  const ogImage = image?.src ? new URL(image.src, url).href : defaultOgImage;
  const imageAlt = image?.alt || (locale === 'zh' ? '牛拙 Prince 的作品集' : `Portfolio of ${name}`);
  const imageType = ogImage.endsWith('.webp') ? 'image/webp'
    : /\.jpe?g$/i.test(ogImage) ? 'image/jpeg' : 'image/png';

  const meta = [
    { title: titleText },
    { name: 'description', content: description },
    { name: 'author', content: name },
    {
      name: 'keywords',
      content:
        'product design, ui ux, human factors, ai products, prototyping, design engineering, react native, swiftui, portfolio',
    },
    { property: 'og:image', content: ogImage },
    { property: 'og:image:alt', content: imageAlt },
    { property: 'og:image:type', content: imageType },
    { property: 'og:image:width', content: String(image?.width ?? 1200) },
    { property: 'og:image:height', content: String(image?.height ?? 675) },
    { property: 'og:title', content: titleText },
    { property: 'og:site_name', content: name },
    { property: 'og:type', content: type },
    { property: 'og:url', content: resolvedUrl },
    { property: 'og:locale', content: resolvedLocale.ogLocale },
    { property: 'og:description', content: description },
    { name: 'twitter:card', content: image?.height >= image?.width ? 'summary' : 'summary_large_image' },
    { name: 'twitter:description', content: description },
    { name: 'twitter:title', content: titleText },
    { name: 'twitter:image', content: ogImage },
    { name: 'twitter:image:alt', content: imageAlt },
  ];

  if (twitter) {
    meta.push({ name: 'twitter:creator', content: twitter });
  }

  return meta;
}

export function projectMeta(project, locale = 'en') {
  const { opening, sections, indexLayout, title, description, path } = project;
  const share = opening?.shareSection
    ? sections.find(section => section.anchor === opening.shareSection)
    : opening ?? sections.find(section => section.type === 'hero-image');
  const image = share?.image && !share.image.src.endsWith('.mp4')
    ? { ...share.image, alt: share.alt }
    : undefined;
  return baseMeta({
    title: `${title} | ${locale === 'zh' ? '牛拙 Prince' : name}`,
    prefix: '',
    description,
    image,
    locale,
    type: indexLayout ? 'website' : 'article',
    path: localizePath(path, locale),
  });
}

export function personSchema() {
  const sameAs = [];
  if (github) sameAs.push(`https://github.com/${github}`);
  if (linkedin) sameAs.push(`https://www.linkedin.com/in/${linkedin}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    alternateName: '牛拙Prince',
    url,
    image: `${url}/social-image.png`,
    jobTitle: config.role,
    description:
      'Zhuo (Prince) Niu builds tools for people working with AI and holds an MS in Human Factors Engineering from Tufts University.',
    alumniOf: [
      { '@type': 'EducationalOrganization', name: 'Tufts University' },
      { '@type': 'EducationalOrganization', name: 'Purdue University' },
    ],
    knowsAbout: [
      'Human Factors Engineering',
      'Product Design',
      'UX Research',
      'AI Products',
      'Prototyping',
      'Design Engineering',
      'React Native',
      'SwiftUI',
    ],
    sameAs,
  };
}

export function websiteSchema(locale = 'en') {
  const resolvedLocale = localeMeta[locale] || localeMeta.en;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    url,
    inLanguage: resolvedLocale.schemaLanguage,
  };
}
