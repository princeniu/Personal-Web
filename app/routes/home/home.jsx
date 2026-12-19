import { Footer } from '~/components/footer';
import { Button } from '~/components/button';
import { baseMeta } from '~/utils/meta';
import { Intro } from './intro';
import { Profile } from './profile';
import { ProjectSummary } from './project-summary';
import { useLoaderData, useLocation } from '@remix-run/react';
import { getLocaleFromPathname, localizePath } from '~/i18n/route';
import styles from './home.module.css';

export const meta = () =>
  baseMeta({
    title: 'Product Design · Human Factors · AI Products',
    description:
      'Zhuo (Prince) Niu designs and builds products for people working with AI. Explore iPhone permissions, e-ink usability testing and in-car voice controls.',
    path: '/',
  });

export function Home() {
  const { pathname } = useLocation();
  const locale = getLocaleFromPathname(pathname);
  const isZh = locale === 'zh';
  const { projects } = useLoaderData();
  return (
    <div className={styles.home}>
      <Intro locale={locale} />
      <div id="projects" className={styles.work} tabIndex={-1}>
        {projects.map((project, index) => (
          <ProjectSummary
            key={project.slug}
            project={project}
            index={index + 1}
            locale={locale}
          />
        ))}
        <div className={styles.allWorkCta}>
          <span className={styles.allWorkEyebrow}>
            {isZh ? '查看完整作品集' : 'Explore the full portfolio'}
          </span>
          <Button
            className={styles.allWorkButton}
            href={localizePath('/projects/all-work', locale)}
            iconEnd="arrow-right"
            iconHoverShift
          >
            {isZh ? '查看全部作品' : 'View all work'}
          </Button>
        </div>
      </div>
      <Profile id="details" />
      <Footer />
    </div>
  );
}
