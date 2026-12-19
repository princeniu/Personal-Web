import { Button } from '~/components/button';
import { Section } from '~/components/section';
import { localizePath } from '~/i18n/route';
import { Inspector } from './inspector';
import { WorkImage } from './work-image';
import styles from './case-opening.module.css';

export function CaseOpening({ project, locale, onJump }) {
  const { title, slug, description, opening, url, linkLabel } = project;
  const {
    context,
    image,
    crop,
    alt,
    action,
    caption,
    section,
    jump = section,
    moments,
  } = opening;
  const zh = locale === 'zh';

  return (
    <Section
      as="header"
      id={project.caseBrief ? undefined : 'case-overview-title'}
      className={styles.opening}
    >
      <div className={styles.inner}>
        <nav
          className={styles.nav}
          aria-label={zh ? '作品与联系' : 'Portfolio and contact'}
        >
          <a href={localizePath('/projects/all-work', locale)}>
            ← {zh ? '全部作品' : 'All work'}
          </a>
          <a href="/resume.pdf" download>
            {zh ? '下载简历' : 'Resume (PDF)'}
          </a>
          <a href={localizePath('/contact', locale)}>{zh ? '联系我' : 'Contact'} →</a>
        </nav>
        <div className={styles.spread}>
          <div>
            <h1 data-entrance="title">{title}</h1>
            <p className={styles.context} data-entrance="roles">
              {context}
            </p>
            <p className={styles.description} data-entrance="summary">
              {description}
            </p>
            <div className={styles.actions} data-entrance="actions">
              <a href={`#case-${slug}-${jump}`} onClick={onJump}>
                {action} ↓
              </a>
              {url && (
                <Button secondary href={url} iconEnd="arrow-right">
                  {linkLabel}
                </Button>
              )}
            </div>
          </div>
          <figure>
            <Inspector image={image} alt={alt} focus={opening.focus}>
              <WorkImage reveal image={image} crop={crop} alt={alt} eager />
              <span className={styles.controls}>
                <span className={styles.expand}>
                  {zh ? '查看原图' : 'View full image'} ↗
                </span>
                {moments && <span className={styles.sample}>{caption}</span>}
              </span>
            </Inspector>
            <figcaption>
              {moments ? (
                <ol className={styles.moments} aria-label={caption}>
                  {moments.map(({ time, label, highlight }) => (
                    <li key={time} data-highlight={highlight}>
                      <span>{time}</span>
                      {label}
                    </li>
                  ))}
                </ol>
              ) : (
                caption
              )}
            </figcaption>
          </figure>
        </div>
      </div>
    </Section>
  );
}
