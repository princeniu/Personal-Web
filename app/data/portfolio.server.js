import {
  imageAssets,
  featuredProjects,
  zhFeaturedProjects,
  projects,
  zhProjects,
} from './projects';
import {
  getProjectIndexPreview,
  helmlineApprovalCrop,
  helmlineRequestCrop,
} from './project-index-previews';

// An opening points to the original, numbered section. Keep those deep links stable
// even when a detail from further down the page is also shown above the fold.
function getOpening(project) {
  const { opening, sections } = project;
  if (!opening) return;
  const section = sections.find(item => item.anchor === opening.section);
  const image = section.images?.[opening.slide] ?? section.image;
  return {
    ...opening,
    image,
    alt: image.alt || section.alt,
    crop: project.slug === 'helmline' ? helmlineApprovalCrop : undefined,
  };
}

// Send only the images that appear on the device screens. The opening image
// remains available independently of WebGL, including before hydration.
function homeDevice(project, locale) {
  const { modelType } = project.summary;
  const screens = {
    helmline:
      locale === 'zh'
        ? [imageAssets.helmlineScreenZh01, imageAssets.helmlineScreenZh03]
        : [imageAssets.helmlineScreenEn01, imageAssets.helmlineScreenEn03],
    trekassist: [imageAssets.trekassistHomeAlert],
    'porsche-digital-interface': [imageAssets.porscheHome],
    shengjian: [project.sections.find(section => section.type === 'hero-image')?.image],
    'etongue-sensory-platform': [imageAssets.etongueEarlyPrototypePoster],
  }[project.slug];

  if (!screens?.every(image => image?.src)) return;
  return {
    type: modelType,
    textures: screens.map(({ src, srcSet }) => ({ src, srcSet })),
  };
}

export function getHomeProjects(locale = 'en') {
  const featured = locale === 'zh' ? zhFeaturedProjects : featuredProjects;
  return featured.map(project => {
    const { slug, path, summary } = project;
    const { title, description, ctaLabel } = summary;
    const opening = getOpening(project);
    return {
      slug,
      path,
      title,
      description,
      ctaLabel,
      context: opening.context,
      image: opening.image,
      alt: opening.alt,
      crop: slug === 'helmline' ? helmlineRequestCrop : opening.crop,
      device: homeDevice(project, locale),
    };
  });
}

export function getProjectPage(slug, locale = 'en') {
  const catalog = locale === 'zh' ? zhProjects : projects;
  const project = catalog.find(item => item.slug === slug);
  if (!project) return null;

  const featured = locale === 'zh' ? zhFeaturedProjects : featuredProjects;
  const featuredSlugs = featured.map(item => item.slug);
  if (project.indexLayout) {
    const rank = slug =>
      featuredSlugs.includes(slug) ? featuredSlugs.indexOf(slug) : featuredSlugs.length;
    return {
      project: {
        ...project,
        sections: project.sections.map(section =>
          section.type === 'project-grid'
            ? {
                ...section,
                items: section.items
                  .map(item => ({
                    ...item,
                    featured: featuredSlugs.includes(item.slug),
                    preview: getProjectIndexPreview(item.slug, locale),
                  }))
                  .sort((a, b) => rank(a.slug) - rank(b.slug)),
              }
            : section
        ),
      },
      nextProjects: [],
    };
  }

  const related = {
    helmline: ['trekassist', 'shengjian'],
    trekassist: ['posture-checker', 'porsche-digital-interface'],
    'porsche-digital-interface': ['helmline', 'trekassist'],
    shengjian: ['helmline', 'etongue-sensory-platform'],
  };
  const nextProjects = (related[slug] || featuredSlugs)
    .filter(key => key !== slug)
    .map(key => catalog.find(item => item.slug === key))
    .filter(Boolean)
    .slice(0, 2)
    .map(({ slug, title, path, summary }) => ({
      slug,
      title,
      path,
      description: summary.description,
    }));
  return { project: { ...project, opening: getOpening(project) }, nextProjects };
}
